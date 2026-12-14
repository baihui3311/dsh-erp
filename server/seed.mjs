// 种子数据：权限码 / 角色 / 用户 / 基础资料 —— 与原 .NET DbSeeder 保持同义
import { hashPass, nowIso, currentPeriodInTz } from './util.mjs'

export const PERMISSIONS = [
  ['menu.basic', '菜单·基础资料', 'menu'], ['menu.bill', '菜单·单据', 'menu'],
  ['menu.stock', '菜单·库存', 'menu'], ['menu.report', '菜单·报表', 'menu'], ['menu.system', '菜单·系统', 'menu'],
  ['f03.view', '工作台', 'page'],
  ['m01.view', '物料查看', 'page'], ['m01.create', '物料新增', 'button'], ['m01.edit', '物料编辑', 'button'],
  ['m01.delete', '物料删除', 'button'], ['m01.import', '物料导入', 'button'], ['m01.export', '物料导出', 'button'],
  ['m03.import', '往来单位导入', 'button'], ['m03.export', '往来单位导出', 'button'],
  ['m05.import', '仓库导入', 'button'], ['m05.export', '仓库导出', 'button'],
  ['m06.import', '账户导入', 'button'], ['m06.export', '账户导出', 'button'],
  ['m07.import', '经手人导入', 'button'], ['m07.export', '经手人导出', 'button'],
  ['m08.import', '计量单位导入', 'button'], ['m08.export', '计量单位导出', 'button'],
  ['m03.view', '往来单位查看', 'page'], ['m03.create', '往来单位新增', 'button'], ['m03.edit', '往来单位编辑', 'button'],
  ['m03.delete', '往来单位删除', 'button'], ['m05.view', '仓库查看', 'page'], ['m05.edit', '仓库维护', 'button'],
  ['m06.view', '账户查看', 'page'], ['m06.edit', '账户维护', 'button'],
  ['m07.view', '员工查看', 'page'], ['m07.create', '员工新增', 'button'], ['m07.edit', '员工编辑', 'button'],
  ['m08.view', '计量单位查看', 'page'], ['m08.edit', '计量单位维护', 'button'],
  ['m09.view', '分类字典查看', 'page'], ['m09.edit', '分类字典维护', 'button'],
  ['m10.edit', '期初建账', 'button'],
  ['b01.view', '单据查看', 'page'], ['b01.create', '建单', 'button'], ['b01.submit', '提交/撤回', 'button'],
  ['b01.approve', '审核/反审核', 'button'], ['b01.execute', '执行', 'button'], ['b01.reverse', '冲回', 'button'],
  ['b01.close', '关闭/重开', 'button'], ['b01.void', '作废', 'button'],
  ['pi01.view', '采购入库查看', 'page'], ['po01.view', '采购订单查看', 'page'], ['sa01.view', '销售出库查看', 'page'],
  ['db01.view', '调拨单查看', 'page'], ['pd01.view', '盘点单查看', 'page'], ['ar.view', '应收查看', 'page'],
  ['ap.view', '应付查看', 'page'], ['fk.view', '付款查看', 'page'], ['sk.view', '收款查看', 'page'],
  ['stock.view', '库存查询', 'page'],
  ['fin.view', '财务单据查看', 'page'], ['fin.create', '财务单据录入', 'button'], ['fin.approve', '财务单据审核', 'button'],
  ['fin.execute', '财务单据执行', 'button'], ['fin.reverse', '财务单据冲回', 'button'],
  ['r02.view', '收发存汇总', 'page'], ['r03.view', '库存预警', 'page'], ['r04.view', '库龄分析', 'page'],
  ['r05.view', '出入库平衡', 'page'], ['r06.view', '采购分析', 'page'], ['r07.view', '销售分析', 'page'],
  ['r08.view', '应收应付账龄', 'page'], ['r09.view', '毛利分析', 'page'], ['r10.view', '周转分析', 'page'],
  ['r11.view', '经营看板', 'page'], ['r12.view', '批次进销存汇总', 'page'], ['r13.view', '批次库存状况', 'page'],
  ['r14.view', '批次收发存月报', 'page'],
  ['g01.view', '部门查看', 'page'], ['g02.edit', '部门维护', 'button'], ['g03.view', '岗位查看', 'page'],
  ['g04.edit', '人员异动', 'button'], ['g05.view', '用户查看', 'page'], ['g05.edit', '用户维护', 'button'],
  ['g06.edit', '用户角色分配', 'button'], ['g10.view', '角色查看', 'page'], ['g10.edit', '角色维护', 'button'],
  ['g11.view', '权限矩阵', 'page'], ['g11.edit', '权限矩阵维护', 'button'], ['g13.view', '审计日志', 'page'],
  ['g14.view', '安全策略', 'page'], ['period.view', '期间查看', 'page'], ['period.edit', '期间结账/反结账', 'button'],
  ['backup.create', '数据备份', 'button'],
  ['field:BillLine.CostAmount', '字段·单据成本', 'field'], ['field:BillLine.Price', '字段·单据单价', 'field']
]

