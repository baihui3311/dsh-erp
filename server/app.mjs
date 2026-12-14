// ERP 引擎装配：路由分发、鉴权、多部分解析、备份
import fs from 'node:fs'
import path from 'node:path'
import { openDatabase, closeDatabase, resolveDataDir } from './db.mjs'
import { seedIfEmpty, upgradeSeeds } from './seed.mjs'
import {
  ApiError, fail, localized, nowIso, todayInTz, currentPeriodInTz,
  setDisplayTimeZone, displayTimeZone, parseCsv, traceId
} from './util.mjs'
import { resolveToken, permissionSet, hasPerm } from './perm.mjs'
import { registerSystemRoutes } from './routes_system.mjs'
import { registerMasterRoutes } from './routes_master.mjs'
import { registerBillRoutes } from './routes_bills.mjs'
import { registerFinanceRoutes } from './routes_finance.mjs'
import { registerReportRoutes } from './routes_reports.mjs'
import { registerAiRoutes } from './routes_ai.mjs'
import { xlsxBuild } from './xlsx.mjs'
import { toIana } from './timezones.mjs'

function compilePattern(pattern) {
  const names = []
  const re = pattern.replace(/:([A-Za-z]+)(\(([^)]+)\))?/g, (_, name, __, regex) => {
    names.push(name)
    return `(${regex ?? '[^/]+'})`
  })
  return { regex: new RegExp(`^${re}$`), names }
}

function parseMultipart(buffer, contentType) {
  const m = /boundary=(?:"([^"]+)"|([^;]+))/i.exec(contentType ?? '')
  if (!m) return []
  const boundary = '--' + (m[1] ?? m[2]).trim()
  const body = buffer
  const files = []
  let start = body.indexOf(boundary)
  while (start !== -1) {
    const next = body.indexOf(boundary, start + boundary.length)
    if (next === -1) break
    const part = body.subarray(start + boundary.length + 2, next - 2)
    const headerEnd = part.indexOf('\r\n\r\n')
    if (headerEnd !== -1) {
      const header = part.subarray(0, headerEnd).toString('utf8')
      const data = part.subarray(headerEnd + 4)
      const nameMatch = /name="([^"]*)"/i.exec(header)
      const fileMatch = /filename="([^"]*)"/i.exec(header)
      if (nameMatch) {
        files.push({ name: nameMatch[1], filename: fileMatch?.[1] ?? null, data })
      }
    }
    start = next
  }
  return files
}

function getSettingRaw(db, key) {
  const r = db.prepare('SELECT Value FROM Setting WHERE Key=?').get(key)
  return r ? r.Value : null
}

