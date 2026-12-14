// 数据层：node:sqlite 单文件库（WAL），schema 与表结构见 docs/界面与功能说明书
import { DatabaseSync } from 'node:sqlite'
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'

export function resolveDataDir(config = {}) {
  const explicit = process.env.DSH_ERP_DATA_DIR || config.dataDir
  if (explicit && typeof explicit === 'string' && explicit.trim()) return path.resolve(explicit.trim())
  return path.join(os.homedir(), '.dsh-erp', 'data')
}

const SCHEMA = `
CREATE TABLE IF NOT EXISTS AuditLog (
  Id INTEGER PRIMARY KEY AUTOINCREMENT, UserId INTEGER, Action TEXT NOT NULL,
  Target TEXT, Detail TEXT, TraceId TEXT, CreatedAt TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS Bill (
  Id INTEGER PRIMARY KEY AUTOINCREMENT, BillNo TEXT NOT NULL UNIQUE, Type INTEGER NOT NULL,
  State INTEGER NOT NULL, BillDate TEXT NOT NULL, WarehouseId INTEGER NOT NULL, ToWarehouseId INTEGER,
  PartnerId INTEGER, SourceBillId INTEGER, Remark TEXT, TotalAmount REAL NOT NULL DEFAULT 0,
  RowVersion INTEGER NOT NULL DEFAULT 1, CreatedAt TEXT NOT NULL, ExecutedAt TEXT);
CREATE TABLE IF NOT EXISTS BillLine (
  Id INTEGER PRIMARY KEY AUTOINCREMENT, BillId INTEGER NOT NULL, MaterialId INTEGER NOT NULL,
  Qty REAL NOT NULL, Price REAL NOT NULL DEFAULT 0, Amount REAL NOT NULL DEFAULT 0,
  CostAmount REAL, BookQty REAL, BatchNo TEXT, ReceivedQty REAL NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS Department (
  Id INTEGER PRIMARY KEY AUTOINCREMENT, Code TEXT NOT NULL, Name TEXT NOT NULL,
  ParentId INTEGER, Path TEXT, Level INTEGER, IsActive INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS Dictionary (
  Id INTEGER PRIMARY KEY AUTOINCREMENT, Code TEXT NOT NULL UNIQUE, Name TEXT NOT NULL,
  Sort INTEGER NOT NULL DEFAULT 0, IsActive INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS DictionaryItem (
  Id INTEGER PRIMARY KEY AUTOINCREMENT, DictId INTEGER NOT NULL, Code TEXT NOT NULL,
  Name TEXT NOT NULL, IncludeInCost INTEGER NOT NULL DEFAULT 0, TaxRate REAL, Sort INTEGER NOT NULL DEFAULT 0,
  IsActive INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS FinanceAllocation (
  Id INTEGER PRIMARY KEY AUTOINCREMENT, FinanceBillId INTEGER NOT NULL, SourceBillId INTEGER NOT NULL, Amount REAL NOT NULL);
CREATE TABLE IF NOT EXISTS FinanceBill (
  Id INTEGER PRIMARY KEY AUTOINCREMENT, BillNo TEXT NOT NULL UNIQUE, Type INTEGER NOT NULL,
  State INTEGER NOT NULL, BillDate TEXT NOT NULL, PartnerId INTEGER, AccountId INTEGER NOT NULL,
  ToAccountId INTEGER, CreatedBy TEXT, TotalAmount REAL NOT NULL, DiscountAmount REAL NOT NULL DEFAULT 0,
  ActualAmount REAL NOT NULL, Remark TEXT, CreatedAt TEXT NOT NULL, ExecutedAt TEXT,
  RowVersion INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS ImportTask (
  Id INTEGER PRIMARY KEY AUTOINCREMENT, Kind TEXT NOT NULL, Status TEXT NOT NULL,
  Total INTEGER NOT NULL, Success INTEGER NOT NULL, Failed INTEGER NOT NULL, Errors TEXT,
  UserId INTEGER, CreatedAt TEXT NOT NULL, FinishedAt TEXT);
CREATE TABLE IF NOT EXISTS Material (
  Id INTEGER PRIMARY KEY AUTOINCREMENT, Code TEXT NOT NULL UNIQUE, Name TEXT NOT NULL, Spec TEXT,
  BaseUnitId INTEGER NOT NULL, CategoryId INTEGER, TaxRate REAL NOT NULL DEFAULT 0,
  SafetyStock REAL NOT NULL DEFAULT 0, MaxStock REAL NOT NULL DEFAULT 0,
  IsBatchManaged INTEGER NOT NULL DEFAULT 0, IsActive INTEGER NOT NULL DEFAULT 1,
  CreatedAt TEXT NOT NULL, RowVersion INTEGER NOT NULL DEFAULT 1, IsApproved INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS MaterialCategory (
  Id INTEGER PRIMARY KEY AUTOINCREMENT, Code TEXT NOT NULL UNIQUE, Name TEXT NOT NULL,
  ParentId INTEGER, Path TEXT, Level INTEGER, Sort INTEGER NOT NULL DEFAULT 0, IsActive INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS MaterialUnit (
  Id INTEGER PRIMARY KEY AUTOINCREMENT, MaterialId INTEGER NOT NULL, UnitId INTEGER NOT NULL,
  ConversionRate REAL NOT NULL DEFAULT 1, IsBase INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS NumberSequence (
  Prefix TEXT NOT NULL, Period TEXT NOT NULL, LastNo INTEGER NOT NULL, PRIMARY KEY (Prefix, Period));
CREATE TABLE IF NOT EXISTS OpeningPartner (
  Id INTEGER PRIMARY KEY AUTOINCREMENT, PartnerId INTEGER NOT NULL UNIQUE,
  Receivable REAL NOT NULL DEFAULT 0, Payable REAL NOT NULL DEFAULT 0, Date TEXT);
CREATE TABLE IF NOT EXISTS OpeningState (
  Id INTEGER PRIMARY KEY AUTOINCREMENT, Status INTEGER NOT NULL DEFAULT 0, OpeningDate TEXT,
  ConfirmedAt TEXT, ConfirmedBy TEXT, RowVersion INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS OpeningStock (
  Id INTEGER PRIMARY KEY AUTOINCREMENT, MaterialId INTEGER NOT NULL, WarehouseId INTEGER NOT NULL,
  Qty REAL NOT NULL, Amount REAL NOT NULL DEFAULT 0, BatchNo TEXT, Date TEXT);
CREATE TABLE IF NOT EXISTS Partner (
  Id INTEGER PRIMARY KEY AUTOINCREMENT, Code TEXT NOT NULL UNIQUE, Name TEXT NOT NULL,
  Type INTEGER NOT NULL, TaxNo TEXT, CreditLimit REAL NOT NULL DEFAULT 0, Address TEXT,
  Contact TEXT, Phone TEXT, IsActive INTEGER NOT NULL DEFAULT 1,
  RowVersion INTEGER NOT NULL DEFAULT 1, IsApproved INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS PartnerContact (
  Id INTEGER PRIMARY KEY AUTOINCREMENT, PartnerId INTEGER NOT NULL, Name TEXT, Title TEXT,
  Phone TEXT, Email TEXT, IsDefault INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS Permission (
  Id INTEGER PRIMARY KEY AUTOINCREMENT, Code TEXT NOT NULL UNIQUE, Name TEXT NOT NULL, Kind TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS Role (Id INTEGER PRIMARY KEY AUTOINCREMENT, Code TEXT NOT NULL UNIQUE, Name TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS RolePermission (
  RoleId INTEGER NOT NULL, Code TEXT NOT NULL, Effect INTEGER NOT NULL DEFAULT 1, PRIMARY KEY (RoleId, Code));
CREATE TABLE IF NOT EXISTS Setting (Key TEXT PRIMARY KEY, Value TEXT NOT NULL, UpdatedAt TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS Settlement (
  Id INTEGER PRIMARY KEY AUTOINCREMENT, BillId INTEGER NOT NULL, FinanceBillId INTEGER NOT NULL,
  Amount REAL NOT NULL, SettledAt TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS SettlementAccount (
  Id INTEGER PRIMARY KEY AUTOINCREMENT, Code TEXT NOT NULL UNIQUE, Name TEXT NOT NULL,
  Category INTEGER NOT NULL, OpeningBalance REAL NOT NULL DEFAULT 0,
  IsDefault INTEGER NOT NULL DEFAULT 0, IsActive INTEGER NOT NULL DEFAULT 1,
  RowVersion INTEGER NOT NULL DEFAULT 1, IsApproved INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS Staff (
  Id INTEGER PRIMARY KEY AUTOINCREMENT, Code TEXT NOT NULL UNIQUE, Name TEXT NOT NULL,
  DepartmentId INTEGER, PositionTitle TEXT, Phone TEXT, UserId INTEGER,
  IsActive INTEGER NOT NULL DEFAULT 1, LeftAt TEXT, IsApproved INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS StockBalance (
  WarehouseId INTEGER NOT NULL, MaterialId INTEGER NOT NULL, Qty REAL NOT NULL DEFAULT 0,
  Amount REAL NOT NULL DEFAULT 0, RowVersion INTEGER NOT NULL DEFAULT 1, PRIMARY KEY (WarehouseId, MaterialId));
CREATE TABLE IF NOT EXISTS StockBatch (
  Id INTEGER PRIMARY KEY AUTOINCREMENT, WarehouseId INTEGER NOT NULL, MaterialId INTEGER NOT NULL,
  BatchNo TEXT NOT NULL, Qty REAL NOT NULL DEFAULT 0, Amount REAL NOT NULL DEFAULT 0,
  CreatedAt TEXT NOT NULL, RowVersion INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS StockLedger (
  Id INTEGER PRIMARY KEY AUTOINCREMENT, WarehouseId INTEGER NOT NULL, MaterialId INTEGER NOT NULL,
  BillId INTEGER, BillNo TEXT, BatchNo TEXT, Direction INTEGER NOT NULL, Qty REAL NOT NULL,
  Amount REAL NOT NULL DEFAULT 0, UnitCost REAL NOT NULL DEFAULT 0, OccurredAt TEXT NOT NULL, ReversalOfId INTEGER);
CREATE TABLE IF NOT EXISTS StockPeriod (
  Id INTEGER PRIMARY KEY AUTOINCREMENT, Period TEXT NOT NULL UNIQUE, IsClosed INTEGER NOT NULL DEFAULT 0, ClosedAt TEXT);
CREATE TABLE IF NOT EXISTS UnitOfMeasure (
  Id INTEGER PRIMARY KEY AUTOINCREMENT, Code TEXT NOT NULL UNIQUE, Name TEXT NOT NULL,
  UnitFamily TEXT NOT NULL, IsActive INTEGER NOT NULL DEFAULT 1, IsApproved INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS UserAccount (
  Id INTEGER PRIMARY KEY AUTOINCREMENT, UserName TEXT NOT NULL UNIQUE, PasswordHash TEXT NOT NULL,
  DisplayName TEXT NOT NULL, IsActive INTEGER NOT NULL DEFAULT 1,
  PermVersion INTEGER NOT NULL DEFAULT 1, LastLoginAt TEXT, CreatedAt TEXT);
CREATE TABLE IF NOT EXISTS UserPermission (
  UserId INTEGER NOT NULL, Code TEXT NOT NULL, Effect INTEGER NOT NULL DEFAULT 1,
  GrantReason TEXT, ExpiresAt TEXT, PRIMARY KEY (UserId, Code));
CREATE TABLE IF NOT EXISTS UserRole (
  UserId INTEGER NOT NULL, RoleId INTEGER NOT NULL, PRIMARY KEY (UserId, RoleId));
CREATE TABLE IF NOT EXISTS Warehouse (
  Id INTEGER PRIMARY KEY AUTOINCREMENT, Code TEXT NOT NULL UNIQUE, Name TEXT NOT NULL,
  AllowNegative INTEGER NOT NULL DEFAULT 0, IsLocationEnabled INTEGER NOT NULL DEFAULT 0,
  Remark TEXT, IsActive INTEGER NOT NULL DEFAULT 1, RowVersion INTEGER NOT NULL DEFAULT 1,
  IsApproved INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS WarehouseLocation (
  Id INTEGER PRIMARY KEY AUTOINCREMENT, WarehouseId INTEGER NOT NULL, Code TEXT NOT NULL,
  Name TEXT NOT NULL, IsActive INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS Session (
  Token TEXT PRIMARY KEY, UserId INTEGER NOT NULL, CreatedAt TEXT NOT NULL, ExpiresAt TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS IX_Bill_Type_State ON Bill(Type, State);
CREATE INDEX IF NOT EXISTS IX_BillLine_Bill ON BillLine(BillId);
CREATE INDEX IF NOT EXISTS IX_Ledger_Mat ON StockLedger(MaterialId, WarehouseId, OccurredAt);
CREATE INDEX IF NOT EXISTS IX_Ledger_Bill ON StockLedger(BillId);
CREATE INDEX IF NOT EXISTS IX_Audit_Time ON AuditLog(CreatedAt);
`

