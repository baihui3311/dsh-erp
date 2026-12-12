import { DatabaseSync } from 'node:sqlite'
import { fail, nowIso, writeAudit } from './util.mjs'

const DENY = /\b(insert|update|delete|drop|alter|create|attach|detach|pragma|vacuum|reindex|grant|revoke)\b/i
const DENY_REPLACE = /\breplace\s+(into|or)\b/i

export function registerAiRoutes(on, db, engine) {
  let ro = null
  const roDb = () => {
    if (!ro) ro = new DatabaseSync(engine.dbPath, { readOnly: true })
    return ro
  }
  let schemaCache = null
  const schemaText = () => {
    if (schemaCache) return schemaCache
    const rows = roDb().prepare(`SELECT name, sql FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name`).all()
    schemaCache = rows.map(r => `${r.sql};`).join('\n')
    return schemaCache
  }
  const readAiCfg = () => {
    try {
      const row = db.prepare('SELECT Value FROM Setting WHERE Key=?').get('ai.modelConfig')
      return row ? JSON.parse(row.Value) : {}
    } catch { return {} }
  }
  const readList = key => {
    try {
      const row = db.prepare('SELECT Value FROM Setting WHERE Key=?').get(key)
      const v = row ? JSON.parse(row.Value) : []
      return Array.isArray(v) ? v : []
    } catch { return [] }
  }
  const writeList = (key, value, user, action, detail) => {
    db.prepare('INSERT INTO Setting(Key,Value,UpdatedAt) VALUES(?,?,?) ON CONFLICT(Key) DO UPDATE SET Value=excluded.Value, UpdatedAt=excluded.UpdatedAt')
      .run(key, JSON.stringify(value), nowIso())
    writeAudit(db, user.Id, action, detail, `${Array.isArray(value) ? value.length : 0} 项`)
  }

  // 引号感知扫描：返回第一条顶层语句（; 之前）的结束下标；无分号返回 -1
  function scanStatementEnd(s) {
    let inS = false, inD = false
    for (let i = 0; i < s.length; i++) {
      const c = s[i]
      if (inS) { if (c === "'") { if (s[i + 1] === "'") i++; else inS = false } continue }
      if (inD) { if (c === '"') inD = false; continue }
      if (c === "'") inS = true
      else if (c === '"') inD = true
      else if (c === ';') return i
    }
    return -1
  }
  // 候选阶梯：围栏块 → 顶层语句 → 全文 → 去 CJK 散文行 → 逐行递减截断
  function sqlCandidates(content) {
    let src = content
    const fence = src.match(/```(?:sql)?\s*([\s\S]*?)```/i)
    if (fence) src = fence[1]
    const list = []
    const push = s => {
      s = String(s ?? '').trim().replace(/;\s*$/, '').trim()
      if (s && !list.includes(s)) list.push(s)
    }
    const end = scanStatementEnd(src)
    if (end >= 0) push(src.slice(0, end))
    const m = src.match(/(WITH[\s\S]*SELECT[\s\S]*|SELECT[\s\S]*)/i)
    if (m) {
      push(m[0])
      const rest = m[0]
      const cleaned = rest.split('\n').filter(line => {
        const noQuotes = line.replace(/'(?:[^']|'')*'/g, '')
        if (!/[\u4e00-\u9fff]/.test(noQuotes)) return true
        return /^(SELECT|WITH|FROM|WHERE|GROUP|ORDER|LIMIT|LEFT|JOIN|INNER|ON|AND|OR|AS|HAVING|UNION|BY|DESC|ASC|,|\)|\()/i.test(line.trim())
      }).join('\n').trim()
      push(cleaned)
      const lines = rest.split('\n')
      for (let n = lines.length - 1; n >= 1; n--) push(lines.slice(0, n).join('\n'))
    }
    return list
  }
  function extractSql(content, ro) {
    const candidates = sqlCandidates(content)
    if (candidates.length === 0) throw fail(422, 'AI_NO_SQL', '模型未返回有效的 SELECT 查询', 'No SELECT statement found')
    let lastErr = null
    let best = null
    for (const sql of candidates) {
      if (sql.includes(';')) continue
      if (DENY.test(sql) || DENY_REPLACE.test(sql)) throw fail(422, 'AI_FORBIDDEN', '生成的语句包含非只读操作，已拒绝执行', 'Non-readonly statement rejected')
      try {
        ro.prepare(sql) // 试编译：语法合法即入选（取第一个可编译的最长候选）
        best = sql
        break
      } catch (e) {
        lastErr = e
        continue
      }
    }
    if (!best) {
      if (lastErr) throw fail(422, 'AI_BAD_SQL', `模型生成的 SQL 无法编译：${String(lastErr?.message ?? lastErr).slice(0, 160)}`, 'LLM SQL failed to compile')
      throw fail(422, 'AI_NO_SQL', '模型未返回有效的 SELECT 查询', 'No SELECT statement found')
    }
    return best
  }

  // ---------------- AI 查询（NL → SQL → 只读执行） ----------------
  // 每次对话后自动提取记忆/知识（去重入库，失败不影响查询结果）
  async function extractFacts(cfg, q, sql, sampleRows) {
    const provider = cfg.provider === 'dsh' ? 'dsh' : 'ext'
    const baseUrl = (provider === 'dsh' ? (cfg.dshBase || 'http://127.0.0.1:8000/v1') : (cfg.baseUrl || 'https://api.deepseek.com/v1')).replace(/\/+$/, '')
    const model = (provider === 'dsh' ? (cfg.dshModel || '') : (cfg.model || '')) || 'gpt-4o-mini'
    const res = await fetch(baseUrl + '/chat/completions', {
      method: 'POST',
      headers: { 'content-type': 'application/json', ...(cfg.apiKey ? { authorization: 'Bearer ' + cfg.apiKey } : {}) },
      body: JSON.stringify({
        model, temperature: 0, max_tokens: 350, stream: false,
        messages: [
          { role: 'system', content: '从进销存问答中提取值得长期记住的信息。只输出 JSON 数组（不要 Markdown 代码块）：[{"type":"memory","content":"业务约定或用户偏好，一句话"},{"type":"knowledge","title":"数据事实标题","content":"事实内容"}]。没有值得记的就输出 []。最多 3 条，不要重复。' },
          { role: 'user', content: '用户问题：' + q + '\n生成的SQL：' + sql + '\n结果样例：' + JSON.stringify(sampleRows).slice(0, 700) }
        ]
      }),
      signal: AbortSignal.timeout(15000)
    })
    const data = await res.json().catch(() => null)
    const c = data?.choices?.[0]?.message?.content ?? ''
    const m = c.match(/\[[\s\S]*\]/)
    if (!m) return []
    try { const arr = JSON.parse(m[0]); return Array.isArray(arr) ? arr.slice(0, 3) : [] } catch { return [] }
  }

  on('POST', '/ai/query', null, async ({ body, user }) => {
    const q = String(body?.q ?? '').trim()
    if (!q) throw fail(422, 'VALIDATION_FAILED', '请输入要查询的问题', 'Question is required')
    const cfg = readAiCfg()
    const memories = readList('ai.memories')
    const knowledge = readList('ai.knowledge')
    const started = Date.now()
    try {
      const { content, model, provider } = await chatForSql(cfg, q, memories, knowledge)
      const sql = extractSql(content, roDb())
      const rows = roDb().prepare(`SELECT * FROM (${sql}) AS _aiq LIMIT 200`).all()
      const columns = rows.length > 0 ? Object.keys(rows[0]) : []
      writeAudit(db, user.Id, 'ai.query', 'AI查询', `${q.slice(0, 60)} → ${sql.slice(0, 80)}`)
      // 自动提取记忆 / 知识（LLM 二次调用，失败静默跳过）
      let memAdded = 0, kbAdded = 0
      try {
        const facts = await extractFacts(cfg, q, sql, rows.slice(0, 5))
        for (const f of facts) {
          if (f?.type === 'memory' && String(f.content ?? '').trim()) {
            const list = readList('ai.memories')
            if (!list.some(x => x === f.content) && list.length < 50) {
              writeList('ai.memories', [...list, String(f.content).trim()], user, 'ai.memory.auto', '对话记忆自动提取')
              memAdded++
            }
          } else if (f?.type === 'knowledge' && (String(f.title ?? '').trim() || String(f.content ?? '').trim())) {
            const list = readList('ai.knowledge')
            const tt = String(f.title ?? '').trim(), cc = String(f.content ?? '').trim()
            if (!list.some(x => x.title === tt && x.content === cc) && list.length < 30) {
              writeList('ai.knowledge', [...list, { title: tt || cc.slice(0, 40), content: cc || tt }], user, 'ai.knowledge.auto', '知识库自动提取')
              kbAdded++
            }
          }
        }
      } catch { /* 提取失败静默 */ }
      return { status: 200, json: { q, sql, columns, rows, rowCount: rows.length, ms: Date.now() - started, model, provider, memAdded, kbAdded, at: nowIso() } }
    } catch (e) {
      if (e && e.status) throw e
      throw fail(502, 'AI_QUERY_FAILED', `AI 查询失败：${String(e?.message ?? e).slice(0, 200)}`, 'AI query failed')
    }
  })

  async function chatForSql(cfg, q, memories, knowledge) {
    const provider = cfg.provider === 'dsh' ? 'dsh' : 'ext'
    const baseUrl = (provider === 'dsh' ? (cfg.dshBase || 'http://127.0.0.1:8000/v1') : (cfg.baseUrl || 'https://api.deepseek.com/v1')).replace(/\/+$/, '')
    const model = (provider === 'dsh' ? (cfg.dshModel || '') : (cfg.model || '')) || 'gpt-4o-mini'
    const apiKey = cfg.apiKey || ''
    const sys = [
      '你是进销存数据库的 SQLite 查询生成器。根据用户问题输出一条 SQLite SELECT 语句：',
      '1) 只允许 SELECT 或 WITH 开头的只读查询，单条语句，结尾必须有且仅有一个分号（不要在分号后追加任何文字或说明）；',
      '2) 最外层不要写 LIMIT（系统会自动加 200 行上限）；',
      '3) 只能使用下列表结构中的表与字段，不要访问其它表；',
      '4) 金额字段单位为元，日期字段为 TEXT 格式 YYYY-MM-DD；',
      '5) 除 SQL 本身外不要输出任何解释、注释、Markdown 代码块或其它格式的内容。'
    ]
    if (memories.length > 0) sys.push('', '业务约定（记忆，生成 SQL 时遵循）：', ...memories.slice(0, 12).map(m => '- ' + String(m).slice(0, 200)))
    if (knowledge.length > 0) sys.push('', '知识库资料（背景知识，可辅助理解问题）：', ...knowledge.slice(0, 10).map(k => '- ' + String(k.title ?? '').slice(0, 60) + '：' + String(k.content ?? '').slice(0, 400)))
    sys.push('', '表结构：', schemaText())
    const res = await fetch(baseUrl.replace(/\/+$/, '') + '/chat/completions', {
      method: 'POST',
      headers: { 'content-type': 'application/json', ...(apiKey ? { authorization: 'Bearer ' + apiKey } : {}) },
      body: JSON.stringify({
        model, temperature: 0, max_tokens: 900, stream: false,
        messages: [{ role: 'system', content: sys.join('\n') }, { role: 'user', content: q }]
      }),
      signal: AbortSignal.timeout(60000)
    })
    if (!res.ok) {
      let detail = ''
      try { detail = (await res.text()).slice(0, 160) } catch { /* 忽略 */ }
      throw fail(502, 'AI_UPSTREAM', `模型调用失败（HTTP ${res.status}）：${detail}`, `LLM HTTP ${res.status}`)
    }
    const data = await res.json()
    const content = data?.choices?.[0]?.message?.content ?? ''
    if (!content.trim()) throw fail(502, 'AI_EMPTY', '模型返回为空', 'Empty LLM response')
    return { content, model, provider }
  }

  // ---------------- 导出 Excel 产出物 ----------------
  on('POST', '/ai/export', null, ({ body }) => {
    const columns = Array.isArray(body?.columns) ? body.columns.map(c => String(c)).slice(0, 60) : []
    const rows = Array.isArray(body?.rows) ? body.rows.slice(0, 500) : []
    if (columns.length === 0 || rows.length === 0) throw fail(422, 'VALIDATION_FAILED', '无可导出的查询结果', 'Nothing to export')
    const sheet = [columns]
    for (const r of rows) sheet.push(columns.map(c => (r?.[c] ?? '') === null ? '' : r[c]))
    return {
      status: 200,
      raw: engine.xlsxBuild([{ name: 'AI查询结果', rows: sheet }]),
      contentType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      filename: `AI查询-${nowIso().slice(0, 10).replace(/-/g, '')}.xlsx`
    }
  })

  // ---------------- 对话记忆管理 ----------------
  on('GET', '/system/ai-memory', 'f03.view', () => ({ status: 200, json: { items: readList('ai.memories') } }))
  on('PUT', '/system/ai-memory', 'f03.view', ({ body, user }) => {
    const items = Array.isArray(body?.items) ? body.items.map(x => String(x ?? '').trim()).filter(Boolean).slice(0, 50) : []
    writeList('ai.memories', items, user, 'ai.memory.save', '对话记忆')
    return { status: 200, json: { ok: true, count: items.length } }
  })

  // ---------------- 知识库管理 ----------------
  on('GET', '/system/ai-knowledge', 'f03.view', () => ({ status: 200, json: { items: readList('ai.knowledge') } }))
  on('PUT', '/system/ai-knowledge', 'f03.view', ({ body, user }) => {
    const items = Array.isArray(body?.items) ? body.items.slice(0, 30).map(x => ({
      title: String(x?.title ?? '').trim().slice(0, 80),
      content: String(x?.content ?? '').trim().slice(0, 1200)
    })).filter(x => x.title || x.content) : []
    writeList('ai.knowledge', items, user, 'ai.knowledge.save', '知识库')
    return { status: 200, json: { ok: true, count: items.length } }
  })
}
