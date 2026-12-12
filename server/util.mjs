// 通用工具：错误码文案（中/英）、数值格式化、显示时区时钟、CSV 解析、流水号、审计
import crypto from 'node:crypto'

export class ApiError extends Error {
  constructor(status, code, message, extra = {}) {
    super(message)
    this.status = status
    this.code = code
    this.extra = extra
  }
  toBody(traceId) {
    return { code: this.code, message: this.message, traceId, ...this.extra }
  }
}

export function fail(status, code, messageZh, messageEn, extra = {}) {
  return new ApiError(status, code, messageZh, { ...extra, messageEn: messageEn ?? messageZh })
}

// ErrorText：按 Accept-Language 选择消息（默认中文）
export function localized(err, lang) {
  if (!(err instanceof ApiError)) return err
  if (String(lang || '').toLowerCase().startsWith('en') && err.extra?.messageEn) {
    return new ApiError(err.status, err.code, err.extra.messageEn, { ...err.extra })
  }
  return err
}

// 数值输出：与原 .NET DecimalStringConverter 对齐（金额 2 位、数量 4 位、均价 4 位）
export function dec2(v) {
  const n = Number(v ?? 0)
  if (!Number.isFinite(n)) return '0.00'
  return n.toFixed(2)
}
export function dec4(v) {
  const n = Number(v ?? 0)
  if (!Number.isFinite(n)) return '0.0000'
  return n.toFixed(4)
}
export function dec0(v) {
  const n = Number(v ?? 0)
  return String(Math.round(n))
}
// 数量输出按原实现习惯：整数显示 1 位小数（如 60.0），与 .NET "0.0####" 近似
export function qty(v) {
  const n = Number(v ?? 0)
  if (!Number.isFinite(n)) return '0.0'
  const r = Math.round(n * 10000) / 10000
  return Number.isInteger(r) ? r.toFixed(1) : String(r)
}
export function num2(v) { return Math.round(Number(v ?? 0) * 100) / 100 }
export function num4(v) { return Math.round(Number(v ?? 0) * 10000) / 10000 }

// AppClock：展示时区（IANA）决定「今天 / 当前期间 / 本地时间」
let displayTz = null
export function setDisplayTimeZone(iana) { displayTz = iana || null }
export function displayTimeZone() { return displayTz }

export function nowIso() { return new Date().toISOString() }

function partsIn(tz, date = new Date()) {
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone: tz || 'UTC', hourCycle: 'h23',
    year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit'
  })
  const p = {}
  for (const part of fmt.formatToParts(date)) p[part.type] = part.value
  return p
}

export function todayInTz(tz) {
  try { const p = partsIn(tz || displayTz); return `${p.year}-${p.month}-${p.day}` }
  catch { return new Date().toISOString().slice(0, 10) }
}
export function currentPeriodInTz(tz) { return todayInTz(tz).slice(0, 7).replace('-', '') }
export function localTimeInTz(tz) {
  try { const p = partsIn(tz || displayTz); return `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}` }
  catch { return new Date().toISOString().slice(0, 16).replace('T', ' ') }
}
export function utcOffsetLabel(tz) {
  try {
    const now = new Date()
    const p = partsIn(tz)
    const asUtc = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second)
    const diff = Math.round((asUtc - now.getTime()) / 60000)
    const sign = diff < 0 ? '-' : '+'
    const a = Math.abs(diff)
    return `UTC${sign}${String(Math.floor(a / 60)).padStart(2, '0')}:${String(a % 60).padStart(2, '0')}`
  } catch { return 'UTC+00:00' }
}
export function daysBetween(fromYmd, toYmd) {
  return Math.round((Date.parse(toYmd + 'T00:00:00Z') - Date.parse(fromYmd + 'T00:00:00Z')) / 86400000)
}
export function addDays(ymd, n) {
  const d = new Date(ymd + 'T00:00:00Z')
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}
export function monthEnd(ym) {
  const [y, m] = ym.split('-').map(Number)
  const d = new Date(Date.UTC(y, m, 0))
  return d.toISOString().slice(0, 10)
}

// 口令哈希：scrypt（内置），格式 "scrypt:saltHex:hashHex"
export function hashPass(password) {
  const salt = crypto.randomBytes(16)
  const hash = crypto.scryptSync(String(password ?? ''), salt, 32)
  return `scrypt:${salt.toString('hex')}:${hash.toString('hex')}`
}
export function verifyPass(password, stored) {
  try {
    const [algo, saltHex, hashHex] = String(stored || '').split(':')
    if (algo !== 'scrypt') return false
    const hash = crypto.scryptSync(String(password ?? ''), Buffer.from(saltHex, 'hex'), 32)
    return crypto.timingSafeEqual(hash, Buffer.from(hashHex, 'hex'))
  } catch { return false }
}
export function newToken() { return crypto.randomBytes(24).toString('base64url') }
export function traceId() { return crypto.randomBytes(8).toString('hex') }

