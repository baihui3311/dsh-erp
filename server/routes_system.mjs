// 系统/鉴权/设置路由：session、settings、timezones、periods、audit、backups、users、health
import fs from 'node:fs'
import path from 'node:path'
import {
  fail, localized, nowIso, todayInTz, currentPeriodInTz, localTimeInTz, utcOffsetLabel,
  hashPass, verifyPass, writeAudit, traceId
} from './util.mjs'
import { listTimezones, isValidZone, systemZone, offsetOf, toIana } from './timezones.mjs'
import { createSession, dropSession, resolveToken, permissionSet, requirePerm, hasPerm, rolesOf, getUser } from './perm.mjs'

function getSetting(db, key, fallback = null) {
  const r = db.prepare('SELECT Value FROM Setting WHERE Key=?').get(key)
  return r ? r.Value : fallback
}
function setSetting(db, key, value) {
  db.prepare('INSERT INTO Setting(Key,Value,UpdatedAt) VALUES(?,?,?) ON CONFLICT(Key) DO UPDATE SET Value=excluded.Value, UpdatedAt=excluded.UpdatedAt')
    .run(key, String(value), nowIso())
}

function openingState(db) {
  return db.prepare('SELECT * FROM OpeningState ORDER BY Id LIMIT 1').get()
}

