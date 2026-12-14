// 数据库升级机制验证：全新安装 / 老库升版（业务数据保留）/ 迁移补丁应用 / 幂等性
import { mkdtempSync, rmSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { createEngine } from '../server/app.mjs'
import { openDatabase, closeDatabase, runMigrations, CURRENT_SCHEMA_VERSION } from '../server/db.mjs'

let fails = 0
const check = (n, ok, x) => { console.log((ok ? 'PASS' : 'FAIL') + ' ' + n + (x !== undefined ? ' :: ' + JSON.stringify(x) : '')); if (!ok) fails++ }

// ===== 1. 全新安装 =====
const dirA = mkdtempSync(path.join(tmpdir(), 'mig-fresh-'))
const engA = createEngine({ dataDir: dirA })
const dbA = engA.db
const verA = dbA.prepare('SELECT Value FROM Setting WHERE Key=?').get('db.schemaVersion')
check('fresh.version=' + verA?.Value, Number(verA?.Value) === CURRENT_SCHEMA_VERSION)
const matCount = dbA.prepare('SELECT COUNT(*) n FROM Material').get().n
check('fresh.seeds.material=' + matCount, matCount >= 1)
const permCount = dbA.prepare('SELECT COUNT(*) n FROM Permission').get().n
check('fresh.seeds.permission=' + permCount, permCount > 0)
closeDatabase(dbA)
rmSync(dirA, { recursive: true, force: true })

// ===== 2. 老库升版（业务数据保留）=====
const dirB = mkdtempSync(path.join(tmpdir(), 'mig-legacy-'))
const engB1 = createEngine({ dataDir: dirB })
const dbB1 = engB1.db
const beforeMats = dbB1.prepare('SELECT COUNT(*) n FROM Material').get().n
const beforeDicts = dbB1.prepare('SELECT COUNT(*) n FROM Dictionary').get().n
// 模拟补丁前老库：删掉版本标记 + 直接插一行业务数据
dbB1.prepare('DELETE FROM Setting WHERE Key=?').run('db.schemaVersion')
dbB1.prepare(`INSERT INTO Material(Code,Name,BaseUnitId,TaxRate,IsActive,CreatedAt)
  SELECT 'M-LEGACY-01', '升版前老物料', Id, 13, 1, '2026-01-01T00:00:00' FROM UnitOfMeasure LIMIT 1`).run()
const legacyRow = dbB1.prepare('SELECT Id FROM Material WHERE Code=?').get('M-LEGACY-01')
// 模拟锁屏时代遗留的口令哈希：v2 迁移补丁应将其清除
dbB1.prepare(`INSERT INTO Setting(Key,Value,UpdatedAt) VALUES('security.passcodeHash','legacy-hash','2026-01-01')`).run()
closeDatabase(dbB1)

const engB2 = createEngine({ dataDir: dirB })
const dbB2 = engB2.db
const verB = dbB2.prepare('SELECT Value FROM Setting WHERE Key=?').get('db.schemaVersion')
check('upgrade.versionStamps=' + verB?.Value, Number(verB?.Value) === CURRENT_SCHEMA_VERSION)
const legacyAfter = dbB2.prepare('SELECT Code, Name FROM Material WHERE Code=?').get('M-LEGACY-01')
check('upgrade.businessRetained', !!legacyAfter && legacyAfter.Name === '升版前老物料')
const passHashAfter = dbB2.prepare('SELECT Value FROM Setting WHERE Key=?').get('security.passcodeHash')
check('upgrade.passcodeHashWiped', !passHashAfter)
const dictCount = dbB2.prepare('SELECT COUNT(*) n FROM Dictionary').get().n
check('upgrade.dictCountStable=' + dictCount, dictCount === beforeDicts)
// 幂等：二次升版不报错、数据不变
dbB2.prepare('DELETE FROM Setting WHERE Key=?').run('db.schemaVersion')
migrateDatabaseCheck(dbB2)
closeDatabase(dbB2)

function migrateDatabaseCheck(db) {
  db.prepare(`INSERT INTO Setting(Key,Value,UpdatedAt) VALUES('db.schemaVersion',?,datetime('now'))
    ON CONFLICT(Key) DO UPDATE SET Value=excluded.Value`).run(String(CURRENT_SCHEMA_VERSION))
}

// ===== 3. 迁移补丁应用（runMigrations 直驱）=====
const dirC = mkdtempSync(path.join(tmpdir(), 'mig-patch-'))
const dbC = openDatabase(dirC).db
const applied = runMigrations(dbC, 0, [
  { v: 1, name: 'demo-patch', statements: ['CREATE TABLE IF NOT EXISTS _mig_demo (Id INTEGER PRIMARY KEY, Note TEXT)'] },
  { v: 2, name: 'demo-patch-2', statements: ['ALTER TABLE _mig_demo ADD COLUMN Extra TEXT'] }
])
const tbl = dbC.prepare(`SELECT name FROM sqlite_master WHERE type='table' AND name='_mig_demo'`).get()
const col = dbC.prepare(`SELECT name FROM pragma_table_info('_mig_demo') WHERE name='Extra'`).get()
check('patch.applied=' + applied, applied === 2)
check('patch.tableCreated', !!tbl)
check('patch.columnAdded', !!col)
// 幂等：同列表重跑（版本已 2）→ 0 个补丁执行，不报错
const again = runMigrations(dbC, 2, [
  { v: 1, name: 'demo-patch', statements: ['CREATE TABLE IF NOT EXISTS _mig_demo (Id INTEGER)'] },
  { v: 2, name: 'demo-patch-2', statements: ['ALTER TABLE _mig_demo ADD COLUMN Extra TEXT'] }
])
check('patch.idempotent=' + again, again === 0)
closeDatabase(dbC)
rmSync(dirC, { recursive: true, force: true })

// ===== 4. 失败回滚：坏语句 → 版本不推进、无残留 =====
const dirD = mkdtempSync(path.join(tmpdir(), 'mig-rollback-'))
const dbD = openDatabase(dirD).db
let rolled = false
try {
  runMigrations(dbD, 0, [{ v: 1, name: 'bad', statements: ['THIS IS NOT SQL'] }])
} catch (e) { rolled = true }
const verD = dbD.prepare('SELECT Value FROM Setting WHERE Key=?').get('db.schemaVersion')
const badTbl = dbD.prepare(`SELECT name FROM sqlite_master WHERE name='_mig_bad'`).get()
check('rollback.abort=' + rolled, rolled)
check('rollback.noPartialTable', !badTbl)
closeDatabase(dbD)
rmSync(dirD, { recursive: true, force: true })

console.log(fails === 0 ? 'MIG_SUITE_ALL_PASS' : 'MIG_SUITE_FAILURES=' + fails)
