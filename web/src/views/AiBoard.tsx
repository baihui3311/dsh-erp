import React, { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ApiError, http } from '../api'
import { DshBanner, DshButton, DshDialog, DshField, DshInput, DshPage, DshSegmented, DshSelect } from '../dsh'
import { Workbench } from './Workbench'
import { useI18n } from '../i18n'

type Cmd = { label: string; en: string; path: string; keywords: string[] }
type HistItem = { q: string; label: string; path: string; at: number; kind?: 'ai'; aiq?: string }
type Exchange = {
  q: string; status: 'running' | 'done' | 'error'
  sql?: string; columns?: string[]; rows?: Record<string, unknown>[]
  rowCount?: number; ms?: number; model?: string; error?: string
  sqlShow?: boolean; memAdded?: number; kbAdded?: number
}

const CMDS: Cmd[] = [
  { label: '新增采购入库', en: 'New Purchase Inbound', path: '/bills?type=1&new=1', keywords: ['采购入库', '入库', '收货', 'pi', 'inbound'] },
  { label: '新增采购订单', en: 'New Purchase Order', path: '/bills?type=9&new=1', keywords: ['采购订单', '下单', 'po', 'order'] },
  { label: '新增采购退货', en: 'New Purchase Return', path: '/bills?type=5&new=1', keywords: ['采购退货', '退货'] },
  { label: '新增销售出库', en: 'New Sales Outbound', path: '/bills?type=2&new=1', keywords: ['销售出库', '出库', '发货', 'so'] },
  { label: '新增销售退货', en: 'New Sales Return', path: '/bills?type=6&new=1', keywords: ['销售退货'] },
  { label: '库存调拨', en: 'Transfer', path: '/bills?type=3&new=1', keywords: ['调拨', '移库', 'transfer'] },
  { label: '库存盘点', en: 'Stock Take', path: '/bills?type=4&new=1', keywords: ['盘点', 'stocktake'] },
  { label: '物料档案', en: 'Materials', path: '/master/materials', keywords: ['物料', '新增物料', '档案', 'material'] },
  { label: '往来单位', en: 'Partners', path: '/master/partners', keywords: ['供应商', '客户', '往来', 'partner'] },
  { label: '库存查询', en: 'Stock', path: '/stock', keywords: ['库存', '现存', '查询库存', 'stock'] },
  { label: '财务核销', en: 'Finance', path: '/bills/finance', keywords: ['财务', '收款', '付款', '核销', '转账', 'finance'] },
  { label: '经营看板', en: 'Dashboard', path: '/reports/dashboard', keywords: ['看板', '经营', 'dashboard'] },
  { label: '进销存汇总表', en: 'Summary Report', path: '/reports/summary', keywords: ['汇总', '进销存汇总', 'summary'] },
  { label: '期初建账', en: 'Opening', path: '/master/opening', keywords: ['期初', '建账', 'opening'] },
  { label: '系统设置', en: 'Settings', path: '/system/settings', keywords: ['设置', '系统', 'settings'] }
]

const HIST_KEY = 'jxc.ai.history'

function loadHist(): HistItem[] {
  try { return JSON.parse(localStorage.getItem(HIST_KEY) ?? '[]') as HistItem[] } catch { return [] }
}
function saveHist(list: HistItem[]) {
  try { localStorage.setItem(HIST_KEY, JSON.stringify(list.slice(0, 50))) } catch { /* 忽略 */ }
}