const ROLE_CODES = {
  admin: PERMISSIONS.map(p => p[0]),
  buyer: ['menu.basic', 'menu.bill', 'menu.stock', 'menu.report', 'f03.view',
    'm01.view', 'm03.view', 'm03.create', 'm03.edit', 'm05.view', 'm06.view', 'm08.view', 'm09.view',
    'b01.view', 'b01.create', 'b01.submit', 'b01.void', 'pi01.view', 'po01.view',
    'stock.view', 'r02.view', 'r05.view', 'r06.view', 'field:BillLine.Price'],
  warehouse: ['menu.basic', 'menu.bill', 'menu.stock', 'f03.view',
    'm01.view', 'm05.view', 'm05.edit', 'm08.view',
    'b01.view', 'b01.approve', 'b01.execute', 'b01.reverse', 'b01.close', 'pi01.view', 'sa01.view', 'stock.view'],
  viewer: ['menu.basic', 'menu.bill', 'menu.stock', 'menu.report', 'f03.view',
    'm01.view', 'm03.view', 'm05.view', 'm06.view', 'm08.view', 'm09.view',
    'b01.view', 'pi01.view', 'sa01.view', 'stock.view', 'r02.view', 'r03.view', 'r04.view', 'r05.view']
}
const ROLE_NAMES = { admin: '系统管理员', buyer: '采购员', warehouse: '仓管员', viewer: '只读' }

const DICTS = [
  ['cost', '费用类别', 1, [['C01', '原价', 1, 13, 1], ['C02', '采购费', 1, 6, 2], ['C03', '运杂费', 1, 9, 3], ['C04', '运输损耗', 1, null, 4], ['C05', '保管费', 0, 6, 5]]],
  ['settle', '结算方式', 2, [['S01', '现金', 0, null, 1], ['S02', '银行转账', 0, null, 2], ['S03', '第三方支付', 0, null, 3]]],
  ['invoice', '税票类型', 3, [['T01', '增值税专用发票', 0, 13, 1], ['T02', '增值税普通发票', 0, 13, 2], ['T03', '收据', 0, null, 3]]],
  ['grade', '产品等级', 4, [['G1', 'A 级', 0, null, 1], ['G2', 'B 级', 0, null, 2], ['G3', 'C 级', 0, null, 3]]],
  ['lead', '供货周期', 5, [['L01', '现货', 0, null, 1], ['L02', '一周内', 0, null, 2], ['L03', '一月内', 0, null, 3]]],
  ['billtype', '单据类型', 6, [['PI', '采购入库', 0, null, 1], ['SO', '销售出库', 0, null, 2], ['PO', '采购订单', 0, null, 3], ['TR', '调拨', 0, null, 4], ['CK', '盘点', 0, null, 5]]]
]