/// 结构版本号：SCHEMA 有结构变更时 +1，并把变更语句以补丁形式追加进 SCHEMA_MIGRATIONS。
/// 补丁只对「已存在的老库」执行（新库 SCHEMA 已含最新结构，直接标记到最新版本）。
export const CURRENT_SCHEMA_VERSION = 2
export const SCHEMA_MIGRATIONS = [
  { v: 2, name: 'retire-lock-passcode', statements: ["DELETE FROM Setting WHERE Key='security.passcodeHash'"] }
]
const VERSION_KEY = 'db.schemaVersion'
// 老数据目录候选：带点的 .m10-erp 是真实旧目录；不带点的 m10-erp 兼容更早的误写
const LEGACY_DATA_DIRS = ['.m10-erp', 'm10-erp']

function getSchemaVersion(db) {
  try {
    const row = db.prepare('SELECT Value FROM Setting WHERE Key=?').get(VERSION_KEY)
    return row ? (Number(row.Value) || 0) : 0
  } catch { return 0 }
}

function setSchemaVersion(db, v) {
  db.prepare('INSERT INTO Setting(Key,Value,UpdatedAt) VALUES(?,?,datetime(\'now\')) ON CONFLICT(Key) DO UPDATE SET Value=excluded.Value, UpdatedAt=excluded.UpdatedAt')
    .run(VERSION_KEY, String(v))
}