export function AiBoard() {
  const { t, lang } = useI18n()
  const zh = lang === 'zh-CN'
  const nav = useNavigate()
  const [q, setQ] = useState('')
  const [thread, setThread] = useState<Exchange[]>([])
  const [hist, setHist] = useState<HistItem[]>(loadHist)
  const [histDlg, setHistDlg] = useState(false)
  const [histQ, setHistQ] = useState('')
  const [cfgDlg, setCfgDlg] = useState(false)
  const [cfgTab, setCfgTab] = useState<'ext' | 'dsh'>('ext')
  const [cfg, setCfg] = useState({ baseUrl: 'https://api.deepseek.com/v1', model: '', apiKey: '', dshModel: '', dshBase: 'http://127.0.0.1:8000/v1', hasKey: false })
  const [testing, setTesting] = useState(false)
  const [testMsg, setTestMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const [saveMsg, setSaveMsg] = useState('')
  const [sysDlg, setSysDlg] = useState(false)
  const [sysTab, setSysTab] = useState<'mem' | 'kb'>('mem')
  const [memItems, setMemItems] = useState<string[]>([])
  const [kbItems, setKbItems] = useState<{ title: string; content: string }[]>([])
  const [sysMsg, setSysMsg] = useState('')
  const [aiErr, setAiErr] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const followRef = useRef<HTMLInputElement>(null)
  const contentRef = useRef<HTMLElement | null>(null)
  const hour = new Date().getHours()
  const greet = hour < 5 ? '凌晨好' : hour < 9 ? '早上好' : hour < 12 ? '上午好' : hour < 14 ? '中午好' : hour < 18 ? '下午好' : '晚上好'

  const matches = useMemo(() => {
    const s = q.trim().toLowerCase()
    if (!s) return []
    return CMDS.filter(c => c.label.toLowerCase().includes(s) || c.en.toLowerCase().includes(s)
      || c.keywords.some(k => { const kk = k.toLowerCase(); return kk.includes(s) || s.includes(kk) })).slice(0, 6)
  }, [q])
  const filtered = useMemo(() => {
    const s = histQ.trim().toLowerCase()
    if (!s) return hist
    return hist.filter(h => h.q.toLowerCase().includes(s) || h.label.toLowerCase().includes(s))
  }, [hist, histQ])
  const dshOpts = useMemo(() => {
    const o: { value: string; label: string }[] = [
      { value: '', label: zh ? '自动（宿主默认模型）' : 'Auto (host default)' },
      { value: 'glm-5.3-flash', label: 'glm-5.3-flash' }
    ]
    const s = cfg.dshModel.trim()
    if (s && !o.some(x => x.value === s)) o.push({ value: s, label: s })
    return o
  }, [cfg.dshModel, zh])

  useEffect(() => { if (thread.length === 0) inputRef.current?.focus() }, [thread.length])
  // 任何状态下点击 AI 工作台图标 → 重置回首次登录的首页板
  useEffect(() => {
    const reset = () => { setThread([]); setQ(''); setAiErr('') }
    window.addEventListener('m10.ai.reset', reset)
    return () => window.removeEventListener('m10.ai.reset', reset)
  }, [])
  useEffect(() => {
    const el = contentRef.current ?? document.querySelector('.content')
    if (el) el.scrollTop = el.scrollHeight
  }, [thread])

  function runMatch(m: Cmd, raw: string) {
    const list = [{ q: raw, label: m.label, path: m.path, at: Date.now() }, ...loadHist().filter(x => x.q !== raw)]
    saveHist(list)
    setHist(list.slice(0, 50))
    nav(m.path)
  }
  function submit() {
    const s = q.trim()
    if (!s) return
    // 长句或带疑问词的自然语言问题优先走 AI 查询；短指令走菜单直达
    const questionish = s.length >= 12 || /(哪些|多少|怎么|为什么|统计|汇总|排行|最多|最少|合计|平均|[?？])/.test(s)
    if (!questionish && matches[0]) { runMatch(matches[0], s); return }
    void ask(s)
  }
  async function ask(question: string) {
    setThread(prev => [...prev, { q: question, status: 'running' }])
    setQ('')
    try {
      const r = await http.post<{ sql: string; columns: string[]; rows: Record<string, unknown>[]; rowCount: number; ms: number; model: string; memAdded: number; kbAdded: number }>('/ai/query', { q: question })
      setThread(prev => prev.map(x => x.q === question && x.status === 'running'
        ? { ...x, status: 'done', sql: r.sql, columns: r.columns, rows: r.rows, rowCount: r.rowCount, ms: r.ms, model: r.model, memAdded: r.memAdded, kbAdded: r.kbAdded }
        : x))
      const list = [{ q: question, label: 'AI 查询', path: '/ai', at: Date.now(), kind: 'ai' as const, aiq: question }, ...loadHist().filter(x => x.q !== question)]
      saveHist(list)
      setHist(list.slice(0, 50))
    } catch (e) {
      const msg = e instanceof ApiError ? e.message : 'AI 查询失败'
      setThread(prev => prev.map(x => x.q === question && x.status === 'running' ? { ...x, status: 'error', error: msg } : x))
    } finally {
      followRef.current?.focus()
    }
  }
  function submitFollow() {
    const s = q.trim()
    if (!s) return
    void ask(s)
  }
  function newSession() {
    setThread([])
    setQ('')
    inputRef.current?.focus()
  }
  async function openCfg() {
    setCfgDlg(true); setTestMsg(null); setSaveMsg('')
    try {
      const d = await http.get<{ provider: string; baseUrl: string; model: string; dshModel: string; dshBase: string; hasKey: boolean }>('/system/ai-config')
      setCfgTab(d.provider === 'dsh' ? 'dsh' : 'ext')
      setCfg({ baseUrl: d.baseUrl ?? 'https://api.deepseek.com/v1', model: d.model ?? '', apiKey: '', dshModel: d.dshModel ?? '', dshBase: d.dshBase ?? 'http://127.0.0.1:8000/v1', hasKey: !!d.hasKey })
    } catch { /* 打开失败保留默认值 */ }
  }
  async function saveCfg() {
    setSaveMsg(''); setTestMsg(null)
    try {
      await http.put('/system/ai-config', { provider: cfgTab, baseUrl: cfg.baseUrl, model: cfg.model, apiKey: cfg.apiKey, dshModel: cfg.dshModel, dshBase: cfg.dshBase })
      setCfg(c => ({ ...c, hasKey: c.apiKey.trim() !== '' || c.hasKey, apiKey: '' }))
      setSaveMsg(zh ? '模型配置已保存' : 'Saved')
    } catch (e) { setSaveMsg(e instanceof ApiError ? e.message : '保存失败') }
  }
  async function testCfg() {
    setTesting(true); setTestMsg(null); setSaveMsg('')
    try {
      const r = await http.post<{ ok: boolean; ms?: number; error?: string; note?: string }>('/system/ai-config/test',
        { provider: cfgTab, baseUrl: cfg.baseUrl, model: cfg.model, apiKey: cfg.apiKey, dshModel: cfg.dshModel, dshBase: cfg.dshBase })
      setTestMsg({ ok: !!r.ok, text: r.ok ? (zh ? `连接成功${r.ms ? ' · ' + r.ms + 'ms' : ''}${r.note ? ' · ' + r.note : ''}` : 'OK') : (zh ? '连接失败：' + (r.error ?? '') : 'Fail: ' + (r.error ?? '')) })
    } catch (e) { setTestMsg({ ok: false, text: e instanceof ApiError ? e.message : '测试失败' }) } finally { setTesting(false) }
  }
  async function openSys() {
    setSysDlg(true); setSysMsg('')
    try {
      const [m, k] = await Promise.all([
        http.get<{ items: string[] }>('/system/ai-memory'),
        http.get<{ items: { title: string; content: string }[] }>('/system/ai-knowledge')
      ])
      setMemItems(m.items ?? [])
      setKbItems(k.items ?? [])
    } catch { /* 保留空列表 */ }
  }
  async function saveSys() {
    setSysMsg('')
    try {
      if (sysTab === 'mem') await http.put('/system/ai-memory', { items: memItems })
      else await http.put('/system/ai-knowledge', { items: kbItems })
      setSysMsg(zh ? '已保存' : 'Saved')
    } catch (e) { setSysMsg(e instanceof ApiError ? e.message : '保存失败') }
  }
  function exportHtml(x: Exchange) {
    const rows = x.rows ?? []
    const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    const html = [
      '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>AI 查询报告 · ' + esc(x.q).slice(0, 40) + '</title>',
      '<style>body{font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;margin:24px;color:#171a1d;background:#f2f3f5}',
      '.card{background:#fff;border:1px solid #e4e7eb;border-radius:12px;padding:18px;margin-bottom:14px}',
      'h1{font-size:20px;margin:0 0 6px}h3{font-size:15px;margin:0 0 8px}',
      '.meta{color:#8a919c;font-size:12.5px;margin-bottom:10px}',
      'pre{background:#0f1115;color:#dde6f5;border-radius:8px;padding:10px;font-size:12.5px;overflow:auto;white-space:pre-wrap}',
      'table{border-collapse:collapse;width:100%;font-size:13px;background:#fff}',
      'th,td{border:1px solid #e4e7eb;padding:6px 9px;text-align:left}th{background:#f7f8fa}',
      'tr:nth-child(even) td{background:#fafbfc}</style></head><body>',
      '<h1>AI 查询报告</h1>',
      '<div class="card"><h3>问题</h3><div>' + esc(x.q) + '</div>',
      '<div class="meta">生成时间：' + new Date().toLocaleString('zh-CN') + ' · 模型：' + esc(x.model ?? '') + ' · 耗时：' + (x.ms ?? 0) + 'ms · 结果：' + (x.rowCount ?? 0) + ' 行</div></div>',
      '<div class="card"><h3>SQL</h3><pre>' + esc(x.sql ?? '') + '</pre></div>',
      '<div class="card"><h3>结果（数据窗体）</h3><div style="overflow:auto"><table><thead><tr>',
      (x.columns ?? []).map(c => '<th>' + esc(c) + '</th>').join(''),
      '</tr></thead><tbody>',
      rows.map(r => '<tr>' + (x.columns ?? []).map(c => '<td>' + esc(r[c] ?? '') + '</td>').join('') + '</tr>').join(''),
      '</tbody></table></div></div></body></html>'
    ].join('')
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'AI查询_' + new Date().toISOString().slice(0, 10) + '_' + Date.now().toString().slice(-4) + '.html'
    a.click()
    URL.revokeObjectURL(a.href)
  }
  async function exportExcel(x: Exchange) {
    setAiErr('')
    try {
      const base = (globalThis as any).__DSH_API_BASE__ || '/api/m10-erp'
      const tk = localStorage.getItem('jxc.token') ?? ''
      const res = await fetch(base + '/api/v1/ai/export', {
        method: 'POST',
        headers: { 'content-type': 'application/json', authorization: 'Bearer ' + tk },
        body: JSON.stringify({ columns: x.columns ?? [], rows: (x.rows ?? []).slice(0, 500) })
      })
      if (!res.ok) throw new Error('HTTP ' + res.status)
      const blob = await res.blob()
      const a = document.createElement('a')
      a.href = URL.createObjectURL(blob)
      a.download = 'AI查询_' + new Date().toISOString().slice(0, 10) + '_' + Date.now().toString().slice(-4) + '.xlsx'
      a.click()
      URL.revokeObjectURL(a.href)
    } catch (e) { setAiErr(zh ? 'Excel 导出失败：' + String(e?.message ?? e) : 'Export failed') }
  }

  const boardView = thread.length === 0
  return (
    <DshPage title={zh ? 'AI 工作台' : 'AI Workbench'} compact
      actions={
        <div style={{ display: 'flex', gap: 8 }}>
          <DshButton variant="primary" onClick={newSession}>{zh ? '新建对话' : 'New Session'}</DshButton>
          <DshButton onClick={() => { setHistDlg(true); setHistQ('') }}>{zh ? '历史对话' : 'History'}</DshButton>
          <DshButton onClick={() => void openCfg()}>{zh ? '模型配置' : 'Models'}</DshButton>
          <DshButton onClick={() => void openSys()}>{zh ? 'AI 系统设置' : 'AI Settings'}</DshButton>
        </div>
      }>
      {boardView ? (
        <>
          <div className="ai-card">
            <h2 className="ai-greet">{greet}</h2>
            <p className="ai-sub">{zh ? '询问进销存数据（AI 查询），或直达任意功能模块。' : 'Ask your data, or jump to any module.'}</p>
            <div className="ai-box">
              <input ref={inputRef} className="ai-input" value={q}
                placeholder={zh ? '问数据或输指令（如「库存最多的10个物料」「采购入库」）…' : 'Ask data or type a command…'}
                onChange={e => setQ(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') submit() }} />
              {matches.length > 0 ? (
                <div className="ai-matches">
                  {matches.map(m => (
                    <button key={m.path + m.label} className="ai-match" onClick={() => runMatch(m, q.trim())}>
                      <span>{zh ? m.label : m.en}</span><small>{m.path}</small>
                    </button>
                  ))}
                </div>
              ) : null}
              <div className="ai-chips">
                {CMDS.filter(c => !['物料档案', '往来单位', '系统设置', '期初建账'].includes(c.label)).map(c => (
                  <button key={c.label} className="ai-chip" onClick={() => nav(c.path)}>{zh ? c.label : c.en}</button>
                ))}
              </div>
            </div>
          </div>
          <div className="ai-overview">
            <Workbench />
          </div>
        </>
      ) : (
        <div className="ai-thread" ref={el => { contentRef.current = el }}>
          {aiErr ? <DshBanner tone="r">{aiErr}</DshBanner> : null}
          {thread.map((x, i) => (
            <React.Fragment key={i}>
              <div className="ai-u"><div className="bubble">{x.q}</div></div>
              <div className="ai-a">
                <div className="mark">M10</div>
                <div className="card">
                  {x.status === 'running' ? (
                    <div className="ai-stage"><span className="spin">…</span>{zh ? '正在理解问题并生成只读 SQL…' : 'Generating SQL…'}</div>
                  ) : x.status === 'error' ? (
                    <DshBanner tone="r">{x.error}</DshBanner>
                  ) : (
                    <>
                      <div className="ai-stage">✓ {zh ? '已生成只读 SQL 并执行' : 'SQL generated & executed'}</div>
                      <div className="ai-meta">
                        <span>{x.rowCount} {zh ? '行' : 'rows'}</span><span>{x.ms}ms</span><span>{x.model}</span>
                        {(x.memAdded ?? 0) + (x.kbAdded ?? 0) > 0 ? <span style={{ color: 'var(--fde-color-success)' }}>{zh ? `自动记忆 +${x.memAdded} · 知识库 +${x.kbAdded}` : `+${x.memAdded} mem · +${x.kbAdded} kb`}</span> : null}
                        <button className="dsh-btn sm" onClick={() => setThread(p => p.map((y, j) => j === i ? { ...y, sqlShow: !y.sqlShow } : y))}>{x.sqlShow ? (zh ? '隐藏 SQL' : 'Hide SQL') : (zh ? '查看 SQL' : 'View SQL')}</button>
                        <button className="dsh-btn sm" onClick={() => void exportExcel(x)}>{zh ? '导出 Excel' : 'Excel'}</button>
                        <button className="dsh-btn sm" onClick={() => exportHtml(x)}>{zh ? '导出 HTML' : 'Export HTML'}</button>
                      </div>
                      {(x as Exchange & { sqlShow?: boolean }).sqlShow ? <pre className="ai-sql">{x.sql}</pre> : null}
                      {(x.rows ?? []).length === 0 ? <div className="ai-stage">{zh ? '查询结果为空。' : 'No rows.'}</div> : (
                        <div className="table-wrap" style={{ maxHeight: 340, marginTop: 8 }}>
                          <table className="dsh-tbl">
                            <thead><tr>{(x.columns ?? []).map(c => <th key={c}>{c}</th>)}</tr></thead>
                            <tbody>
                              {(x.rows ?? []).slice(0, 50).map((r, ri) => (
                                <tr key={ri}>{(x.columns ?? []).map(c => <td key={c}>{String(r[c] ?? '')}</td>)}</tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                      {(x.rowCount ?? 0) > 50 ? <div className="ai-meta">{zh ? `仅显示前 50 行，共 ${x.rowCount} 行；完整数据请「导出 HTML」。` : `Showing 50 of ${x.rowCount}.`}</div> : null}
                    </>
                  )}
                </div>
              </div>
            </React.Fragment>
          ))}
          <div className="ai-follow">
            <input ref={followRef} className="dsh-input" style={{ flex: 1 }}
              placeholder={zh ? '继续提问（AI 将查询数据库，如「上月采购金额合计」）…' : 'Continue asking…'}
              value={q} onChange={e => setQ(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') submitFollow() }} />
            <DshButton variant="primary" onClick={submitFollow} disabled={!q.trim() || thread.some(x => x.status === 'running')}>{zh ? '发送' : 'Send'}</DshButton>
          </div>
        </div>
      )}
      <DshDialog open={histDlg} title={zh ? '历史对话' : 'History'} onClose={() => setHistDlg(false)} wide
        footer={<>
          <DshButton onClick={() => setHistDlg(false)}>{t.common.close}</DshButton>
          {hist.length > 0 ? <DshButton variant="danger" onClick={() => { saveHist([]); setHist([]) }}>{zh ? '清空历史' : 'Clear'}</DshButton> : null}
        </>}>
        <input className="dsh-input" style={{ width: '100%', marginBottom: 10 }}
          placeholder={zh ? '搜索指令、模块或单据路径…' : 'Search commands or modules…'}
          value={histQ} onChange={e => setHistQ(e.target.value)} />
        <div className="ai-hist-list">
          {filtered.length === 0 ? <div className="ai-hist-empty">{zh ? '暂无历史对话' : 'No history yet'}</div> : filtered.map((h, i) => (
            <button key={h.at + '-' + i} className="ai-hist-item" onClick={() => {
              setHistDlg(false)
              if (h.kind === 'ai' && h.aiq) { nav('/ai'); setThread(prev => prev); void ask(h.aiq); return }
              nav(h.path)
            }}>
              <span className="ai-hist-q">{h.q}</span>
              <small>{h.label} · {new Date(h.at).toLocaleString(zh ? 'zh-CN' : 'en-US', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })}</small>
            </button>
          ))}
        </div>
      </DshDialog>
      <DshDialog open={cfgDlg} title={zh ? '模型配置' : 'Model Settings'} onClose={() => setCfgDlg(false)} wide
        footer={<>
          <DshButton onClick={() => setCfgDlg(false)}>{t.common.close}</DshButton>
          <DshButton onClick={() => void testCfg()} disabled={testing}>{testing ? (zh ? '测试中…' : 'Testing…') : (zh ? '测试连接' : 'Test')}</DshButton>
          <DshButton variant="primary" onClick={() => void saveCfg()}>{t.common.save}</DshButton>
        </>}>
        <DshSegmented value={cfgTab} onChange={v => { setCfgTab(v as 'ext' | 'dsh'); setTestMsg(null); setSaveMsg('') }}
          options={[{ value: 'ext', label: zh ? '外接大模型 API' : 'External API' }, { value: 'dsh', label: zh ? 'DSH 共享模型' : 'DSH Shared' }]} />
        <div style={{ height: 14 }} />
        {cfgTab === 'ext' ? (
          <div>
            <DshField label={zh ? '接口地址' : 'Base URL'} required>
              <DshInput value={cfg.baseUrl} placeholder="https://api.deepseek.com/v1" onChange={v => setCfg(c => ({ ...c, baseUrl: v }))} />
            </DshField>
            <DshField label={zh ? '模型名称' : 'Model'} required>
              <DshInput value={cfg.model} placeholder="deepseek-chat" onChange={v => setCfg(c => ({ ...c, model: v }))} />
            </DshField>
            <DshField label={zh ? 'API Key' : 'API Key'}>
              <DshInput type="password" value={cfg.apiKey}
                placeholder={cfg.hasKey ? (zh ? '已保存 — 留空保持不变' : 'Saved — leave empty to keep') : 'sk-…'}
                onChange={v => setCfg(c => ({ ...c, apiKey: v }))} />
            </DshField>
          </div>
        ) : (
          <div>
            <DshBanner tone="b">{zh ? '经由 OpenAI 兼容网关调用共享模型（默认宿主捆绑地址；也可指向 ollama 等本机网关）。' : 'OpenAI-compatible gateway for shared models.'}</DshBanner>
            <div style={{ height: 12 }} />
            <DshField label={zh ? '网关地址' : 'Gateway URL'}>
              <DshInput value={cfg.dshBase} placeholder="http://127.0.0.1:8000/v1" onChange={v => setCfg(c => ({ ...c, dshBase: v }))} />
            </DshField>
            <DshField label={zh ? '共享模型' : 'Shared Model'}>
              <DshSelect value={cfg.dshModel} onChange={v => setCfg(c => ({ ...c, dshModel: v }))} options={dshOpts} />
            </DshField>
          </div>
        )}
        {testMsg ? <DshBanner tone={testMsg.ok ? 'g' : 'r'}>{testMsg.text}</DshBanner> : null}
        {saveMsg ? <DshBanner tone="g">{saveMsg}</DshBanner> : null}
      </DshDialog>
      <DshDialog open={sysDlg} title={zh ? 'AI 系统设置' : 'AI System Settings'} onClose={() => setSysDlg(false)} x3
        footer={<>
          <DshButton onClick={() => setSysDlg(false)}>{t.common.close}</DshButton>
          <DshButton variant="primary" onClick={() => void saveSys()}>{t.common.save}</DshButton>
        </>}>
        <DshSegmented value={sysTab} onChange={v => { setSysTab(v as 'mem' | 'kb'); setSysMsg('') }}
          options={[{ value: 'mem', label: zh ? '对话记忆' : 'Memory' }, { value: 'kb', label: zh ? '知识库' : 'Knowledge' }]} />
        <div style={{ height: 12 }} />
        {sysMsg ? <DshBanner tone="g">{sysMsg}</DshBanner> : null}
        {sysTab === 'mem' ? (
          <>
            <div style={{ fontSize: 13, color: 'var(--fde-color-text-2)', margin: '4px 0 10px' }}>
              {zh ? '对话记忆是跨会话生效的业务约定与偏好，AI 查询时会自动遵循（上限 50 条）。' : 'Memories persist across sessions and guide AI queries.'}
            </div>
            {memItems.map((m, i) => (
              <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                <span style={{ flex: 'none', width: 26, textAlign: 'right', fontSize: 13, color: 'var(--fde-color-text-3)', paddingTop: 7 }}>{i + 1}.</span>
                <input className="dsh-input" style={{ flex: 1 }} value={m} onChange={e => setMemItems(list => list.map((x, j) => j === i ? e.target.value : x))} />
                <DshButton variant="danger" onClick={() => setMemItems(list => list.filter((_, j) => j !== i))}>{t.common.del}</DshButton>
              </div>
            ))}
            <DshButton onClick={() => setMemItems(list => [...list, ''])}>{zh ? '+ 新增记忆' : '+ Add'}</DshButton>
          </>
        ) : (
          <>
            <div style={{ fontSize: 13, color: 'var(--fde-color-text-2)', margin: '4px 0 10px' }}>
              {zh ? '知识库条目作为背景知识注入 AI（上限 30 条），例如物料分类口径、默认税率、业务规则说明。' : 'Knowledge entries are injected as background for AI.'}
            </div>
            {kbItems.map((k, i) => (
              <div key={i} style={{ border: '1px solid var(--fde-color-line)', borderRadius: 10, padding: 10, marginBottom: 8 }}>
                <div style={{ display: 'flex', gap: 8, marginBottom: 6 }}>
                  <input className="dsh-input" style={{ flex: 1 }} value={k.title} placeholder={zh ? '标题（如：默认税率口径）' : 'Title'} onChange={e => setKbItems(list => list.map((x, j) => j === i ? { ...x, title: e.target.value } : x))} />
                  <DshButton variant="danger" onClick={() => setKbItems(list => list.filter((_, j) => j !== i))}>{t.common.del}</DshButton>
                </div>
                <input className="dsh-input" style={{ width: '100%' }} value={k.content} placeholder={zh ? '内容（如：所有报表税率默认 13%，出口物料为 0）' : 'Content'} onChange={e => setKbItems(list => list.map((x, j) => j === i ? { ...x, content: e.target.value } : x))} />
              </div>
            ))}
            <DshButton onClick={() => setKbItems(list => [...list, { title: '', content: '' }])}>{zh ? '+ 新增条目' : '+ Add'}</DshButton>
          </>
        )}
      </DshDialog>
    </DshPage>
  )
}