export function registerSystemRoutes(on, db, engine) {
  const tzOf = () => getSetting(db, 'app.displayTimeZone') || systemZone()

  // ---- 无鉴权：健康检查 / 解锁 / 登录 ----
  on('GET', '/health', null, () => ({ status: 200, json: { status: 'ok', time: localTimeInTz(toIana(tzOf())) } }))

  on('POST', '/session/unlock', null, ({ body }) => {
    const passcode = String(body?.passcode ?? '')
    const stored = getSetting(db, 'security.passcodeHash')
    if (stored && !verifyPass(passcode, stored)) {
      throw fail(401, 'AUTH_FAILED', '口令错误', 'Invalid passcode')
    }
    const admin = db.prepare('SELECT Id FROM UserAccount WHERE UserName=? AND IsActive=1').get('admin')
    if (!admin) throw fail(500, 'INTERNAL_ERROR', '本机账号缺失', 'Local admin account missing')
    db.prepare('UPDATE UserAccount SET LastLoginAt=? WHERE Id=?').run(nowIso(), admin.Id)
    return { status: 200, json: { token: createSession(db, admin.Id), userName: 'admin', displayName: '系统管理员' } }
  })

  on('POST', '/auth/login', null, ({ body }) => {
    const userName = String(body?.userName ?? '').trim()
    const user = db.prepare('SELECT * FROM UserAccount WHERE UserName=? AND IsActive=1').get(userName)
    if (!user || !verifyPass(String(body?.password ?? ''), user.PasswordHash)) {
      throw fail(401, 'AUTH_FAILED', '认证失败', 'Authentication failed')
    }
    db.prepare('UPDATE UserAccount SET LastLoginAt=? WHERE Id=?').run(nowIso(), user.Id)
    const role = db.prepare('SELECT r.Code FROM UserRole ur JOIN Role r ON r.Id=ur.RoleId WHERE ur.UserId=? ORDER BY r.Id LIMIT 1').get(user.Id)
    return { status: 200, json: { token: createSession(db, user.Id), userName: user.UserName, displayName: user.DisplayName, role: role?.Code ?? null } }
  })

  on('POST', '/session/lock', 'f03.view', () => ({ status: 200, json: {} }))

  on('POST', '/session/passcode', 'f03.view', ({ body, user, lang }) => {
    const current = String(body?.currentPasscode ?? '')
    const next = body?.newPasscode === null || body?.newPasscode === undefined ? null : String(body.newPasscode)
    const stored = getSetting(db, 'security.passcodeHash')
    if ((stored || '') !== '' && !verifyPass(current, stored)) {
      throw fail(401, 'AUTH_FAILED', '口令错误', 'Invalid passcode')
    }
    if (next !== null && next.length > 0 && next.length < 6) {
      throw fail(422, 'VALIDATION_FAILED', '口令至少 6 位', 'Passcode must be at least 6 characters')
    }
    if (next === null || next.length === 0) {
      db.prepare('DELETE FROM Setting WHERE Key=?').run('security.passcodeHash')
    } else {
      setSetting(db, 'security.passcodeHash', hashPass(next))
    }
    writeAudit(db, user.Id, 'security.passcode', '本机口令', next ? '更新锁屏口令' : '清除锁屏口令')
    return { status: 200, json: { message: lang.startsWith('en') ? 'Passcode updated' : '口令已更新' } }
  })

  // ---- 设置 ----
  on('GET', '/system/settings', 'f03.view', () => {
    const tz = tzOf()
    return {
      status: 200,
      json: {
        language: getSetting(db, 'app.language', 'zh-CN'),
        displayTimeZone: tz,
        autoLockMinutes: Number(getSetting(db, 'security.autoLockMinutes', '15')),
        onboarded: getSetting(db, 'app.onboarded', 'true') === 'true',
        ianaTimeZone: toIana(tz),
        utcOffset: 'UTC' + offsetOf(toIana(tz)),
        localTime: localTimeInTz(toIana(tz)),
        dataDir: engine.dataDir
      }
    }
  })

  on('PUT', '/system/settings', 'f03.view', ({ body, user }) => {
    const lang = String(body?.language ?? 'zh-CN')
    if (lang !== 'zh-CN' && lang !== 'en-US') {
      throw fail(422, 'VALIDATION_FAILED', '语言仅支持 zh-CN / en-US', 'Language must be zh-CN or en-US')
    }
    setSetting(db, 'app.language', lang)
    const tz = body?.displayTimeZone
    if (tz !== undefined && tz !== null && String(tz) !== '') {
      if (!isValidZone(String(tz))) throw fail(422, 'VALIDATION_FAILED', '未知时区 ID', 'Unknown time zone id')
      setSetting(db, 'app.displayTimeZone', String(tz))
      engine.setDisplayTimeZone(String(tz))
    }
    if (body?.autoLockMinutes !== undefined && body?.autoLockMinutes !== null) {
      const m = Math.min(240, Math.max(0, Math.round(Number(body.autoLockMinutes) || 0)))
      setSetting(db, 'security.autoLockMinutes', String(m))
    }
    if (body?.onboarded !== undefined) setSetting(db, 'app.onboarded', body.onboarded ? 'true' : 'false')
    writeAudit(db, user.Id, 'system.settings', '系统设置', `语言 ${lang}`)
    return { status: 204, json: null }
  })

  on('GET', '/system/timezones', 'f03.view', () => ({ status: 200, json: listTimezones() }))

  // ---- 会计期间 ----
  on('GET', '/stock/periods', 'period.view', () => {
    const rows = db.prepare('SELECT Period, IsClosed, ClosedAt FROM StockPeriod ORDER BY Period DESC').all()
    const cur = currentPeriodInTz(tzOf())
    return { status: 200, json: rows.map(r => ({ ...r, isCurrent: r.Period === cur })) }
  })

  on('POST', '/stock/periods/:period/close', 'period.edit', ({ params, user }) => {
    const period = String(params.period)
    if (!/^\d{6}$/.test(period)) throw fail(422, 'VALIDATION_FAILED', '期间格式应为 yyyyMM', 'Period must be yyyyMM')
    const current = currentPeriodInTz(tzOf())
    if (period > current) throw fail(422, 'VALIDATION_FAILED', `期间 ${fmtPeriod(period)} 不能晚于当前期间 ${fmtPeriod(current)}`, `Period ${period} is in the future`)
    // 顺序结账：更早的每个业务月份都必须已结账
    const firstMonth = businessFirstMonth()
    for (let m = firstMonth; m && m < period; m = nextMonth(m)) {
      const row = db.prepare('SELECT IsClosed FROM StockPeriod WHERE Period=?').get(m)
      if (!row || !row.IsClosed) {
        throw fail(422, 'VALIDATION_FAILED', `期间 ${fmtPeriod(m)} 尚未结账，请按月顺序结账`, `Period ${m} is not closed; close periods in order`)
      }
    }
    const ex = db.prepare('SELECT * FROM StockPeriod WHERE Period=?').get(period)
    if (ex?.IsClosed) return { status: 204, json: null }
    if (ex) db.prepare('UPDATE StockPeriod SET IsClosed=1, ClosedAt=? WHERE Id=?').run(nowIso(), ex.Id)
    else db.prepare('INSERT INTO StockPeriod(Period,IsClosed,ClosedAt) VALUES(?,1,?)').run(period, nowIso())
    writeAudit(db, user.Id, 'period.close', `期间:${period}`, '结账')
    return { status: 204, json: null }
  })

  function fmtPeriod(ym) { return `${String(ym).slice(0, 4)}-${String(ym).slice(4)}` }
  function nextMonth(ym) {
    const y = Number(ym.slice(0, 4)), m = Number(ym.slice(4))
    return m === 12 ? `${y + 1}01` : `${y}${String(m + 1).padStart(2, '0')}`
  }
  function businessFirstMonth() {
    const os = db.prepare('SELECT OpeningDate FROM OpeningState ORDER BY Id LIMIT 1').get()
    const firsts = [os?.OpeningDate?.slice(0, 7).replace('-', '')]
    const minBill = db.prepare('SELECT MIN(BillDate) d FROM Bill').get()?.d
    if (minBill) firsts.push(minBill.slice(0, 7).replace('-', ''))
    const minLedger = db.prepare("SELECT MIN(substr(OccurredAt,1,7)) d FROM StockLedger").get()?.d
    if (minLedger) firsts.push(minLedger.replace('-', ''))
    return firsts.filter(Boolean).sort()[0] ?? currentPeriodInTz(tzOf())
  }

  on('POST', '/stock/periods/:period/reopen', 'period.edit', ({ params, user }) => {
    const period = String(params.period)
    if (!/^\d{6}$/.test(period)) throw fail(422, 'VALIDATION_FAILED', '期间格式应为 yyyyMM', 'Period must be yyyyMM')
    const latestClosed = db.prepare('SELECT MAX(Period) p FROM StockPeriod WHERE IsClosed=1').get().p
    if (latestClosed && period !== latestClosed) {
      throw fail(422, 'VALIDATION_FAILED', `须先反结账更晚的已结期间 ${fmtPeriod(latestClosed)}`, `Reopen the latest closed period ${latestClosed} first`)
    }
    db.prepare('UPDATE StockPeriod SET IsClosed=0, ClosedAt=NULL WHERE Period=?').run(period)
    writeAudit(db, user.Id, 'period.reopen', `期间:${period}`, '反结账')
    return { status: 204, json: null }
  })

  // ---- 审计日志 ----
  on('GET', '/system/audit-logs', 'g13.view', ({ q }) => {
    const action = (q.get('action') ?? '').trim()
    const keyword = (q.get('keyword') ?? '').trim()
    const page = Math.max(1, Number(q.get('page') ?? 1) || 1)
    const size = Math.min(200, Math.max(1, Number(q.get('size') ?? 50) || 50))
    const conds = [], args = []
    if (action) { conds.push('a.Action LIKE ?'); args.push(action + '%') }
    if (keyword) { conds.push('(a.Target LIKE ? OR a.Detail LIKE ?)'); args.push('%' + keyword + '%', '%' + keyword + '%') }
    const where = conds.length ? 'WHERE ' + conds.join(' AND ') : ''
    const total = db.prepare(`SELECT COUNT(*) n FROM AuditLog a ${where}`).get(...args).n
    const rows = db.prepare(`
      SELECT a.Id, a.CreatedAt, IFNULL(u.DisplayName, '本机用户') AS userName, a.Action, a.Target, a.Detail
      FROM AuditLog a LEFT JOIN UserAccount u ON u.Id = a.UserId ${where}
      ORDER BY a.Id DESC LIMIT ? OFFSET ?`).all(...args, size, (page - 1) * size)
    return {
      status: 200,
      json: {
        total,
        items: rows.map(r => ({
          id: r.Id, createdAt: r.CreatedAt, userName: r.userName,
          action: r.Action, target: r.Target, detail: r.Detail
        }))
      }
    }
  })

  // ---- 备份 ----
  on('GET', '/system/backups', 'backup.create', () => {
    const dir = engine.backupDir()
    if (!fs.existsSync(dir)) return { status: 200, json: [] }
    const items = fs.readdirSync(dir).filter(f => f.endsWith('.db')).map(f => {
      const st = fs.statSync(path.join(dir, f))
      return { name: f, sizeBytes: st.size, createdAt: st.mtime.toISOString() }
    }).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    return { status: 200, json: items }
  })

  on('POST', '/system/backups', 'backup.create', ({ user }) => {
    const created = engine.backupNow()
    writeAudit(db, user.Id, 'backup.create', `备份:${created.name}`, `${(created.sizeBytes / 1024).toFixed(0)} KB`)
    return { status: 200, json: { name: created.name, sizeBytes: created.sizeBytes, createdAt: created.createdAt } }
  })

  // ---- 用户 / 角色 / 权限矩阵（接口齐备；界面按原版未挂载） ----
  on('GET', '/system/users', 'g05.view', ({ q }) => {
    const keyword = (q.get('keyword') ?? '').trim()
    const rows = db.prepare(`
      SELECT u.Id, u.UserName, u.DisplayName, u.IsActive, u.PermVersion, u.LastLoginAt,
        IFNULL((SELECT GROUP_CONCAT(r.Name, ',') FROM UserRole ur JOIN Role r ON r.Id=ur.RoleId WHERE ur.UserId=u.Id), '') AS roles
      FROM UserAccount u ORDER BY u.Id`).all()
    const items = rows
      .filter(r => !keyword || r.UserName.includes(keyword) || r.DisplayName.includes(keyword))
      .map(r => ({
        id: r.Id, userName: r.UserName, displayName: r.DisplayName, isActive: !!r.IsActive,
        permVersion: r.PermVersion, lastLoginAt: r.LastLoginAt ?? null, roles: r.roles,
        hasStaff: !!db.prepare('SELECT Id FROM Staff WHERE UserId=?').get(r.Id)
      }))
    return { status: 200, json: { total: items.length, items } }
  })

  on('GET', '/system/roles', 'g10.view', () => {
    const rows = db.prepare('SELECT Id, Code, Name FROM Role ORDER BY Id').all()
    return {
      status: 200,
      json: rows.map(r => ({
        id: r.Id, code: r.Code, name: r.Name,
        userCount: db.prepare('SELECT COUNT(*) n FROM UserRole WHERE RoleId=?').get(r.Id).n,
        permissions: db.prepare('SELECT Code, Effect FROM RolePermission WHERE RoleId=?').all(r.Id)
          .map(p => ({ code: p.Code, effect: p.Effect }))
      }))
    }
  })

  // ---------------- AI 模型配置（外接 API / DSH 共享模型） ----------------
  const readAiCfg = () => {
    try { return JSON.parse(getSetting(db, 'ai.modelConfig', 'null') ?? 'null') ?? {} } catch { return {} }
  }
  on('GET', '/system/ai-config', 'f03.view', () => {
    const cfg = readAiCfg()
    return {
      status: 200,
      json: {
        provider: cfg.provider === 'dsh' ? 'dsh' : 'ext',
        baseUrl: cfg.baseUrl ?? 'https://api.deepseek.com/v1',
        model: cfg.model ?? '',
        dshModel: cfg.dshModel ?? '',
        dshBase: cfg.dshBase ?? 'http://127.0.0.1:8000/v1',
        hasKey: !!cfg.apiKey,
        updatedAt: cfg.updatedAt ?? null
      }
    }
  })
  on('PUT', '/system/ai-config', 'f03.view', ({ body, user }) => {
    const prev = readAiCfg()
    const provider = body?.provider === 'dsh' ? 'dsh' : 'ext'
    const cfg = {
      provider,
      baseUrl: String(body?.baseUrl ?? prev.baseUrl ?? 'https://api.deepseek.com/v1').trim(),
      model: String(body?.model ?? prev.model ?? '').trim(),
      dshModel: String(body?.dshModel ?? prev.dshModel ?? '').trim(),
      dshBase: String(body?.dshBase ?? prev.dshBase ?? 'http://127.0.0.1:8000/v1').trim(),
      apiKey: String(body?.apiKey ?? '').trim() || prev.apiKey || '',
      updatedAt: nowIso()
    }
    setSetting(db, 'ai.modelConfig', JSON.stringify(cfg))
    writeAudit(db, user.Id, 'ai.config.save', 'AI模型配置', provider === 'dsh' ? `DSH 共享模型 ${cfg.dshModel}` : `${cfg.model} @ ${cfg.baseUrl}`)
    return { status: 200, json: { ok: true, provider: cfg.provider, baseUrl: cfg.baseUrl, model: cfg.model, dshModel: cfg.dshModel, hasKey: !!cfg.apiKey } }
  })
  on('POST', '/system/ai-config/test', 'f03.view', async ({ body }) => {
    const prev = readAiCfg()
    const provider = body?.provider === 'dsh' ? 'dsh' : 'ext'
    const baseUrl = String(body?.baseUrl ?? prev.baseUrl ?? '').trim()
    const model = String(body?.model ?? prev.model ?? '').trim()
    const apiKey = String(body?.apiKey ?? '').trim() || prev.apiKey || ''
    if (provider === 'dsh') {
      if (!model) return { status: 200, json: { ok: false, error: '请先填写 DSH 共享模型名称' } }
      return { status: 200, json: { ok: true, provider: 'dsh', model, ms: 0, note: '将经由 DSH 宿主共享模型通道调用，无需 API Key' } }
    }
    if (!baseUrl || !model) return { status: 200, json: { ok: false, error: '请填写接口地址与模型名称' } }
    const url = /\/chat\/completions$/i.test(baseUrl) ? baseUrl : baseUrl.replace(/\/+$/, '') + '/chat/completions'
    const started = Date.now()
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'content-type': 'application/json', ...(apiKey ? { authorization: 'Bearer ' + apiKey } : {}) },
        body: JSON.stringify({ model, messages: [{ role: 'user', content: 'ping' }], max_tokens: 1, stream: false })
      })
      const ms = Date.now() - started
      if (!res.ok) {
        let detail = ''
        try { detail = (await res.text()).slice(0, 160) } catch { /* 忽略 */ }
        return { status: 200, json: { ok: false, ms, error: `HTTP ${res.status}${detail ? '：' + detail : ''}` } }
      }
      return { status: 200, json: { ok: true, ms, model } }
    } catch (e) {
      const msg = e?.cause?.message ?? e?.message ?? String(e)
      return { status: 200, json: { ok: false, ms: Date.now() - started, error: String(msg).slice(0, 160) } }
    }
  })

  on('GET', '/system/permissions', 'g11.view', () => {
    return {
      status: 200,
      json: db.prepare('SELECT Code, Name, Kind FROM Permission ORDER BY Kind, Code').all()
        .map(p => ({ code: p.Code, name: p.Name, kind: p.Kind }))
    }
  })

  on('GET', '/auth/me', null, ({ user }) => {
    if (!user) throw fail(401, 'AUTH_FAILED', '未登录', 'Not authenticated')
    const u = getUser(db, user.Id)
    if (!u) throw fail(401, 'AUTH_FAILED', '未登录', 'Not authenticated')
    return {
      status: 200,
      json: {
        user: { id: u.Id, userName: u.UserName, displayName: u.DisplayName },
        roles: rolesOf(db, u.Id),
        permissions: [...permissionSet(db, u.Id).entries()].map(([code, effect]) => ({ code, effect }))
      }
    }
  })

}