export function createEngine(config = {}) {
  const dataDir = resolveDataDir(config)
  const { db, dbPath } = openDatabase(dataDir)
  // 全量种子仅全新库执行；增量种子（权限码/字典项/规则默认值）每次启动幂等补齐，不触碰业务数据
  seedIfEmpty(db, { today: todayInTz(null) })
  upgradeSeeds(db)

  const engine = {
    db, dbPath, dataDir,
    xlsxBuild,
    traceId,
    displayTimeZone,
    tzIana: () => toIana(displayTimeZone() || getSettingRaw(db, 'app.displayTimeZone') || 'UTC'),
    setDisplayTimeZone: id => setDisplayTimeZone(toIana(id)),
    canSeeCost: () => engine._canSeeCost,
    partnerReceivable(id) {
      const opening = db.prepare('SELECT IFNULL(Receivable,0) n FROM OpeningPartner WHERE PartnerId=?').get(id)?.n ?? 0
      const sales = db.prepare(`SELECT IFNULL(SUM(TotalAmount),0) n FROM Bill WHERE PartnerId=? AND Type=2 AND State IN (3,4)`).get(id).n
      const returns = db.prepare(`SELECT IFNULL(SUM(TotalAmount),0) n FROM Bill WHERE PartnerId=? AND Type=6 AND State IN (3,4)`).get(id).n
      const settled = db.prepare(`SELECT IFNULL(SUM(s.Amount),0) n FROM Settlement s JOIN Bill b ON b.Id=s.BillId WHERE b.PartnerId=? AND b.Type=2`).get(id).n
      const retSettled = db.prepare(`SELECT IFNULL(SUM(s.Amount),0) n FROM Settlement s JOIN Bill b ON b.Id=s.BillId WHERE b.PartnerId=? AND b.Type=6`).get(id).n
      return Math.round((opening + sales - returns - settled - retSettled) * 100) / 100
    },
    partnerReceivableTotal() {
      const rows = db.prepare('SELECT Id FROM Partner').all()
      return rows.reduce((s, r) => s + engine.partnerReceivable(r.Id), 0)
    },
    partnerPayable(id) {
      const opening = db.prepare('SELECT IFNULL(Payable,0) n FROM OpeningPartner WHERE PartnerId=?').get(id)?.n ?? 0
      const purchases = db.prepare(`SELECT IFNULL(SUM(TotalAmount),0) n FROM Bill WHERE PartnerId=? AND Type=1 AND State IN (3,4)`).get(id).n
      const returns = db.prepare(`SELECT IFNULL(SUM(TotalAmount),0) n FROM Bill WHERE PartnerId=? AND Type=5 AND State IN (3,4)`).get(id).n
      const settled = db.prepare(`SELECT IFNULL(SUM(s.Amount),0) n FROM Settlement s JOIN Bill b ON b.Id=s.BillId WHERE b.PartnerId=? AND b.Type=1`).get(id).n
      const retSettled = db.prepare(`SELECT IFNULL(SUM(s.Amount),0) n FROM Settlement s JOIN Bill b ON b.Id=s.BillId WHERE b.PartnerId=? AND b.Type=5`).get(id).n
      return Math.round((opening + purchases - returns - settled - retSettled) * 100) / 100
    },
    backupDir: () => path.join(dataDir, 'backups'),
    backupNow() {
      const dir = engine.backupDir()
      fs.mkdirSync(dir, { recursive: true })
      const name = `erp-backup-${new Date().toISOString().slice(0, 19).replace(/[-:T]/g, '')}.db`
      const target = path.join(dir, name)
      db.prepare("VACUUM INTO ?").run(target)
      const sizeBytes = fs.statSync(target).size
      return { name, sizeBytes, createdAt: new Date().toISOString() }
    },
    parseImport(fileFinder, requiredHeader, maxMB = 4) {
      const file = fileFinder()
      if (!file || file.data.length === 0) {
        return { error: { status: 422, json: { code: 'VALIDATION_FAILED', message: '请选择 CSV 文件', messageEn: 'Please select a CSV file' } } }
      }
      if (file.data.length > maxMB * 1024 * 1024) {
        return { error: { status: 422, json: { code: 'VALIDATION_FAILED', message: `文件不能超过 ${maxMB}MB`, messageEn: `File must be under ${maxMB}MB` } } }
      }
      const rows = parseCsv(file.data.toString('utf8'))
      if (rows.length === 0) {
        return { error: { status: 422, json: { code: 'VALIDATION_FAILED', message: '文件为空', messageEn: 'File is empty' } } }
      }
      const head = rows[0].map(h => h.trim())
      const body = rows.slice(1).map(r => {
        const get = n => {
          const i = head.indexOf(n)
          return i >= 0 ? String(r[i] ?? '').trim() : ''
        }
        return { get, raw: r }
      })
      if (!head.includes(requiredHeader)) {
        return { error: { status: 422, json: { code: 'VALIDATION_FAILED', message: `缺少表头列：${requiredHeader}`, messageEn: `Missing header column: ${requiredHeader}` } } }
      }
      return { rows: body }
    },
    saveImportTask(userId, kind, total, success, errors) {
      const status = errors.length ? 'CompletedWithErrors' : 'Completed'
      const info = db.prepare(`INSERT INTO ImportTask(Kind,Status,Total,Success,Failed,Errors,UserId,CreatedAt,FinishedAt)
        VALUES(?,?,?,?,?,?,?,?,?)`).run(kind, status, total, success, errors.length, JSON.stringify(errors.slice(0, 50)), userId ?? null, nowIso(), nowIso())
      return {
        id: Number(info.lastInsertRowid), kind, status, total, success, failed: errors.length,
        errors: errors.slice(0, 20).map(e => ({ line: e.line, message: e.message }))
      }
    },
    requirePerm(ctx, code) {
      if (!hasPerm(ctx.perms, code)) {
        throw localized(fail(403, 'PERM_DENIED', `缺少权限 ${code}`, `Missing permission ${code}`), ctx.lang)
      }
    },
    close() {
      closeDatabase(db)
    }
  }
  engine._canSeeCost = false

  const routes = []
  const on = (method, pattern, code, handler) => routes.push({ method, pattern, ...compilePattern(pattern), code, handler })
  registerSystemRoutes(on, db, engine)
  registerMasterRoutes(on, db, engine)
  registerBillRoutes(on, db, engine)
  registerFinanceRoutes(on, db, engine)
  registerReportRoutes(on, db, engine)
  registerAiRoutes(on, db, engine)

  function hydrateTimeZone() {
    const row = db.prepare('SELECT Value FROM Setting WHERE Key=?').get('app.displayTimeZone')
    setDisplayTimeZone(toIana(row?.Value || ''))
    engine._canSeeCost = false
  }
  hydrateTimeZone()

  engine.handle = async function handle(method, apiPath, { headers = {}, body = null, rawBody = null, query = new URLSearchParams() } = {}) {
    const lang = String(headers['accept-language'] ?? headers['Accept-Language'] ?? 'zh-CN')
    const tid = traceId()
    try {
      const route = routes.find(r => r.method === method && r.regex.test(apiPath))
      if (!route) throw fail(404, 'NOT_FOUND', '接口不存在', 'API not found')
      const auth = resolveToken(db, headers.authorization ?? headers.Authorization)
      let user = null, perms = new Map()
      if (auth) {
        user = db.prepare('SELECT Id, UserName, DisplayName, IsActive FROM UserAccount WHERE Id=?').get(auth.userId)
        if (user?.IsActive) perms = permissionSet(db, user.Id)
        else user = null
      }
      if (route.code !== null && !user) {
        throw fail(401, 'AUTH_FAILED', '未登录或会话已过期', 'Not authenticated or session expired')
      }
      if (route.code !== null) {
        const alternatives = String(route.code).split('|')
        if (!alternatives.some(c => hasPerm(perms, c))) {
          throw localized(fail(403, 'PERM_DENIED', `缺少权限 ${alternatives[0]}`, `Missing permission ${alternatives[0]}`), lang)
        }
      }
      engine._canSeeCost = hasPerm(perms, 'field:BillLine.CostAmount')
      const match = route.regex.exec(apiPath)
      const params = {}
      route.names.forEach((n, i) => { params[n] = decodeURIComponent(match[i + 1]) })
      let files = null
      const ct = String(headers['content-type'] ?? headers['Content-Type'] ?? '')
      if (ct.includes('multipart/form-data')) {
        files = parseMultipart(rawBody ?? Buffer.alloc(0), ct)
        body = null
      } else if ((body === null || body === undefined) && rawBody && rawBody.length > 0 && ct.includes('application/json')) {
        try { body = JSON.parse(rawBody.toString('utf8')) } catch { body = null }
      }
      const result = await route.handler({
        q: query, query, body, params, files, user, perms, lang, headers,
        engine, db
      })
      return result
    } catch (e) {
      const err = e instanceof ApiError ? localized(e, lang) : e
      const status = err.status ?? 500
      if (status >= 500) {
        fs.appendFileSync(path.join(dataDir, 'engine-error.log'),
          `${nowIso()} ${method} ${apiPath}\n${err?.stack ?? err}\n`, 'utf8')
      }
      const body = err instanceof ApiError
        ? { ...err.toBody(tid), message: err.message, messageEn: err.extra?.messageEn ?? undefined }
        : { code: 'INTERNAL_ERROR', message: '服务器内部错误', messageEn: 'Internal error', traceId: tid }
      if (body.messageEn === undefined) delete body.messageEn
      return { status, json: body }
    }
  }

  // 启动即校准显示时区
  const tzRow = db.prepare('SELECT Value FROM Setting WHERE Key=?').get('app.displayTimeZone')
  engine.setDisplayTimeZone(tzRow?.Value || null)

  return engine
}