/// 按版本号顺序执行结构补丁；每个补丁独立事务，失败整体回滚并中止启动。
/// migrations 可注入（测试/演练用）；生产路径使用 SCHEMA_MIGRATIONS。
export function runMigrations(db, from, migrations) {
  const pending = migrations.filter(m => m.v > from).sort((a, b) => a.v - b.v)
  for (const m of pending) {
    db.exec('BEGIN')
    try {
      for (const st of m.statements) db.exec(st)
      setSchemaVersion(db, m.v)
      db.exec('COMMIT')
    } catch (e) {
      db.exec('ROLLBACK')
      throw new Error(`数据库迁移 v${m.v}（${m.name}）失败，已回滚，业务数据不受影响：${String(e?.message ?? e).slice(0, 200)}`)
    }
  }
  return pending.length
}

function migrateDatabase(db) {
  const from = getSchemaVersion(db)
  if (from >= CURRENT_SCHEMA_VERSION) return
  runMigrations(db, from, SCHEMA_MIGRATIONS)
  setSchemaVersion(db, CURRENT_SCHEMA_VERSION)
}

/// 当前库是否带有 0.1.13+ 的结构版本标记（无标记 = 0.1.6~0.1.12 时代创建的库）
function currentHasVersionMarker(dbPath) {
  let db
  try {
    db = new DatabaseSync(dbPath, { readOnly: true })
    return !!db.prepare('SELECT Value FROM Setting WHERE Key=?').get(VERSION_KEY)
  } catch { return false } finally { try { db?.close() } catch { /* 已关闭 */ } }
}

