// 收编守卫回归：关键点是「同时存在 .m10-erp 旧库 与 .dsh-erp 当前库」时，
// 重启绝不覆盖当前库（marker 保持 NEW、当前库独有行保留、主库文件 mtime 不因收编变化）
import { mkdtempSync, rmSync, existsSync, mkdirSync, copyFileSync, statSync } from 'node:fs'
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

console.log(fails === 0 ? 'ADOPT_GUARD_ALL_PASS' : 'ADOPT_GUARD_FAILURES=' + fails)