// 单号：前缀-yyyyMM-0000，按月独立流水
export function nextBillNo(db, prefix, period) {
  const row = db.prepare('SELECT LastNo FROM NumberSequence WHERE Prefix=? AND Period=?').get(prefix, period)
  const next = (row?.LastNo ?? 0) + 1
  if (row) db.prepare('UPDATE NumberSequence SET LastNo=? WHERE Prefix=? AND Period=?').run(next, prefix, period)
  else db.prepare('INSERT INTO NumberSequence(Prefix,Period,LastNo) VALUES(?,?,?)').run(prefix, period, next)
  return `${prefix}-${period}-${String(next).padStart(4, '0')}`
}

/// 批次编码规则（Setting: batch.rule）。默认：4位年 + 2位月 + 2位日 + 4位流水号
export function readBatchRule(db) {
  try {
    const row = db.prepare('SELECT Value FROM Setting WHERE Key=?').get('batch.rule')
    const r = row ? JSON.parse(row.Value) : {}
    return {
      prefix: String(r.prefix ?? '').trim().slice(0, 10),
      dateFormat: ['YYYYMMDD', 'YYYYMM', 'NONE'].includes(r.dateFormat) ? r.dateFormat : 'YYYYMMDD',
      seqDigits: Math.min(8, Math.max(2, Number(r.seqDigits) || 4))
    }
  } catch { return { prefix: '', dateFormat: 'YYYYMMDD', seqDigits: 4 } }
}

export function batchSample(rule, dateStr = '2026-12-12') {
  const datePart = rule.dateFormat === 'YYYYMMDD' ? dateStr.replace(/-/g, '')
    : rule.dateFormat === 'YYYYMM' ? dateStr.slice(0, 7).replace('-', '') : ''
  return rule.prefix + datePart + '1'.padStart(rule.seqDigits, '0')
}

/// 按规则生成下一批次号（流水号按日期段独立递增）
export function nextBatchNo(db, dateStr) {
  const rule = readBatchRule(db)
  const datePart = rule.dateFormat === 'YYYYMMDD' ? dateStr.replace(/-/g, '')
    : rule.dateFormat === 'YYYYMM' ? dateStr.slice(0, 7).replace('-', '') : ''
  const period = datePart || 'ALL'
  const row = db.prepare('SELECT LastNo FROM NumberSequence WHERE Prefix=? AND Period=?').get('BATCH', period)
  const next = (row?.LastNo ?? 0) + 1
  if (row) db.prepare('UPDATE NumberSequence SET LastNo=? WHERE Prefix=? AND Period=?').run(next, 'BATCH', period)
  else db.prepare('INSERT INTO NumberSequence(Prefix,Period,LastNo) VALUES(?,?,?)').run('BATCH', period, next)
  return rule.prefix + datePart + String(next).padStart(rule.seqDigits, '0')
}

export function writeAudit(db, userId, action, target, detail) {
  db.prepare('INSERT INTO AuditLog(UserId,Action,Target,Detail,TraceId,CreatedAt) VALUES(?,?,?,?,?,?)')
    .run(userId ?? null, action, target ?? null, detail ?? null, traceId(), nowIso())
}

// CSV 解析：支持 BOM、引号转义、\r\n
export function parseCsv(text) {
  const clean = String(text ?? '').replace(/^\uFEFF/, '')
  const rows = []
  let row = [], field = '', inQ = false
  for (let i = 0; i < clean.length; i++) {
    const c = clean[i]
    if (inQ) {
      if (c === '"') {
        if (clean[i + 1] === '"') { field += '"'; i++ }
        else inQ = false
      } else field += c
    } else if (c === '"') inQ = true
    else if (c === ',') { row.push(field); field = '' }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && clean[i + 1] === '\n') i++
      row.push(field); field = ''
      if (row.some(x => x !== '')) rows.push(row)
      row = []
    } else field += c
  }
  row.push(field)
  if (row.some(x => x !== '')) rows.push(row)
  return rows
}

export function toNum(v, fallback = 0) {
  const n = Number(String(v ?? '').trim())
  return Number.isFinite(n) ? n : fallback
}
export function round2(v) { return Math.round(Number(v ?? 0) * 100) / 100 }
export function round4(v) { return Math.round(Number(v ?? 0) * 10000) / 10000 }

export function truthy(v) { return ['1', 'true', 'y', 'yes', '是'].includes(String(v ?? '').trim().toLowerCase()) }

export function pageParams(q, defSize = 15, maxSize = 200) {
  const page = Math.max(1, Number(q.get('page') ?? 1) || 1)
  const size = Math.min(maxSize, Math.max(1, Number(q.get('size') ?? defSize) || defSize))
  return { page, size, offset: (page - 1) * size }
}