export function seedIfEmpty(db, { adminPassword = '', today } = {}) {
  const hasUsers = db.prepare('SELECT COUNT(*) n FROM UserAccount').get().n > 0
  const hasPerms = db.prepare('SELECT COUNT(*) n FROM Permission').get().n > 0
  if (hasUsers && hasPerms) return false

  const insPerm = db.prepare('INSERT OR IGNORE INTO Permission(Code,Name,Kind) VALUES(?,?,?)')
  for (const [code, name, kind] of PERMISSIONS) insPerm.run(code, name, kind)

  const insRole = db.prepare('INSERT OR IGNORE INTO Role(Code,Name) VALUES(?,?)')
  for (const [code, name] of Object.entries(ROLE_NAMES)) insRole.run(code, name)
  const roleId = code => db.prepare('SELECT Id FROM Role WHERE Code=?').get(code).Id
  const insRP = db.prepare('INSERT OR IGNORE INTO RolePermission(RoleId,Code,Effect) VALUES(?,?,?)')
  for (const [role, codes] of Object.entries(ROLE_CODES)) {
    const rid = roleId(role)
    for (const c of codes) insRP.run(rid, c, c.startsWith('field:') ? 2 : 1)
  }

  const hash = hashPass(adminPassword ?? '')
  const insUser = db.prepare('INSERT INTO UserAccount(UserName,PasswordHash,DisplayName,IsActive,PermVersion,CreatedAt) VALUES(?,?,?,1,1,?)')
  const ensureUser = (userName, displayName) => {
    const u = db.prepare('SELECT Id FROM UserAccount WHERE UserName=?').get(userName)
    if (u) return u.Id
    insUser.run(userName, hash, displayName, nowIso())
    return db.prepare('SELECT Id FROM UserAccount WHERE UserName=?').get(userName).Id
  }
  const adminId = ensureUser('admin', '系统管理员')
  ensureUser('viewer', '只读用户')
  const insUR = db.prepare('INSERT OR IGNORE INTO UserRole(UserId,RoleId) VALUES(?,?)')
  insUR.run(adminId, roleId('admin'))
  insUR.run(db.prepare('SELECT Id FROM UserAccount WHERE UserName=?').get('viewer').Id, roleId('viewer'))

  const insUnit = db.prepare(`INSERT INTO UnitOfMeasure(Code,Name,UnitFamily,IsActive,IsApproved) VALUES(?,?,?,1,0)`)
  for (const [code, name, family] of [['PCS', '个', '计数'], ['KG', '千克', '重量'], ['M', '米', '长度'], ['BOX', '箱', '计数']])
    if (!db.prepare('SELECT Id FROM UnitOfMeasure WHERE Code=?').get(code)) insUnit.run(code, name, family)

  const insCat = db.prepare('INSERT INTO MaterialCategory(Code,Name,ParentId,Path,Level,Sort,IsActive) VALUES(?,?,?,?,?,0,1)')
  const ensureCat = (code, name, parentId, level) => {
    const ex = db.prepare('SELECT * FROM MaterialCategory WHERE Code=?').get(code)
    if (ex) return ex
    const parent = parentId ? db.prepare('SELECT * FROM MaterialCategory WHERE Id=?').get(parentId) : null
    insCat.run(code, name, parentId ?? null, '', level)
    const row = db.prepare('SELECT * FROM MaterialCategory WHERE Code=?').get(code)
    const p = parent ? `${parent.Path}${row.Id}/` : `/${row.Id}/`
    db.prepare('UPDATE MaterialCategory SET Path=? WHERE Id=?').run(p, row.Id)
    return { ...row, Path: p }
  }
  const mc01 = ensureCat('MC-01', '原材料', null, 1)
  ensureCat('MC-01-01', '钢材', mc01.Id, 2)
  ensureCat('MC-01-02', '包装材料', mc01.Id, 2)
  ensureCat('MC-02', '成品', null, 1)

  let wh = db.prepare('SELECT * FROM Warehouse WHERE Code=?').get('WH-01')
  if (!wh) {
    db.prepare('INSERT INTO Warehouse(Code,Name,AllowNegative,IsLocationEnabled,Remark,IsActive) VALUES(?,?,0,1,?,1)').run('WH-01', '主仓', '默认启用库位')
    wh = db.prepare('SELECT * FROM Warehouse WHERE Code=?').get('WH-01')
  }
  const insLoc = db.prepare('INSERT INTO WarehouseLocation(WarehouseId,Code,Name,IsActive) VALUES(?,?,?,1)')
  for (const [code, name] of [['A-01-01', 'A区一号架'], ['A-01-02', 'A区二号架']])
    if (!db.prepare('SELECT Id FROM WarehouseLocation WHERE WarehouseId=? AND Code=?').get(wh.Id, code)) insLoc.run(wh.Id, code, name)

  const insPartner = db.prepare('INSERT INTO Partner(Code,Name,Type,CreditLimit,IsActive) VALUES(?,?,?,?,1)')
  if (!db.prepare('SELECT Id FROM Partner WHERE Code=?').get('S-00001')) insPartner.run('S-00001', '示例供应商', 1, 0)
  if (!db.prepare('SELECT Id FROM Partner WHERE Code=?').get('C-00001')) insPartner.run('C-00001', '示例客户', 2, 0)

  const insDept = db.prepare('INSERT INTO Department(Code,Name,ParentId,Path,Level,IsActive) VALUES(?,?,?,?,?,1)')
  const ensureDept = (code, name, parentId, level) => {
    const ex = db.prepare('SELECT * FROM Department WHERE Code=?').get(code)
    if (ex) return ex
    insDept.run(code, name, parentId ?? null, '', level)
    const row = db.prepare('SELECT * FROM Department WHERE Code=?').get(code)
    const parent = parentId ? db.prepare('SELECT * FROM Department WHERE Id=?').get(parentId) : null
    db.prepare('UPDATE Department SET Path=? WHERE Id=?').run(parent ? `${parent.Path}${row.Id}/` : `/${row.Id}/`, row.Id)
    return db.prepare('SELECT * FROM Department WHERE Id=?').get(row.Id)
  }
  const hq = ensureDept('D001', '总部', null, 1)
  const purchase = ensureDept('D001-01', '采购部', hq.Id, 2)
  ensureDept('D001-02', '仓储部', hq.Id, 2)

  const ensureStaff = (code, name, deptId, position) => {
    if (db.prepare('SELECT Id FROM Staff WHERE Code=?').get(code)) return
    db.prepare('INSERT INTO Staff(Code,Name,DepartmentId,PositionTitle,IsActive) VALUES(?,?,?,?,1)').run(code, name, deptId ?? null, position)
  }
  ensureStaff('EMP-0001', '张三', purchase.Id, '采购主管')
  ensureStaff('EMP-0002', '李四', null, '仓管员')

  if (db.prepare('SELECT COUNT(*) n FROM SettlementAccount').get().n === 0) {
    const insAcc = db.prepare('INSERT INTO SettlementAccount(Code,Name,Category,OpeningBalance,IsDefault,IsActive) VALUES(?,?,?,?,?,1)')
    insAcc.run('AC01', '基本户', 1, 200000, 1)
    insAcc.run('AC02', '备用金', 2, 50000, 0)
    insAcc.run('AC03', '第三方支付', 3, 30000, 0)
  }
  if (db.prepare('SELECT COUNT(*) n FROM OpeningState').get().n === 0)
    db.prepare('INSERT INTO OpeningState(Status,OpeningDate) VALUES(0,?)').run(`${today || currentPeriodInTz()}-01`)

  if (!db.prepare('SELECT Id FROM Material WHERE Code=?').get('M-01-00001')) {
    const unit = db.prepare('SELECT Id FROM UnitOfMeasure WHERE Code=?').get('PCS')
    const cat = db.prepare('SELECT Id FROM MaterialCategory WHERE Code=?').get('MC-01-01')
    db.prepare(`INSERT INTO Material(Code,Name,Spec,BaseUnitId,CategoryId,TaxRate,SafetyStock,MaxStock,IsBatchManaged,IsActive,CreatedAt)
      VALUES(?,?,?,?,?,13,0,0,0,1,?)`).run('M-01-00001', '冷轧钢板', '1.0×1000×2000', unit.Id, cat.Id, nowIso())
    const mat = db.prepare('SELECT Id FROM Material WHERE Code=?').get('M-01-00001')
    db.prepare('INSERT INTO MaterialUnit(MaterialId,UnitId,ConversionRate,IsBase) VALUES(?,?,1,1)').run(mat.Id, unit.Id)
    const box = db.prepare('SELECT Id FROM UnitOfMeasure WHERE Code=?').get('BOX')
    db.prepare('INSERT INTO MaterialUnit(MaterialId,UnitId,ConversionRate,IsBase) VALUES(?,?,20,0)').run(mat.Id, box.Id)
  }

  if (db.prepare('SELECT COUNT(*) n FROM Dictionary').get().n === 0) {
    const insDict = db.prepare('INSERT INTO Dictionary(Code,Name,Sort,IsActive) VALUES(?,?,?,1)')
    const insItem = db.prepare('INSERT INTO DictionaryItem(DictId,Code,Name,IncludeInCost,TaxRate,Sort,IsActive) VALUES(?,?,?,?,?,?,1)')
    for (const [code, name, sort, items] of DICTS) {
      insDict.run(code, name, sort)
      const dictId = db.prepare('SELECT Id FROM Dictionary WHERE Code=?').get(code).Id
      for (const [ic, inm, cost, tax, isort] of items) insItem.run(dictId, ic, inm, cost, tax, isort)
    }
  }

  const defSettings = [
    ['app.language', 'zh-CN'], ['security.autoLockMinutes', '15'], ['app.onboarded', 'true']
  ]
  const insSetting = db.prepare('INSERT OR IGNORE INTO Setting(Key,Value,UpdatedAt) VALUES(?,?,?)')
  for (const [k, v] of defSettings) insSetting.run(k, v, nowIso())
  return true
}

/// 增量种子：每次启动都执行（与 seedIfEmpty 的「全新库全量种子」互补）。
/// 用 INSERT OR IGNORE 保证幂等——只补齐新版本新增的权限码 / 字典项 / 规则默认值，
/// 绝不触碰、覆盖或清理任何既有业务数据。
export function upgradeSeeds(db) {
  const insPerm = db.prepare('INSERT OR IGNORE INTO Permission(Code,Name,Kind) VALUES(?,?,?)')
  for (const [code, name, kind] of PERMISSIONS) insPerm.run(code, name, kind)
  const insSetting = db.prepare('INSERT OR IGNORE INTO Setting(Key,Value,UpdatedAt) VALUES(?,?,datetime(\'now\'))')
  insSetting.run('batch.rule', JSON.stringify({ prefix: '', dateFormat: 'YYYYMMDD', seqDigits: 4 }))
  // 未来版本新增的种子项在此追加（保持幂等：OR IGNORE / 按编码查重）
}