/// 首启种子账户（seed.mjs 自 v0.1.6 起写死）：判定业务数据时必须剔除，否则每个老库都恒判「有数据」
const SEED_ACCOUNT_KEYS = new Set([
  'AC01|基本户|1|200000', 'AC02|备用金|2|50000', 'AC03|第三方支付|3|30000'
])

/// 当前库是否含业务数据（单据 / 库存流水 / 期初 / 账户期初余额）——种子数据不算。
/// 账户期初剔除与首启种子完全一致的三条后，还有非零余额才算业务数据；
/// 用 SELECT * 读，避免对老库/畸形库的列结构做假设；
/// 判定失败（缺表 / 文件异常）按「有业务数据」处理：宁可不收编，也不冒险覆盖
function currentHasBusinessData(dbPath) {
  let db
  try {
    db = new DatabaseSync(dbPath, { readOnly: true })
    const core = db.prepare(`SELECT
      (SELECT COUNT(*) FROM Bill) + (SELECT COUNT(*) FROM StockLedger) +
      (SELECT COUNT(*) FROM OpeningStock) + (SELECT COUNT(*) FROM OpeningPartner) +
      (SELECT COUNT(*) FROM FinanceBill) AS n`).get().n
    if (core > 0) return true
    const acc = db.prepare('SELECT * FROM SettlementAccount').all()
    return acc.some(a => Number(a.OpeningBalance ?? 0) !== 0
      && !SEED_ACCOUNT_KEYS.has(`${a.Code}|${a.Name}|${Number(a.Category ?? 0)}|${Number(a.OpeningBalance ?? 0)}`))
  } catch { return true } finally { try { db?.close() } catch { /* 已关闭 */ } }
}

