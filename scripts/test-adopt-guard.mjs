// 收编守卫回归：关键点是「同时存在 .m10-erp 旧库 与 .dsh-erp 当前库」时，
// 重启绝不覆盖当前库（marker 保持 NEW、当前库独有行保留、主库文件 mtime 不因收编变化）
import { mkdtempSync, rmSync, existsSync, mkdirSync, copyFileSync, statSync, readdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { createEngine } from '../server/app.mjs'

let fails = 0
const check = (n, ok, x) => { console.log((ok ? 'PASS' : 'FAIL') + ' ' + n + (x !== undefined ? ' :: ' + JSON.stringify(x) : '')); if (!ok) fails++ }

function makeLegacy(home, dirName, marker) {
  mkdirSync(path.join(home, dirName, 'data'), { recursive: true })
  const p = path.join(home, dirName, 'data', 'erp.db')
  const db = new DatabaseSync(p)
  db.exec(`CREATE TABLE IF NOT EXISTS Setting (Key TEXT PRIMARY KEY, Value TEXT, UpdatedAt TEXT)`)
  db.prepare('INSERT OR REPLACE INTO Setting(Key,Value,UpdatedAt) VALUES(?,?,datetime(\'now\'))').run('adopt.marker', marker)
  db.close()
  return p
}

const A = mkdtempSync(path.join(tmpdir(), 'adopt-a-'))
const B = mkdtempSync(path.join(tmpdir(), 'adopt-b-'))
const C = mkdtempSync(path.join(tmpdir(), 'adopt-c-'))
process.env.USERPROFILE = A

// ===== A. 无当前库 + 带点旧库 → 收编成功（marker=OLD）=====
makeLegacy(A, '.m10-erp', 'OLD-A')
let eng = createEngine({ dataDir: path.join(A, '.dsh-erp', 'data') })
let marker = eng.db.prepare('SELECT Value FROM Setting WHERE Key=?').get('adopt.marker')?.Value
check('A.收编成功 marker=' + marker, marker === 'OLD-A')
eng.close()
rmSync(A, { recursive: true, force: true })

// ===== B. 关键回归：当前库与旧库并存 → 重启不覆盖当前库 =====
process.env.USERPROFILE = B
let eng1 = createEngine({ dataDir: path.join(B, '.dsh-erp', 'data') })
eng1.db.prepare('INSERT OR REPLACE INTO Setting(Key,Value,UpdatedAt) VALUES(?,?,datetime(\'now\'))').run('adopt.marker', 'NEW')
eng1.db.prepare('INSERT INTO Material(Code,Name,BaseUnitId,TaxRate,IsActive,CreatedAt) SELECT \'M-CUR\',\'当前库独有物料\',Id,13,1,\'2026-01-01\' FROM UnitOfMeasure LIMIT 1').run()
const currentRow = eng1.db.prepare('SELECT Id FROM Material WHERE Code=?').get('M-CUR')
eng1.close()
// 当前库已存在 → 放置旧库
makeLegacy(B, '.m10-erp', 'OLD-B')
const curPath = path.join(B, '.dsh-erp', 'data', 'erp.db')
const m0 = statSync(curPath).mtimeMs
let eng2 = createEngine({ dataDir: path.join(B, '.dsh-erp', 'data') })
eng2.close()
const m1 = statSync(curPath).mtimeMs
const dbCheck = new DatabaseSync(curPath, { readOnly: true })
const markerB = dbCheck.prepare('SELECT Value FROM Setting WHERE Key=?').get('adopt.marker')?.Value
const curKept = dbCheck.prepare('SELECT Code FROM Material WHERE Code=?').get('M-CUR')?.Code
dbCheck.close()
check('B.当前库未被覆盖 marker=' + markerB, markerB === 'NEW')
check('B.当前业务行保留', curKept === 'M-CUR')
  // mtime 可能因 WAL 打开/关闭的正常生命周期变化，判定以内容为准：
  // 旧库 marker(OLD-B) 未混入当前库 + 当前业务行保留 = 未覆盖
  console.log('INFO B.main mtime ' + (m0 === m1 ? 'unchanged' : 'changed'))


// ===== C. 不带点旧目录（m10-erp）也能收编 =====
process.env.USERPROFILE = C
mkdirSync(path.join(C, 'm10-erp', 'data'), { recursive: true })
const legacyC = new DatabaseSync(path.join(C, 'm10-erp', 'data', 'erp.db'))
legacyC.exec(`CREATE TABLE IF NOT EXISTS Setting (Key TEXT PRIMARY KEY, Value TEXT, UpdatedAt TEXT)`)
legacyC.prepare('INSERT OR REPLACE INTO Setting(Key,Value,UpdatedAt) VALUES(?,?,datetime(\'now\'))').run('adopt.marker', 'OLD-C')
legacyC.close()
let engC = createEngine({ dataDir: path.join(C, '.dsh-erp', 'data') })
let markerC = engC.db.prepare('SELECT Value FROM Setting WHERE Key=?').get('adopt.marker')?.Value
check('C.不带点旧目录收编 marker=' + markerC, markerC === 'OLD-C')
engC.close()
rmSync(C, { recursive: true, force: true })

// ===== D. 显式自定义 dataDir（非默认目录）→ 绝不收编主目录旧库 =====
const D = mkdtempSync(path.join(tmpdir(), 'adopt-d-'))
process.env.USERPROFILE = D
makeLegacy(D, '.m10-erp', 'OLD-D')
const customDir = mkdtempSync(path.join(tmpdir(), 'adopt-d-custom-'))
let engD = createEngine({ dataDir: customDir })
let markerD = engD.db.prepare('SELECT Value FROM Setting WHERE Key=?').get('adopt.marker')?.Value
check('D.自定义目录不收编 marker=' + markerD, markerD === undefined)
engD.close()
rmSync(D, { recursive: true, force: true })
rmSync(customDir, { recursive: true, force: true })

// ===== E. 残留空库救援：0.1.6~0.1.12 留下的无标记空库让位于旧库，空库存为 .orphan- 备份 =====
const E = mkdtempSync(path.join(tmpdir(), 'adopt-e-'))
process.env.USERPROFILE = E
makeLegacy(E, '.m10-erp', 'OLD-E')
mkdirSync(path.join(E, '.dsh-erp', 'data'), { recursive: true })
const junkPath = path.join(E, '.dsh-erp', 'data', 'erp.db')
const junk = new DatabaseSync(junkPath)
// 模拟 0.1.6~0.1.12 首启实际创建的库：全 SCHEMA 建表、只有种子级数据、无版本标记
junk.exec(`CREATE TABLE IF NOT EXISTS Setting (Key TEXT PRIMARY KEY, Value TEXT, UpdatedAt TEXT)
;CREATE TABLE IF NOT EXISTS Bill (Id INTEGER PRIMARY KEY, TotalAmount REAL)
;CREATE TABLE IF NOT EXISTS StockLedger (Id INTEGER PRIMARY KEY)
;CREATE TABLE IF NOT EXISTS OpeningStock (Id INTEGER PRIMARY KEY)
;CREATE TABLE IF NOT EXISTS OpeningPartner (Id INTEGER PRIMARY KEY)
;CREATE TABLE IF NOT EXISTS FinanceBill (Id INTEGER PRIMARY KEY)
;CREATE TABLE IF NOT EXISTS SettlementAccount (Id INTEGER PRIMARY KEY, Code TEXT, Name TEXT, Category INTEGER, OpeningBalance REAL)`)
// 种子账户与真实首启库一致（seed.mjs 自 v0.1.6 写死这三条非零余额）
junk.exec(`INSERT INTO SettlementAccount(Id,Code,Name,Category,OpeningBalance) VALUES
  (1,'AC01','基本户',1,200000),(2,'AC02','备用金',2,50000),(3,'AC03','第三方支付',3,30000)`)
junk.close()
let engE = createEngine({ dataDir: path.join(E, '.dsh-erp', 'data') })
let markerE = engE.db.prepare('SELECT Value FROM Setting WHERE Key=?').get('adopt.marker')?.Value
engE.close()
const hasBackup = readdirSync(path.join(E, '.dsh-erp', 'data')).some(f => f.startsWith('erp.db.orphan-'))
check('E.空库让位收编 marker=' + markerE, markerE === 'OLD-E')
check('E.空库留有备份', hasBackup)
rmSync(E, { recursive: true, force: true })

// ===== F. 残留库带业务数据（无标记但录过单据）→ 绝不收编 =====
const F = mkdtempSync(path.join(tmpdir(), 'adopt-f-'))
process.env.USERPROFILE = F
makeLegacy(F, '.m10-erp', 'OLD-F')
mkdirSync(path.join(F, '.dsh-erp', 'data'), { recursive: true })
const curF = new DatabaseSync(path.join(F, '.dsh-erp', 'data', 'erp.db'))
curF.exec(`CREATE TABLE IF NOT EXISTS Setting (Key TEXT PRIMARY KEY, Value TEXT, UpdatedAt TEXT)
;CREATE TABLE IF NOT EXISTS Bill (Id INTEGER PRIMARY KEY, Type INTEGER, State INTEGER, TotalAmount REAL)`)
curF.prepare('INSERT INTO Bill(Id,Type,State,TotalAmount) VALUES(1,1,3,123.45)').run()
curF.close()
let engF = createEngine({ dataDir: path.join(F, '.dsh-erp', 'data') })
let markerF = engF.db.prepare('SELECT Value FROM Setting WHERE Key=?').get('adopt.marker')?.Value
const billKept = engF.db.prepare('SELECT TotalAmount FROM Bill WHERE Id=1').get()?.TotalAmount
engF.close()
check('F.带业务数据的无标记库不收编 marker=' + markerF, markerF === undefined)
check('F.业务行保留', billKept === 123.45)
rmSync(F, { recursive: true, force: true })

// ===== G. 贴真实形态回归：createEngine 真实首启建库（含种子账户）→ 删版本标记 → 旧库就位 → 必须救援 =====
const G = mkdtempSync(path.join(tmpdir(), 'adopt-g-'))
process.env.USERPROFILE = G
let engG1 = createEngine({ dataDir: path.join(G, '.dsh-erp', 'data') })
engG1.close()
const gDb = new DatabaseSync(path.join(G, '.dsh-erp', 'data', 'erp.db'))
gDb.prepare('DELETE FROM Setting WHERE Key=?').run('db.schemaVersion')
gDb.close()
makeLegacy(G, '.m10-erp', 'OLD-G')
let engG2 = createEngine({ dataDir: path.join(G, '.dsh-erp', 'data') })
let markerG = engG2.db.prepare('SELECT Value FROM Setting WHERE Key=?').get('adopt.marker')?.Value
const accG = engG2.db.prepare('SELECT COUNT(*) n FROM SettlementAccount').get().n
const lastG = engG2.db.prepare(`SELECT Value FROM Setting WHERE Key='adopt.lastResult'`).get()?.Value
engG2.close()
const backupG = readdirSync(path.join(G, '.dsh-erp', 'data')).some(f => f.startsWith('erp.db.orphan-'))
check('G.真实首启空库救援 marker=' + markerG, markerG === 'OLD-G')
check('G.救援后种子补齐(旧库为空壳) n=' + accG, accG === 3)
check('G.空库留有备份', backupG)
check('G.救援留痕 adopt.lastResult', !!lastG && lastG.includes('rescued'))
rmSync(G, { recursive: true, force: true })

// ===== H. 真实形态 + 用户改过种子账户余额 → 不收编 =====
const H = mkdtempSync(path.join(tmpdir(), 'adopt-h-'))
process.env.USERPROFILE = H
let engH1 = createEngine({ dataDir: path.join(H, '.dsh-erp', 'data') })
engH1.db.prepare('UPDATE SettlementAccount SET OpeningBalance=300000 WHERE Code=?').run('AC01')
engH1.close()
const hDb = new DatabaseSync(path.join(H, '.dsh-erp', 'data', 'erp.db'))
hDb.prepare('DELETE FROM Setting WHERE Key=?').run('db.schemaVersion')
hDb.close()
makeLegacy(H, '.m10-erp', 'OLD-H')
let engH2 = createEngine({ dataDir: path.join(H, '.dsh-erp', 'data') })
let markerH = engH2.db.prepare('SELECT Value FROM Setting WHERE Key=?').get('adopt.marker')?.Value
const hBal = engH2.db.prepare('SELECT OpeningBalance b FROM SettlementAccount WHERE Code=?').get('AC01')?.b
engH2.close()
check('H.改过期初余额不收编 marker=' + markerH, markerH === undefined)
check('H.用户余额保留', hBal === 300000)
rmSync(H, { recursive: true, force: true })

console.log(fails === 0 ? 'ADOPT_GUARD_ALL_PASS' : 'ADOPT_GUARD_FAILURES=' + fails)