function findLegacyDb(baseName, dataDir) {
  // 收编只服务于「老用户默认目录升级搬家」；显式自定义 dataDir（测试/多实例）绝不牵连主目录旧库
  const defaultDir = path.join(os.homedir(), '.dsh-erp', 'data')
  if (path.resolve(dataDir) !== path.resolve(defaultDir)) return null
  for (const dirName of LEGACY_DATA_DIRS) {
    const legacy = path.join(os.homedir(), dirName, 'data', baseName)
    if (fs.existsSync(legacy)) return legacy
  }
  return null
}

function copyLegacyInto(legacy, dbPath) {
  for (const suffix of ['', '-wal', '-shm']) {
    const src = legacy + suffix
    if (fs.existsSync(src)) fs.copyFileSync(src, dbPath + suffix)
  }
}

/// 老数据目录收编（返回动作信息供日志/审计；null = 未发生收编）：
/// 1) 目标库不存在 → 旧库整体搬入（含 WAL），业务数据零丢失；
/// 2) 残留空库救援 → 0.1.6~0.1.12 无收编能力，老用户升级后 .dsh-erp 落下只含种子的空库、
///    真实数据仍在旧目录。空库判定 = 无 db.schemaVersion 标记 且 无业务数据；此时把空库改名
///    留作 .orphan-<时间戳> 备份（绝不删除），旧库搬入；
/// 3) 目标库带版本标记或带业务数据 → 绝不触碰。
function adoptLegacyData(dbPath, dataDir) {
  const legacy = findLegacyDb(path.basename(dbPath), dataDir)
  if (!legacy) return null
  if (!fs.existsSync(dbPath)) {
    copyLegacyInto(legacy, dbPath)
    return { action: 'adopted', legacy }
  }
  if (currentHasVersionMarker(dbPath)) return null
  if (currentHasBusinessData(dbPath)) return null
  const stamp = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14)
  const backup = `${path.basename(dbPath)}.orphan-${stamp}`
  for (const suffix of ['', '-wal', '-shm']) {
    const cur = dbPath + suffix
    if (fs.existsSync(cur)) fs.renameSync(cur, `${dbPath}.orphan-${stamp}${suffix}`)
  }
  copyLegacyInto(legacy, dbPath)
  return { action: 'rescued', legacy, backup }
}

export function openDatabase(dataDir) {
  fs.mkdirSync(dataDir, { recursive: true })
  const dbPath = path.join(dataDir, 'erp.db')
  // 先收编老目录数据（.m10-erp → .dsh-erp），再判定是否全新库
  const adopted = adoptLegacyData(dbPath, dataDir)
  const fresh = !fs.existsSync(dbPath)
  const db = new DatabaseSync(dbPath)
  db.exec('PRAGMA journal_mode=WAL;')
  db.exec('PRAGMA foreign_keys=OFF;')
  db.exec(SCHEMA)
  if (fresh) {
    // 首次安装：全新数据库，SCHEMA 已是最新结构，直接标记到当前版本
    setSchemaVersion(db, CURRENT_SCHEMA_VERSION)
  } else {
    // 已安装的老库：只执行增量结构补丁，绝不重建、绝不清理业务数据
    migrateDatabase(db)
  }
  if (adopted) {
    // 收编/救援必须留痕：宿主日志 + Setting.adopt.lastResult，现场可查「到底救没救」
    const message = adopted.action === 'rescued'
      ? `残留空库救援已触发：旧库 ${adopted.legacy} 已搬入，原空库留作备份 ${adopted.backup}`
      : `老数据收编完成：${adopted.legacy} → ${dbPath}`
    console.warn(`[dsh-erp] ${message}`)
    try {
      db.prepare(`INSERT INTO Setting(Key,Value,UpdatedAt) VALUES('adopt.lastResult',?,datetime('now'))
        ON CONFLICT(Key) DO UPDATE SET Value=excluded.Value, UpdatedAt=excluded.UpdatedAt`)
        .run(JSON.stringify({ ...adopted, message, at: new Date().toISOString() }))
    } catch { /* 记录失败不影响启动 */ }
  }
  return { db, dbPath }
}

export function closeDatabase(db) {
  try { db.close() } catch { /* 已关闭 */ }
}
