// 基础资料路由：6 档案 + 数据字典 + 物料分类 + 期初建账（CRUD / 审核 / 导入导出）
import {
  fail, nowIso, todayInTz, dec2, dec4, num2, num4, parseCsv, toNum, truthy,
  nextBillNo, writeAudit, round2, round4, readBatchRule, batchSample
} from './util.mjs'
import { xlsxBuild } from './xlsx.mjs'

const CODE_RE = /^[\w.\-]+$/

function codeProblem(code, maxLen, entityZh, entityEn) {
  const c = String(code ?? '').trim()
  if (!c) return { code: null }
  if (c.length > maxLen) throw fail(422, 'VALIDATION_FAILED', `${entityZh}编号不能超过 ${maxLen} 个字符`, `${entityEn} code exceeds ${maxLen} characters`)
  if (!CODE_RE.test(c)) throw fail(422, 'VALIDATION_FAILED', `${entityZh}编号仅支持中英文、数字与 - _ .`, `${entityEn} code supports letters, digits, - _ . only`)
  return { code: c }
}

function uniqueOrThrow(db, table, code, excludeId = null, entityZh = '档案', entityEn = 'record') {
  if (code === null) return
  const row = excludeId
    ? db.prepare(`SELECT Id FROM ${table} WHERE Code=? AND Id<>?`).get(code, excludeId)
    : db.prepare(`SELECT Id FROM ${table} WHERE Code=?`).get(code)
  if (row) throw fail(409, 'DUPLICATE_CODE', `${entityZh}编号已存在`, `${entityEn} code already exists`)
}

function nextCode(db, prefix, tz) {
  const period = todayInTz(tz).slice(0, 7).replace('-', '')
  return nextBillNo(db, prefix, period)
}

function ensureNotApproved(row, entityZh, entityEn) {
  if (!row) throw fail(404, 'NOT_FOUND', '数据不存在', 'Record not found')
  if (row.IsApproved) throw fail(409, 'APPROVED', `${entityZh}已审核，不能修改或删除，请先取消审核`, `${entityEn} is approved; unapprove first`)
}

function checkVersion(payload, row) {
  const rv = payload?.rowVersion
  if (rv !== undefined && rv !== null && Number(rv) !== Number(row?.RowVersion ?? 0)) {
    throw fail(409, 'CONCURRENCY_CONFLICT', '数据已被他人修改，请刷新后重试', 'Record was modified by someone else; refresh and retry')
  }
}

function saveImportTask(db, userId, kind, total, success, errors) {
  const status = errors.length ? 'CompletedWithErrors' : 'Completed'
  const info = db.prepare(`INSERT INTO ImportTask(Kind,Status,Total,Success,Failed,Errors,UserId,CreatedAt,FinishedAt)
    VALUES(?,?,?,?,?,?,?,?,?)`).run(kind, status, total, success, errors.length, JSON.stringify(errors), userId ?? null, nowIso(), nowIso())
  return {
    id: Number(info.lastInsertRowid), kind, status, total, success,
    failed: errors.length,
    errors: errors.slice(0, 20).map(e => ({ line: e.line, message: e.message }))
  }
}

function xlsxResponse(filename, sheets) {
  return { status: 200, raw: xlsxBuild(sheets), contentType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', filename }
}

export function registerMasterRoutes(on, db, engine) {
  const tzOf = () => engine.tzIana()

  const materialStockQty = id => db.prepare('SELECT IFNULL(SUM(Qty),0) n FROM StockBalance WHERE MaterialId=?').get(id).n
  const materialUsed = id => db.prepare('SELECT COUNT(*) n FROM BillLine WHERE MaterialId=?').get(id).n > 0
    || db.prepare('SELECT COUNT(*) n FROM OpeningStock WHERE MaterialId=?').get(id).n > 0

  const materialList = () => db.prepare(`
    SELECT m.*, c.Name AS CategoryName, u.Name AS UnitName FROM Material m
    LEFT JOIN MaterialCategory c ON c.Id = m.CategoryId
    LEFT JOIN UnitOfMeasure u ON u.Id = m.BaseUnitId ORDER BY m.Code`).all()
  const matDto = m => ({
    id: m.Id, code: m.Code, name: m.Name, spec: m.Spec,
    baseUnitId: m.BaseUnitId, categoryId: m.CategoryId, categoryName: m.CategoryName ?? null, unit: m.UnitName ?? null,
    taxRate: m.TaxRate, safetyStock: m.SafetyStock, maxStock: m.MaxStock,
    isBatchManaged: !!m.IsBatchManaged, isActive: !!m.IsActive, isApproved: !!m.IsApproved, rowVersion: m.RowVersion,
    createdAt: m.CreatedAt
  })

  // ---------------- 物料 ----------------
  on('GET', '/materials', 'm01.view', ({ q }) => {
    const keyword = (q.get('keyword') ?? '').trim()
    const size = Math.min(200, Math.max(1, Number(q.get('size') ?? 15) || 15))
    const page = Math.max(1, Number(q.get('page') ?? 1) || 1)
    const active = q.get('active')
    let rows = materialList()
    if (keyword) rows = rows.filter(r => (r.Code + r.Name + (r.Spec ?? '')).includes(keyword))
    if (active === 'true') rows = rows.filter(r => r.IsActive)
    if (active === 'false') rows = rows.filter(r => !r.IsActive)
    const total = rows.length
    return { status: 200, json: { total, items: rows.slice((page - 1) * size, page * size).map(matDto) } }
  })

  on('GET', '/materials/:id(\\d+)', 'm01.view', ({ params }) => {
    const m = db.prepare(`SELECT m.*, c.Name AS CategoryName, u.Name AS UnitName FROM Material m
      LEFT JOIN MaterialCategory c ON c.Id=m.CategoryId LEFT JOIN UnitOfMeasure u ON u.Id=m.BaseUnitId
      WHERE m.Id=?`).get(Number(params.id))
    if (!m) throw fail(404, 'NOT_FOUND', '物料不存在', 'Material not found')
    const units = db.prepare(`SELECT mu.Id, mu.UnitId, mu.ConversionRate, mu.IsBase, u.Name AS unitName, u.Code AS unitCode
      FROM MaterialUnit mu JOIN UnitOfMeasure u ON u.Id=mu.UnitId WHERE mu.MaterialId=?`).all(m.Id)
    const seeCost = engine.canSeeCost()
    return {
      status: 200,
      json: {
        material: matDto(m),
        units: units.map(u => ({ id: u.Id, unitId: u.UnitId, unitName: u.unitName, unitCode: u.unitCode, conversionRate: u.ConversionRate, isBase: !!u.IsBase })),
        stockQty: materialStockQty(m.Id),
        stockAmount: seeCost ? dec2(db.prepare('SELECT IFNULL(SUM(Amount),0) n FROM StockBalance WHERE MaterialId=?').get(m.Id).n) : null
      }
    }
  })

  on('POST', '/materials', 'm01.create', ({ body, user }) => {
    const name = String(body?.name ?? '').trim()
    if (!name) throw fail(422, 'VALIDATION_FAILED', '物料名称不能为空', 'Material name is required')
    const { code } = codeProblem(body?.code, 32, '物料', 'Material')
    uniqueOrThrow(db, 'Material', code, null, '物料', 'Material')
    const unit = db.prepare('SELECT * FROM UnitOfMeasure WHERE Id=? AND IsActive=1').get(Number(body?.baseUnitId) || 0)
    if (!unit) throw fail(422, 'VALIDATION_FAILED', '基本单位不存在', 'Base unit not found')
    let categoryId = null
    if (body?.categoryId !== null && body?.categoryId !== undefined && Number(body.categoryId) !== 0) {
      if (!db.prepare('SELECT Id FROM MaterialCategory WHERE Id=?').get(Number(body.categoryId)))
        throw fail(422, 'VALIDATION_FAILED', '物料分类不存在', 'Material category not found')
      categoryId = Number(body.categoryId)
    }
    const taxRate = Number(body?.taxRate ?? 0)
    if (!(taxRate >= 0 && taxRate <= 100)) throw fail(422, 'VALIDATION_FAILED', '税率必须在 0 到 100 之间', 'Tax rate must be between 0 and 100')
    const safetyStock = Number(body?.safetyStock ?? 0)
    if (safetyStock < 0) throw fail(422, 'VALIDATION_FAILED', '安全库存不能为负数', 'Safety stock cannot be negative')
    const maxStock = Number(body?.maxStock ?? 0)
    if (maxStock < 0) throw fail(422, 'VALIDATION_FAILED', '最高库存不能为负数', 'Max stock cannot be negative')
    if (maxStock > 0 && maxStock < safetyStock) throw fail(422, 'VALIDATION_FAILED', '最高库存不能低于安全库存', 'Max stock cannot be lower than safety stock')
    const finalCode = code ?? nextCode(db, 'M', tzOf())
    db.prepare(`INSERT INTO Material(Code,Name,Spec,BaseUnitId,CategoryId,TaxRate,SafetyStock,MaxStock,IsBatchManaged,IsActive,CreatedAt)
      VALUES(?,?,?,?,?,?,?,?,?,1,?)`).run(finalCode, name, body?.spec || null, unit.Id, categoryId,
      taxRate, safetyStock, maxStock, body?.isBatchManaged ? 1 : 0, nowIso())
    const mat = db.prepare('SELECT * FROM Material WHERE Code=?').get(finalCode)
    db.prepare('INSERT INTO MaterialUnit(MaterialId,UnitId,ConversionRate,IsBase) VALUES(?,?,1,1)').run(mat.Id, unit.Id)
    return { status: 201, json: matDto(mat) }
  })

  on('PUT', '/materials/:id(\\d+)', 'm01.edit', ({ params, body, user }) => {
    const row = db.prepare('SELECT * FROM Material WHERE Id=?').get(Number(params.id))
    if (!row) throw fail(404, 'NOT_FOUND', '物料不存在', 'Material not found')
    ensureNotApproved(row, '物料', 'Material')
    checkVersion(body, row)
    const name = String(body?.name ?? '').trim()
    if (!name) throw fail(422, 'VALIDATION_FAILED', '物料名称不能为空', 'Material name is required')
    const { code } = codeProblem(body?.code, 32, '物料', 'Material')
    uniqueOrThrow(db, 'Material', code ?? row.Code, row.Id, '物料', 'Material')
    const unit = db.prepare('SELECT * FROM UnitOfMeasure WHERE Id=? AND IsActive=1').get(Number(body?.baseUnitId) || row.BaseUnitId)
    if (!unit) throw fail(422, 'VALIDATION_FAILED', '基本单位不存在', 'Base unit not found')
    if (unit.Id !== row.BaseUnitId && materialStockQty(row.Id) > 0) {
      throw fail(409, 'ENTITY_IN_USE', '已有库存，基本单位不可修改', 'Base unit cannot change while stock exists')
    }
    let categoryId = null
    if (body?.categoryId !== null && body?.categoryId !== undefined && Number(body.categoryId) !== 0) {
      if (!db.prepare('SELECT Id FROM MaterialCategory WHERE Id=?').get(Number(body.categoryId)))
        throw fail(422, 'VALIDATION_FAILED', '物料分类不存在', 'Material category not found')
      categoryId = Number(body.categoryId)
    }
    const taxRate = Number(body?.taxRate ?? row.TaxRate)
    if (!(taxRate >= 0 && taxRate <= 100)) throw fail(422, 'VALIDATION_FAILED', '税率必须在 0 到 100 之间', 'Tax rate must be between 0 and 100')
    const safetyStock = Number(body?.safetyStock ?? row.SafetyStock)
    if (safetyStock < 0) throw fail(422, 'VALIDATION_FAILED', '安全库存不能为负数', 'Safety stock cannot be negative')
    const maxStock = Number(body?.maxStock ?? row.MaxStock)
    if (maxStock < 0) throw fail(422, 'VALIDATION_FAILED', '最高库存不能为负数', 'Max stock cannot be negative')
    if (maxStock > 0 && maxStock < safetyStock) throw fail(422, 'VALIDATION_FAILED', '最高库存不能低于安全库存', 'Max stock cannot be lower than safety stock')
    const nextActive = body?.isActive === undefined ? row.IsActive : (body.isActive ? 1 : 0)
    if (row.IsActive && !nextActive && (materialStockQty(row.Id) > 0 || materialUsed(row.Id))) {
      throw fail(409, 'ENTITY_IN_USE', '物料已有库存或单据引用，不能停用', 'Material in use; cannot deactivate')
    }
    db.prepare(`UPDATE Material SET Code=?, Name=?, Spec=?, BaseUnitId=?, CategoryId=?, TaxRate=?, SafetyStock=?, MaxStock=?,
      IsBatchManaged=?, IsActive=?, RowVersion=RowVersion+1 WHERE Id=?`).run(
      code ?? row.Code, name, body?.spec || null, unit.Id, categoryId, taxRate, safetyStock, maxStock,
      (body?.isBatchManaged ?? !!row.IsBatchManaged) ? 1 : 0, nextActive, row.Id)
    return { status: 200, json: matDto(db.prepare('SELECT * FROM Material WHERE Id=?').get(row.Id)) }
  })

  on('DELETE', '/materials/:id(\\d+)', 'm01.delete', ({ params, user }) => {
    const row = db.prepare('SELECT * FROM Material WHERE Id=?').get(Number(params.id))
    ensureNotApproved(row, '物料', 'Material')
    if (materialStockQty(row.Id) > 0 || materialUsed(row.Id)) {
      throw fail(409, 'ENTITY_IN_USE', '物料已有库存或单据引用，不能停用', 'Material in use; cannot delete')
    }
    db.prepare('UPDATE Material SET IsActive=0, RowVersion=RowVersion+1 WHERE Id=?').run(row.Id)
    writeAudit(db, user.Id, 'material.delete', `物料:${row.Code}`, row.Name)
    return { status: 204, json: null }
  })

  for (const action of ['approve', 'unapprove']) {
    on('POST', `/materials/:id/${action}`, 'm01.edit', ({ params, user }) => {
      const row = db.prepare('SELECT * FROM Material WHERE Id=?').get(Number(params.id))
      if (!row) throw fail(404, 'NOT_FOUND', '物料不存在', 'Material not found')
      db.prepare('UPDATE Material SET IsApproved=?, RowVersion=RowVersion+1 WHERE Id=?').run(action === 'approve' ? 1 : 0, row.Id)
      writeAudit(db, user.Id, `material.${action}`, `物料:${row.Code}`, row.Name)
      return { status: 204, json: null }
    })
  }

  on('GET', '/materials/export', 'm01.export', () => {
    const rows = materialList()
    const sheet = [['编码', '名称', '规格', '分类', '单位', '税率', '安全库存', '最高库存', '是否批次', '状态']]
    for (const m of rows) sheet.push([m.Code, m.Name, m.Spec ?? '', m.CategoryName ?? '', m.UnitName ?? '', m.TaxRate, m.SafetyStock, m.MaxStock, m.IsBatchManaged ? '是' : '否', m.IsActive ? '启用' : '停用'])
    return xlsxResponse('物料.xlsx', [{ name: '物料', rows: sheet }])
  })

  on('POST', '/materials/import', 'm01.import', ({ files, user }) => {
    const file = (files ?? []).find(f => f.name === 'file')
    if (!file || file.data.length === 0) throw fail(422, 'VALIDATION_FAILED', '请选择 CSV 文件', 'Please select a CSV file')
    if (file.data.length > 2 * 1024 * 1024) throw fail(422, 'VALIDATION_FAILED', '文件不能超过 2MB', 'File must be under 2MB')
    const rows = parseCsv(file.data.toString('utf8'))
    if (rows.length === 0) throw fail(422, 'VALIDATION_FAILED', '文件为空', 'File is empty')
    const head = rows[0].map(h => h.trim())
    const idx = n => head.indexOf(n)
    if (idx('名称') < 0) throw fail(422, 'VALIDATION_FAILED', '缺少表头列：名称', 'Missing header column: 名称')
    const uoms = db.prepare('SELECT * FROM UnitOfMeasure ORDER BY Id').all()
    const cats = db.prepare('SELECT * FROM MaterialCategory').all()
    const errors = []
    let success = 0
    rows.slice(1).forEach((r, i) => {
      const line = i + 2
      const get = n => (idx(n) >= 0 ? String(r[idx(n)] ?? '').trim() : '')
      const name = get('名称')
      if (!name) { errors.push({ line, message: '名称为空' }); return }
      let unitId = null
      const ucode = get('基本单位')
      if (ucode) {
        const u = uoms.find(x => x.Code.toUpperCase() === ucode.toUpperCase())
        if (!u) { errors.push({ line, message: `单位不存在：${ucode}` }); return }
        unitId = u.Id
      } else unitId = (uoms.find(x => x.Code === 'PCS') ?? uoms[0])?.Id
      let categoryId = null
      const ccode = get('分类')
      if (ccode) {
        const c = cats.find(x => x.Code === ccode || x.Name === ccode)
        if (!c) { errors.push({ line, message: `分类不存在：${ccode}` }); return }
        categoryId = c.Id
      }
      const code = get('编码')
      const existing = code ? db.prepare('SELECT * FROM Material WHERE Code=?').get(code) : null
      const values = {
        name, spec: get('规格') || null, baseUnitId: unitId, categoryId,
        taxRate: num4(toNum(get('税率'), 13)), safetyStock: num4(toNum(get('安全库存'), 0)),
        isBatchManaged: truthy(get('批次管理')) ? 1 : 0
      }
      if (existing) {
        db.prepare(`UPDATE Material SET Name=?, Spec=?, BaseUnitId=?, CategoryId=?, TaxRate=?, SafetyStock=?, IsBatchManaged=?, IsActive=1
          WHERE Id=?`).run(values.name, values.spec, values.baseUnitId, values.categoryId, values.taxRate, values.safetyStock, values.isBatchManaged, existing.Id)
      } else {
        const finalCode = code || nextCode(db, 'M', tzOf())
        if (db.prepare('SELECT Id FROM Material WHERE Code=?').get(finalCode)) { errors.push({ line, message: `编号已存在：${finalCode}` }); return }
        db.prepare(`INSERT INTO Material(Code,Name,Spec,BaseUnitId,CategoryId,TaxRate,SafetyStock,MaxStock,IsBatchManaged,IsActive,CreatedAt)
          VALUES(?,?,?,?,?,?,?,0,?,1,?)`).run(finalCode, values.name, values.spec, values.baseUnitId, values.categoryId, values.taxRate, values.safetyStock, values.isBatchManaged, nowIso())
        const mat = db.prepare('SELECT * FROM Material WHERE Code=?').get(finalCode)
        db.prepare('INSERT INTO MaterialUnit(MaterialId,UnitId,ConversionRate,IsBase) VALUES(?,?,1,1)').run(mat.Id, values.baseUnitId)
      }
      success++
    })
    return { status: 200, json: saveImportTask(db, user.Id, 'material', rows.length - 1, success, errors) }
  })

  // ---------------- 往来单位 ----------------
  const partnerReceivable = id => {
    const opening = db.prepare('SELECT IFNULL(Receivable,0) n FROM OpeningPartner WHERE PartnerId=?').get(id)?.n ?? 0
    const sales = db.prepare(`SELECT IFNULL(SUM(TotalAmount),0) n FROM Bill WHERE PartnerId=? AND Type=2 AND State IN (3,4)`).get(id).n
    const returns = db.prepare(`SELECT IFNULL(SUM(TotalAmount),0) n FROM Bill WHERE PartnerId=? AND Type=6 AND State IN (3,4)`).get(id).n
    const settled = db.prepare(`SELECT IFNULL(SUM(s.Amount),0) n FROM Settlement s JOIN Bill b ON b.Id=s.BillId
      WHERE b.PartnerId=? AND b.Type=2`).get(id).n
    const retSettled = db.prepare(`SELECT IFNULL(SUM(s.Amount),0) n FROM Settlement s JOIN Bill b ON b.Id=s.BillId
      WHERE b.PartnerId=? AND b.Type=6`).get(id).n
    return num2(opening + sales - returns - settled - retSettled)
  }
  const partnerPayable = id => {
    const opening = db.prepare('SELECT IFNULL(Payable,0) n FROM OpeningPartner WHERE PartnerId=?').get(id)?.n ?? 0
    const purchases = db.prepare(`SELECT IFNULL(SUM(TotalAmount),0) n FROM Bill WHERE PartnerId=? AND Type=1 AND State IN (3,4)`).get(id).n
    const returns = db.prepare(`SELECT IFNULL(SUM(TotalAmount),0) n FROM Bill WHERE PartnerId=? AND Type=5 AND State IN (3,4)`).get(id).n
    const settled = db.prepare(`SELECT IFNULL(SUM(s.Amount),0) n FROM Settlement s JOIN Bill b ON b.Id=s.BillId
      WHERE b.PartnerId=? AND b.Type=1`).get(id).n
    const retSettled = db.prepare(`SELECT IFNULL(SUM(s.Amount),0) n FROM Settlement s JOIN Bill b ON b.Id=s.BillId
      WHERE b.PartnerId=? AND b.Type=5`).get(id).n
    return num2(opening + purchases - returns - settled - retSettled)
  }
  const partnerDto = p => ({
    id: p.Id, code: p.Code, name: p.Name, type: p.Type, taxNo: p.TaxNo ?? null, creditLimit: p.CreditLimit,
    address: p.Address ?? null, contact: p.Contact ?? null, phone: p.Phone ?? null,
    isActive: !!p.IsActive, isApproved: !!p.IsApproved, rowVersion: p.RowVersion
  })

  on('GET', '/partners', 'm03.view', ({ q }) => {
    const keyword = (q.get('keyword') ?? '').trim()
    const type = Number(q.get('type') ?? 0)
    const active = q.get('active')
    const size = Math.min(200, Math.max(1, Number(q.get('size') ?? 15) || 15))
    const page = Math.max(1, Number(q.get('page') ?? 1) || 1)
    let rows = db.prepare('SELECT * FROM Partner ORDER BY Code').all()
    if (keyword) rows = rows.filter(r => r.Code.includes(keyword) || r.Name.includes(keyword))
    if (type) rows = rows.filter(r => r.Type === type)
    if (active === 'true') rows = rows.filter(r => r.IsActive)
    if (active === 'false') rows = rows.filter(r => !r.IsActive)
    const total = rows.length
    return { status: 200, json: { total, items: rows.slice((page - 1) * size, page * size).map(partnerDto) } }
  })

  on('GET', '/partners/:id(\\d+)', 'm03.view', ({ params }) => {
    const p = db.prepare('SELECT * FROM Partner WHERE Id=?').get(Number(params.id))
    if (!p) throw fail(404, 'NOT_FOUND', '往来单位不存在', 'Partner not found')
    const contacts = db.prepare('SELECT * FROM PartnerContact WHERE PartnerId=?').all(p.Id)
    const bills = db.prepare(`SELECT Id, BillNo, Type, State, BillDate, TotalAmount FROM Bill WHERE PartnerId=? ORDER BY Id DESC LIMIT 10`).all(p.Id)
    return { status: 200, json: { partner: partnerDto(p), contacts, bills } }
  })

  on('POST', '/partners', 'm03.create', ({ body, user }) => {
    const name = String(body?.name ?? '').trim()
    if (!name) throw fail(422, 'VALIDATION_FAILED', '往来单位名称不能为空', 'Partner name is required')
    const { code } = codeProblem(body?.code, 32, '往来单位', 'Partner')
    uniqueOrThrow(db, 'Partner', code, null, '往来单位', 'Partner')
    const type = Number(body?.type ?? 1)
    if (![1, 2, 3].includes(type)) throw fail(422, 'VALIDATION_FAILED', '往来单位类型无效', 'Invalid partner type')
    const creditLimit = Number(body?.creditLimit ?? 0)
    if (creditLimit < 0) throw fail(422, 'VALIDATION_FAILED', '信用额度不能为负数', 'Credit limit cannot be negative')
    const finalCode = code ?? nextCode(db, 'P', tzOf())
    db.prepare(`INSERT INTO Partner(Code,Name,Type,TaxNo,CreditLimit,Address,Contact,Phone,IsActive)
      VALUES(?,?,?,?,?,?,?,?,1)`).run(finalCode, name, type, body?.taxNo || null, creditLimit,
      body?.address || null, body?.contact || null, body?.phone || null)
    return { status: 201, json: partnerDto(db.prepare('SELECT * FROM Partner WHERE Code=?').get(finalCode)) }
  })

  on('PUT', '/partners/:id(\\d+)', 'm03.edit', ({ params, body, user }) => {
    const row = db.prepare('SELECT * FROM Partner WHERE Id=?').get(Number(params.id))
    if (!row) throw fail(404, 'NOT_FOUND', '往来单位不存在', 'Partner not found')
    ensureNotApproved(row, '往来单位', 'Partner')
    checkVersion(body, row)
    const name = String(body?.name ?? '').trim()
    if (!name) throw fail(422, 'VALIDATION_FAILED', '往来单位名称不能为空', 'Partner name is required')
    const { code } = codeProblem(body?.code, 32, '往来单位', 'Partner')
    uniqueOrThrow(db, 'Partner', code ?? row.Code, row.Id, '往来单位', 'Partner')
    const type = Number(body?.type ?? row.Type)
    if (![1, 2, 3].includes(type)) throw fail(422, 'VALIDATION_FAILED', '往来单位类型无效', 'Invalid partner type')
    const creditLimit = Number(body?.creditLimit ?? row.CreditLimit)
    if (creditLimit < 0) throw fail(422, 'VALIDATION_FAILED', '信用额度不能为负数', 'Credit limit cannot be negative')
    const nextActive = body?.isActive === undefined ? row.IsActive : (body.isActive ? 1 : 0)
    db.prepare(`UPDATE Partner SET Code=?, Name=?, Type=?, TaxNo=?, CreditLimit=?, Address=?, Contact=?, Phone=?, IsActive=?, RowVersion=RowVersion+1
      WHERE Id=?`).run(code ?? row.Code, name, type, body?.taxNo || null, creditLimit, body?.address || null,
      body?.contact || null, body?.phone || null, nextActive, row.Id)
    return { status: 200, json: partnerDto(db.prepare('SELECT * FROM Partner WHERE Id=?').get(row.Id)) }
  })

  for (const action of ['approve', 'unapprove']) {
    on('POST', `/partners/:id/${action}`, 'm03.edit', ({ params, user }) => {
      const row = db.prepare('SELECT * FROM Partner WHERE Id=?').get(Number(params.id))
      if (!row) throw fail(404, 'NOT_FOUND', '往来单位不存在', 'Partner not found')
      db.prepare('UPDATE Partner SET IsApproved=?, RowVersion=RowVersion+1 WHERE Id=?').run(action === 'approve' ? 1 : 0, row.Id)
      writeAudit(db, user.Id, `partner.${action}`, `往来单位:${row.Code}`, row.Name)
      return { status: 204, json: null }
    })
  }

  on('DELETE', '/partners/:id(\\d+)', 'm03.delete', ({ params, user }) => {
    const row = db.prepare('SELECT * FROM Partner WHERE Id=?').get(Number(params.id))
    if (!row) throw fail(404, 'NOT_FOUND', '往来单位不存在', 'Partner not found')
    if (row.IsApproved) throw fail(409, 'APPROVED', '往来单位已审核，不能修改或删除，请先取消审核', 'Partner is approved')
    db.prepare('UPDATE Partner SET IsActive=0, RowVersion=RowVersion+1 WHERE Id=?').run(row.Id)
    writeAudit(db, user.Id, 'partner.delete', `往来单位:${row.Code}`, row.Name)
    return { status: 204, json: null }
  })

  on('GET', '/partners/export', 'm03.export', () => {
    const rows = db.prepare('SELECT * FROM Partner ORDER BY Code').all()
    const sheet = [['编码', '名称', '类型', '税号', '信用额度', '地址', '联系人', '电话', '应收', '应付', '状态']]
    for (const p of rows) sheet.push([p.Code, p.Name, p.Type === 1 ? '供应商' : p.Type === 2 ? '客户' : '供应商·客户',
      p.TaxNo ?? '', p.CreditLimit, p.Address ?? '', p.Contact ?? '', p.Phone ?? '', partnerReceivable(p.Id), partnerPayable(p.Id), p.IsActive ? '启用' : '停用'])
    return xlsxResponse('往来单位.xlsx', [{ name: '往来单位', rows: sheet }])
  })

  on('POST', '/partners/import', 'm03.import', ({ files, user }) => {
    const file = (files ?? []).find(f => f.name === 'file')
    if (!file || file.data.length === 0) throw fail(422, 'VALIDATION_FAILED', '请选择 CSV 文件', 'Please select a CSV file')
    if (file.data.length > 4 * 1024 * 1024) throw fail(422, 'VALIDATION_FAILED', '文件不能超过 4MB', 'File must be under 4MB')
    const rows = parseCsv(file.data.toString('utf8'))
    if (rows.length === 0) throw fail(422, 'VALIDATION_FAILED', '文件为空', 'File is empty')
    const head = rows[0].map(h => h.trim())
    const idx = n => head.indexOf(n)
    if (idx('名称') < 0) throw fail(422, 'VALIDATION_FAILED', '缺少表头列：名称', 'Missing header column: 名称')
    const errors = []
    let success = 0
    rows.slice(1).forEach((r, i) => {
      const line = i + 2
      const get = n => (idx(n) >= 0 ? String(r[idx(n)] ?? '').trim() : '')
      const name = get('名称')
      if (!name) { errors.push({ line, message: '名称为空' }); return }
      const code = get('编码')
      if (!code) { errors.push({ line, message: '编码为空' }); return }
      const t = get('类型')
      const type = (t.includes('客户') && t.includes('供应商')) || t === '两者' || t === '两者皆是' ? 3 : t.includes('客户') ? 2 : 1
      const credit = toNum(get('信用额度'), 0)
      if (credit < 0) { errors.push({ line, message: '信用额度不能为负' }); return }
      const ex = db.prepare('SELECT * FROM Partner WHERE Code=?').get(code)
      if (ex) {
        db.prepare(`UPDATE Partner SET Name=?, Type=?, TaxNo=?, CreditLimit=?, Address=?, Contact=?, Phone=?, IsActive=1 WHERE Id=?`)
          .run(name, type, get('税号') || null, credit, get('地址') || null, get('联系人') || null, get('电话') || null, ex.Id)
      } else {
        db.prepare(`INSERT INTO Partner(Code,Name,Type,TaxNo,CreditLimit,Address,Contact,Phone,IsActive) VALUES(?,?,?,?,?,?,?,?,1)`)
          .run(code, name, type, get('税号') || null, credit, get('地址') || null, get('联系人') || null, get('电话') || null)
      }
      success++
    })
    return { status: 200, json: saveImportTask(db, user.Id, 'partner', rows.length - 1, success, errors) }
  })

  // ---------------- 仓库 ----------------
  const whDto = w => ({
    id: w.Id, code: w.Code, name: w.Name, allowNegative: !!w.AllowNegative, isLocationEnabled: !!w.IsLocationEnabled,
    remark: w.Remark ?? null, isActive: !!w.IsActive, isApproved: !!w.IsApproved, rowVersion: w.RowVersion
  })

  on('GET', '/warehouses', 'm05.view', ({ q }) => {
    const keyword = (q.get('keyword') ?? '').trim()
    const active = q.get('active')
    let rows = db.prepare('SELECT * FROM Warehouse ORDER BY Code').all()
    if (keyword) rows = rows.filter(r => r.Code.includes(keyword) || r.Name.includes(keyword))
    if (active === 'true') rows = rows.filter(r => r.IsActive)
    if (active === 'false') rows = rows.filter(r => !r.IsActive)
    return { status: 200, json: { items: rows.map(whDto) } }
  })

  on('POST', '/warehouses', 'm05.edit', ({ body, user }) => {
    const name = String(body?.name ?? '').trim()
    if (!name) throw fail(422, 'VALIDATION_FAILED', '仓库名称不能为空', 'Warehouse name is required')
    const { code } = codeProblem(body?.code, 16, '仓库', 'Warehouse')
    uniqueOrThrow(db, 'Warehouse', code, null, '仓库', 'Warehouse')
    const finalCode = code ?? nextCode(db, 'WH', tzOf())
    db.prepare('INSERT INTO Warehouse(Code,Name,AllowNegative,IsLocationEnabled,Remark,IsActive) VALUES(?,?,?,?,?,1)')
      .run(finalCode, name, body?.allowNegative ? 1 : 0, body?.isLocationEnabled ? 1 : 0, body?.remark || null)
    return { status: 201, json: whDto(db.prepare('SELECT * FROM Warehouse WHERE Code=?').get(finalCode)) }
  })

  on('PUT', '/warehouses/:id(\\d+)', 'm05.edit', ({ params, body }) => {
    const row = db.prepare('SELECT * FROM Warehouse WHERE Id=?').get(Number(params.id))
    if (!row) throw fail(404, 'NOT_FOUND', '仓库不存在', 'Warehouse not found')
    ensureNotApproved(row, '仓库', 'Warehouse')
    checkVersion(body, row)
    const name = String(body?.name ?? '').trim()
    if (!name) throw fail(422, 'VALIDATION_FAILED', '仓库名称不能为空', 'Warehouse name is required')
    const { code } = codeProblem(body?.code, 16, '仓库', 'Warehouse')
    uniqueOrThrow(db, 'Warehouse', code ?? row.Code, row.Id, '仓库', 'Warehouse')
    const hasStock = db.prepare('SELECT IFNULL(SUM(Qty),0) n FROM StockBalance WHERE WarehouseId=?').get(row.Id).n > 0
    const nextActive = body?.isActive === undefined ? row.IsActive : (body.isActive ? 1 : 0)
    if (row.IsActive && !nextActive && hasStock) {
      throw fail(409, 'ENTITY_IN_USE', '仓库仍有库存，不能停用', 'Warehouse still has stock')
    }
    db.prepare(`UPDATE Warehouse SET Code=?, Name=?, AllowNegative=?, IsLocationEnabled=?, Remark=?, IsActive=?, RowVersion=RowVersion+1 WHERE Id=?`)
      .run(code ?? row.Code, name, (body?.allowNegative ?? !!row.AllowNegative) ? 1 : 0,
        (body?.isLocationEnabled ?? !!row.IsLocationEnabled) ? 1 : 0, body?.remark ?? row.Remark ?? null, nextActive, row.Id)
    return { status: 200, json: whDto(db.prepare('SELECT * FROM Warehouse WHERE Id=?').get(row.Id)) }
  })

  on('DELETE', '/warehouses/:id(\\d+)', 'm05.edit', ({ params, user }) => {
    const row = db.prepare('SELECT * FROM Warehouse WHERE Id=?').get(Number(params.id))
    ensureNotApproved(row, '仓库', 'Warehouse')
    const hasStock = db.prepare('SELECT IFNULL(SUM(Qty),0) n FROM StockBalance WHERE WarehouseId=?').get(row.Id).n > 0
    if (hasStock) throw fail(409, 'ENTITY_IN_USE', '仓库仍有库存，不能删除', 'Warehouse still has stock')
    db.prepare('UPDATE Warehouse SET IsActive=0, RowVersion=RowVersion+1 WHERE Id=?').run(row.Id)
    writeAudit(db, user.Id, 'warehouse.delete', `仓库:${row.Code}`, row.Name)
    return { status: 204, json: null }
  })

  for (const action of ['approve', 'unapprove']) {
    on('POST', `/warehouses/:id/${action}`, 'm05.edit', ({ params, user }) => {
      const row = db.prepare('SELECT * FROM Warehouse WHERE Id=?').get(Number(params.id))
      if (!row) throw fail(404, 'NOT_FOUND', '仓库不存在', 'Warehouse not found')
      db.prepare('UPDATE Warehouse SET IsApproved=?, RowVersion=RowVersion+1 WHERE Id=?').run(action === 'approve' ? 1 : 0, row.Id)
      writeAudit(db, user.Id, `warehouse.${action}`, `仓库:${row.Code}`, row.Name)
      return { status: 204, json: null }
    })
  }

  on('GET', '/warehouses/export', 'm05.export', () => {
    const rows = db.prepare('SELECT * FROM Warehouse ORDER BY Code').all()
    const sheet = [['编码', '名称', '备注', '允许负库存', '启用库位', '状态']]
    for (const w of rows) sheet.push([w.Code, w.Name, w.Remark ?? '', w.AllowNegative ? '是' : '否', w.IsLocationEnabled ? '是' : '否', w.IsActive ? '启用' : '停用'])
    return xlsxResponse('仓库.xlsx', [{ name: '仓库', rows: sheet }])
  })

  on('POST', '/warehouses/import', 'm05.import', ({ files, user }) => {
    const parsed = engine.parseImport(file => (files ?? []).find(f => f.name === 'file'), '名称', 4)
    if (parsed.error) return parsed.error
    const { rows } = parsed
    const errors = []
    let success = 0
    rows.forEach((r, i) => {
      const line = i + 2
      const name = r.get('名称')
      if (!name) { errors.push({ line, message: '名称为空' }); return }
      const code = r.get('编码')
      if (!code) { errors.push({ line, message: '编码为空' }); return }
      const ex = db.prepare('SELECT * FROM Warehouse WHERE Code=?').get(code)
      const values = [name, truthy(r.get('允许负库存')) ? 1 : 0, truthy(r.get('启用库位')) ? 1 : 0, r.get('备注') || null]
      if (ex) db.prepare('UPDATE Warehouse SET Name=?, AllowNegative=?, IsLocationEnabled=?, Remark=?, IsActive=1 WHERE Id=?').run(...values, ex.Id)
      else db.prepare('INSERT INTO Warehouse(Code,Name,AllowNegative,IsLocationEnabled,Remark,IsActive) VALUES(?,?,?,?,?,1)').run(code, ...values)
      success++
    })
    return { status: 200, json: saveImportTask(db, user.Id, 'warehouse', rows.length, success, errors) }
  })

  // ---------------- 结算账户 ----------------
  const accountDto = a => {
    const flows = db.prepare(`SELECT IFNULL(SUM(v),0) n FROM (
      SELECT CASE WHEN Type=1 AND AccountId=? THEN ActualAmount
                  WHEN Type=2 AND AccountId=? THEN -ActualAmount
                  WHEN Type=3 AND AccountId=? THEN -ActualAmount
                  WHEN Type=3 AND ToAccountId=? THEN ActualAmount
                  ELSE 0 END AS v
      FROM FinanceBill WHERE State=3 AND (AccountId=? OR ToAccountId=?))`).get(a.Id, a.Id, a.Id, a.Id, a.Id, a.Id).n
    return {
      id: a.Id, code: a.Code, name: a.Name, category: a.Category, openingBalance: a.OpeningBalance,
      currentBalance: round2(a.OpeningBalance + flows), isDefault: !!a.IsDefault, isActive: !!a.IsActive,
      isApproved: !!a.IsApproved, rowVersion: a.RowVersion
    }
  }
  const openingConfirmed = () => {
    const os = openingStateOf()
    return !!os && os.Status === 1
  }
  const openingStateOf = () => db.prepare('SELECT * FROM OpeningState ORDER BY Id LIMIT 1').get()

  on('GET', '/accounts', 'm06.view|fin.view', ({ q }) => {
    const active = q.get('active')
    let rows = db.prepare('SELECT * FROM SettlementAccount ORDER BY IsDefault DESC, Code').all()
    if (active === 'true') rows = rows.filter(r => r.IsActive)
    else if (active === 'false') rows = rows.filter(r => !r.IsActive)
    return { status: 200, json: { items: rows.map(accountDto) } }
  })

  const ensureOneDefault = (excludeId = null) => {
    const n = excludeId
      ? db.prepare('SELECT COUNT(*) n FROM SettlementAccount WHERE IsDefault=1 AND Id<>?').get(excludeId).n
      : db.prepare('SELECT COUNT(*) n FROM SettlementAccount WHERE IsDefault=1').get().n
    return n
  }

  on('POST', '/accounts', 'm06.edit', ({ body, user }) => {
    const name = String(body?.name ?? '').trim()
    if (!name) throw fail(422, 'VALIDATION_FAILED', '账户名称不能为空', 'Account name is required')
    const { code } = codeProblem(body?.code, 32, '账户', 'Account')
    const finalCode = (code ?? nextCode(db, 'AC', tzOf())).toUpperCase()
    uniqueOrThrow(db, 'SettlementAccount', finalCode, null, '账户', 'Account')
    const category = Number(body?.category ?? 1)
    if (![1, 2, 3].includes(category)) throw fail(422, 'VALIDATION_FAILED', '账户类别不合法', 'Invalid account category')
    if (openingConfirmed()) {
      throw fail(409, 'OPENING_CONFIRMED', '期初已确认建账，账户期初余额不可再修改', 'Opening confirmed; account opening balance is locked')
    }
    const openingBalance = round2(Number(body?.openingBalance ?? 0))
    const isDefault = body?.isDefault ? 1 : 0
    if (isDefault) db.prepare('UPDATE SettlementAccount SET IsDefault=0').run()
    db.prepare('INSERT INTO SettlementAccount(Code,Name,Category,OpeningBalance,IsDefault,IsActive) VALUES(?,?,?,?,?,1)')
      .run(finalCode, name, category, openingBalance, isDefault)
    if (!isDefault && ensureOneDefault() === 0) {
      const first = db.prepare('SELECT * FROM SettlementAccount ORDER BY Code LIMIT 1').get()
      db.prepare('UPDATE SettlementAccount SET IsDefault=1 WHERE Id=?').run(first.Id)
    }
    return { status: 201, json: accountDto(db.prepare('SELECT * FROM SettlementAccount WHERE Code=?').get(finalCode)) }
  })

  on('PUT', '/accounts/:id(\\d+)', 'm06.edit', ({ params, body, user }) => {
    const row = db.prepare('SELECT * FROM SettlementAccount WHERE Id=?').get(Number(params.id))
    if (!row) throw fail(404, 'NOT_FOUND', '账户不存在', 'Account not found')
    ensureNotApproved(row, '账户', 'Account')
    checkVersion(body, row)
    const name = String(body?.name ?? '').trim()
    if (!name) throw fail(422, 'VALIDATION_FAILED', '账户名称不能为空', 'Account name is required')
    const { code } = codeProblem(body?.code, 32, '账户', 'Account')
    const finalCode = (code ?? row.Code).toUpperCase()
    uniqueOrThrow(db, 'SettlementAccount', finalCode, row.Id, '账户', 'Account')
    const category = Number(body?.category ?? row.Category)
    if (![1, 2, 3].includes(category)) throw fail(422, 'VALIDATION_FAILED', '账户类别不合法', 'Invalid account category')
    const openingBalance = body?.openingBalance === undefined ? row.OpeningBalance : round2(Number(body.openingBalance))
    if (openingBalance !== row.OpeningBalance && openingConfirmed()) {
      throw fail(409, 'OPENING_CONFIRMED', '期初已确认建账，账户期初余额不可再修改', 'Opening confirmed; account opening balance is locked')
    }
    const isDefault = body?.isDefault === undefined ? !!row.IsDefault : !!body.isDefault
    if (isDefault) db.prepare('UPDATE SettlementAccount SET IsDefault=0 WHERE Id<>?').run(row.Id)
    else if (row.IsDefault && ensureOneDefault(row.Id) === 0) {
      throw fail(422, 'VALIDATION_FAILED', '必须保留一个默认账户', 'At least one default account is required')
    }
    const nextActive = body?.isActive === undefined ? row.IsActive : (body.isActive ? 1 : 0)
    db.prepare(`UPDATE SettlementAccount SET Code=?, Name=?, Category=?, OpeningBalance=?, IsDefault=?, IsActive=?, RowVersion=RowVersion+1 WHERE Id=?`)
      .run(finalCode, name, category, openingBalance, isDefault ? 1 : 0, nextActive, row.Id)
    return { status: 200, json: accountDto(db.prepare('SELECT * FROM SettlementAccount WHERE Id=?').get(row.Id)) }
  })

  for (const action of ['approve', 'unapprove']) {
    on('POST', `/accounts/:id/${action}`, 'm06.edit', ({ params, user }) => {
      const row = db.prepare('SELECT * FROM SettlementAccount WHERE Id=?').get(Number(params.id))
      if (!row) throw fail(404, 'NOT_FOUND', '账户不存在', 'Account not found')
      db.prepare('UPDATE SettlementAccount SET IsApproved=?, RowVersion=RowVersion+1 WHERE Id=?').run(action === 'approve' ? 1 : 0, row.Id)
      writeAudit(db, user.Id, `account.${action}`, `账户:${row.Code}`, row.Name)
      return { status: 204, json: null }
    })
  }

  on('DELETE', '/accounts/:id(\\d+)', 'm06.edit', ({ params, user }) => {
    const row = db.prepare('SELECT * FROM SettlementAccount WHERE Id=?').get(Number(params.id))
    if (!row) throw fail(404, 'NOT_FOUND', '账户不存在', 'Account not found')
    ensureNotApproved(row, '账户', 'Account')
    if (row.IsDefault) throw fail(409, 'ENTITY_IN_USE', '默认账户不能删除，请先将其他账户设为默认', 'Default account cannot be deleted')
    const used = db.prepare('SELECT COUNT(*) n FROM FinanceBill WHERE AccountId=? OR ToAccountId=?').get(row.Id, row.Id).n
    if (used > 0) throw fail(409, 'ENTITY_IN_USE', '账户已被财务单据引用，不能删除', 'Account in use; cannot delete')
    db.prepare('UPDATE SettlementAccount SET IsActive=0, RowVersion=RowVersion+1 WHERE Id=?').run(row.Id)
    writeAudit(db, user.Id, 'account.delete', `账户:${row.Code}`, row.Name)
    return { status: 204, json: null }
  })

  on('GET', '/accounts/export', 'm06.export', () => {
    const rows = db.prepare('SELECT * FROM SettlementAccount ORDER BY IsDefault DESC, Code').all()
    const sheet = [['编码', '名称', '类别', '期初余额', '当前余额', '默认', '状态']]
    for (const a of rows) sheet.push([a.Code, a.Name, a.Category === 1 ? '银行' : a.Category === 2 ? '现金' : '第三方',
      dec2(a.OpeningBalance), dec2(accountDto(a).currentBalance), a.IsDefault ? '是' : '否', a.IsActive ? '启用' : '停用'])
    return xlsxResponse('账户档案.xlsx', [{ name: '账户档案', rows: sheet }])
  })

  on('POST', '/accounts/import', 'm06.import', ({ files, user }) => {
    const parsed = engine.parseImport(file => (files ?? []).find(f => f.name === 'file'), '名称', 4)
    if (parsed.error) return parsed.error
    const { rows } = parsed
    const errors = []
    let success = 0
    rows.forEach((r, i) => {
      const line = i + 2
      const name = r.get('名称')
      if (!name) { errors.push({ line, message: '名称为空' }); return }
      const code = (r.get('编码') || '').toUpperCase()
      if (!code) { errors.push({ line, message: '编码为空' }); return }
      const catText = r.get('类别')
      const category = catText.includes('现金') ? 2 : catText.includes('第三方') ? 3 : 1
      const opening = round2(toNum(r.get('期初余额'), 0))
      const ex = db.prepare('SELECT * FROM SettlementAccount WHERE Code=?').get(code)
      const makeDefault = truthy(r.get('默认'))
      if (ex) {
        if (!ex.IsApproved) {
          db.prepare('UPDATE SettlementAccount SET Name=?, Category=?, OpeningBalance=?, IsActive=1 WHERE Id=?').run(name, category, opening, ex.Id)
        } else {
          db.prepare('UPDATE SettlementAccount SET Name=?, Category=?, IsActive=1 WHERE Id=?').run(name, category, ex.Id)
        }
        if (makeDefault) { db.prepare('UPDATE SettlementAccount SET IsDefault=0 WHERE Id<>?').run(ex.Id); db.prepare('UPDATE SettlementAccount SET IsDefault=1 WHERE Id=?').run(ex.Id) }
      } else {
        db.prepare('INSERT INTO SettlementAccount(Code,Name,Category,OpeningBalance,IsDefault,IsActive) VALUES(?,?,?,?,?,1)')
          .run(code, name, category, opening, makeDefault ? 1 : 0)
        if (makeDefault) db.prepare('UPDATE SettlementAccount SET IsDefault=0 WHERE Code<>?').run(code)
      }
      success++
    })
    if (ensureOneDefault() === 0) {
      const first = db.prepare('SELECT * FROM SettlementAccount ORDER BY Code LIMIT 1').get()
      if (first) db.prepare('UPDATE SettlementAccount SET IsDefault=1 WHERE Id=?').run(first.Id)
    }
    return { status: 200, json: saveImportTask(db, user.Id, 'account', rows.length, success, errors) }
  })

  // ---------------- 计量单位 ----------------
  const uomDto = u => ({ id: u.Id, code: u.Code, name: u.Name, unitFamily: u.UnitFamily, isActive: !!u.IsActive, isApproved: !!u.IsApproved })

  on('GET', '/uoms', 'm08.view', ({ q }) => {
    const active = q.get('active')
    let rows = db.prepare('SELECT * FROM UnitOfMeasure ORDER BY Code').all()
    if (active === 'true') rows = rows.filter(r => r.IsActive)
    if (active === 'false') rows = rows.filter(r => !r.IsActive)
    return { status: 200, json: { items: rows.map(uomDto) } }
  })

  on('POST', '/uoms', 'm08.edit', ({ body, user }) => {
    const code = String(body?.code ?? '').trim().toUpperCase()
    const name = String(body?.name ?? '').trim()
    const family = String(body?.unitFamily ?? '').trim()
    if (!code || !name || !family) throw fail(422, 'VALIDATION_FAILED', '编码、名称与单位族不能为空', 'Code, name and family are required')
    if (code.length > 16) throw fail(422, 'VALIDATION_FAILED', '单位编码不能超过 16 个字符', 'Unit code exceeds 16 characters')
    if (db.prepare('SELECT Id FROM UnitOfMeasure WHERE Code=?').get(code)) throw fail(409, 'DUPLICATE_CODE', '单位编码已存在', 'Unit code already exists')
    db.prepare('INSERT INTO UnitOfMeasure(Code,Name,UnitFamily,IsActive) VALUES(?,?,?,1)').run(code, name, family)
    return { status: 201, json: uomDto(db.prepare('SELECT * FROM UnitOfMeasure WHERE Code=?').get(code)) }
  })

  on('PUT', '/uoms/:id(\\d+)', 'm08.edit', ({ params, body }) => {
    const row = db.prepare('SELECT * FROM UnitOfMeasure WHERE Id=?').get(Number(params.id))
    if (!row) throw fail(404, 'NOT_FOUND', '单位不存在', 'Unit not found')
    ensureNotApproved(row, '计量单位', 'Unit')
    const code = String(body?.code ?? row.Code).trim().toUpperCase()
    const name = String(body?.name ?? '').trim()
    const family = String(body?.unitFamily ?? '').trim()
    if (!name || !family) throw fail(422, 'VALIDATION_FAILED', '名称与单位族不能为空', 'Name and family are required')
    if (code.length > 16) throw fail(422, 'VALIDATION_FAILED', '单位编码不能超过 16 个字符', 'Unit code exceeds 16 characters')
    const dup = db.prepare('SELECT Id FROM UnitOfMeasure WHERE Code=? AND Id<>?').get(code, row.Id)
    if (dup) throw fail(409, 'DUPLICATE_CODE', '单位编码已存在', 'Unit code already exists')
    const nextActive = body?.isActive === undefined ? row.IsActive : (body.isActive ? 1 : 0)
    if (row.IsActive && !nextActive) {
      const used = db.prepare(`SELECT COUNT(*) n FROM MaterialUnit mu JOIN Material m ON m.Id=mu.MaterialId
        WHERE mu.UnitId=? AND m.IsActive=1`).get(row.Id).n
      if (used > 0) throw fail(422, 'VALIDATION_FAILED', '仍有物料使用该单位，不能停用', 'Unit still used by active materials')
    }
    db.prepare('UPDATE UnitOfMeasure SET Code=?, Name=?, UnitFamily=?, IsActive=? WHERE Id=?').run(code, name, family, nextActive, row.Id)
    return { status: 200, json: uomDto(db.prepare('SELECT * FROM UnitOfMeasure WHERE Id=?').get(row.Id)) }
  })

  on('DELETE', '/uoms/:id(\\d+)', 'm08.edit', ({ params, user }) => {
    const row = db.prepare('SELECT * FROM UnitOfMeasure WHERE Id=?').get(Number(params.id))
    ensureNotApproved(row, '计量单位', 'Unit')
    const used = db.prepare('SELECT COUNT(*) n FROM MaterialUnit WHERE UnitId=?').get(row.Id).n
    if (used > 0) throw fail(409, 'ENTITY_IN_USE', '单位已被物料使用，不能删除', 'Unit in use; cannot delete')
    db.prepare('DELETE FROM UnitOfMeasure WHERE Id=?').run(row.Id)
    writeAudit(db, user.Id, 'uom.delete', `计量单位:${row.Code}`, row.Name)
    return { status: 204, json: null }
  })

  for (const action of ['approve', 'unapprove']) {
    on('POST', `/uoms/:id/${action}`, 'm08.edit', ({ params, user }) => {
      const row = db.prepare('SELECT * FROM UnitOfMeasure WHERE Id=?').get(Number(params.id))
      if (!row) throw fail(404, 'NOT_FOUND', '单位不存在', 'Unit not found')
      db.prepare('UPDATE UnitOfMeasure SET IsApproved=? WHERE Id=?').run(action === 'approve' ? 1 : 0, row.Id)
      writeAudit(db, user.Id, `uom.${action}`, `计量单位:${row.Code}`, row.Name)
      return { status: 204, json: null }
    })
  }

  on('GET', '/uoms/export', 'm08.export', () => {
    const rows = db.prepare('SELECT * FROM UnitOfMeasure ORDER BY Code').all()
    const sheet = [['编码', '名称', '单位族', '状态']]
    for (const u of rows) sheet.push([u.Code, u.Name, u.UnitFamily, u.IsActive ? '启用' : '停用'])
    return xlsxResponse('计量单位.xlsx', [{ name: '计量单位', rows: sheet }])
  })

  on('POST', '/uoms/import', 'm08.import', ({ files, user }) => {
    const parsed = engine.parseImport(file => (files ?? []).find(f => f.name === 'file'), '名称', 4)
    if (parsed.error) return parsed.error
    const { rows } = parsed
    const errors = []
    let success = 0
    rows.forEach((r, i) => {
      const line = i + 2
      const code = (r.get('编码') || '').toUpperCase()
      const name = r.get('名称')
      const family = r.get('单位族') || '默认'
      if (!code || !name) { errors.push({ line, message: '编码与名称为空' }); return }
      const ex = db.prepare('SELECT * FROM UnitOfMeasure WHERE Code=?').get(code)
      if (ex) db.prepare('UPDATE UnitOfMeasure SET Name=?, UnitFamily=?, IsActive=1 WHERE Id=?').run(name, family, ex.Id)
      else db.prepare('INSERT INTO UnitOfMeasure(Code,Name,UnitFamily,IsActive) VALUES(?,?,?,1)').run(code, name, family)
      success++
    })
    return { status: 200, json: saveImportTask(db, user.Id, 'uom', rows.length, success, errors) }
  })

  // ---------------- 经手人 / 职员 ----------------
  const staffDto = s => {
    const dept = s.DepartmentId ? db.prepare('SELECT Name FROM Department WHERE Id=?').get(s.DepartmentId) : null
    return {
      id: s.Id, code: s.Code, name: s.Name, phone: s.Phone ?? null, departmentId: s.DepartmentId ?? null,
      departmentName: dept?.Name ?? null, positionTitle: s.PositionTitle ?? null,
      isActive: !!s.IsActive, isApproved: !!s.IsApproved,
      hasUser: !!db.prepare('SELECT Id FROM UserAccount WHERE Id=?').get(s.UserId ?? 0)
    }
  }

  on('GET', '/staff', 'm07.view', ({ q }) => {
    const keyword = (q.get('keyword') ?? '').trim()
    const active = q.get('active')
    let rows = db.prepare('SELECT * FROM Staff ORDER BY Code LIMIT 500').all()
    if (keyword) rows = rows.filter(r => r.Code.includes(keyword) || r.Name.includes(keyword))
    if (active === 'true') rows = rows.filter(r => r.IsActive)
    if (active === 'false') rows = rows.filter(r => !r.IsActive)
    return { status: 200, json: { items: rows.map(staffDto) } }
  })

  on('POST', '/staff', 'm07.create', ({ body, user }) => {
    const name = String(body?.name ?? '').trim()
    if (!name) throw fail(422, 'VALIDATION_FAILED', '员工姓名不能为空', 'Staff name is required')
    const { code } = codeProblem(body?.code, 32, '经手人', 'Staff')
    uniqueOrThrow(db, 'Staff', code, null, '经手人', 'Staff')
    const finalCode = code ?? nextCode(db, 'EMP', tzOf())
    db.prepare('INSERT INTO Staff(Code,Name,DepartmentId,PositionTitle,Phone,IsActive) VALUES(?,?,?,?,?,1)')
      .run(finalCode, name, body?.departmentId ? Number(body.departmentId) : null, body?.positionTitle || null, body?.phone || null)
    return { status: 201, json: staffDto(db.prepare('SELECT * FROM Staff WHERE Code=?').get(finalCode)) }
  })

  on('PUT', '/staff/:id(\\d+)', 'm07.edit', ({ params, body }) => {
    const row = db.prepare('SELECT * FROM Staff WHERE Id=?').get(Number(params.id))
    if (!row) throw fail(404, 'NOT_FOUND', '员工不存在', 'Staff not found')
    ensureNotApproved(row, '经手人', 'Staff')
    const name = String(body?.name ?? '').trim()
    if (!name) throw fail(422, 'VALIDATION_FAILED', '员工姓名不能为空', 'Staff name is required')
    const nextActive = body?.isActive === undefined ? row.IsActive : (body.isActive ? 1 : 0)
    if (!!row.IsActive !== !!nextActive) {
      throw fail(422, 'TRANSFER_REQUIRED', '在职状态变更请走人员异动接口', 'Use staff transfer API to change employment status')
    }
    db.prepare('UPDATE Staff SET Name=?, Phone=?, IsActive=? WHERE Id=?').run(name, body?.phone ?? row.Phone ?? null, nextActive, row.Id)
    return { status: 200, json: staffDto(db.prepare('SELECT * FROM Staff WHERE Id=?').get(row.Id)) }
  })

  for (const action of ['approve', 'unapprove']) {
    on('POST', `/staff/:id/${action}`, 'm07.edit', ({ params, user }) => {
      const row = db.prepare('SELECT * FROM Staff WHERE Id=?').get(Number(params.id))
      if (!row) throw fail(404, 'NOT_FOUND', '员工不存在', 'Staff not found')
      db.prepare('UPDATE Staff SET IsApproved=? WHERE Id=?').run(action === 'approve' ? 1 : 0, row.Id)
      writeAudit(db, user.Id, `staff.${action}`, `经手人:${row.Code}`, row.Name)
      return { status: 204, json: null }
    })
  }

  on('DELETE', '/staff/:id(\\d+)', 'm07.edit', ({ params, user }) => {
    const row = db.prepare('SELECT * FROM Staff WHERE Id=?').get(Number(params.id))
    if (!row) throw fail(404, 'NOT_FOUND', '经手人不存在', 'Staff not found')
    ensureNotApproved(row, '经手人', 'Staff')
    db.prepare('UPDATE Staff SET IsActive=0, LeftAt=? WHERE Id=?').run(todayInTz(tzOf()), row.Id)
    writeAudit(db, user.Id, 'staff.delete', `经手人:${row.Code}`, row.Name)
    return { status: 204, json: null }
  })

  on('GET', '/staff/export', 'm07.export', () => {
    const rows = db.prepare('SELECT * FROM Staff ORDER BY Code').all()
    const sheet = [['工号', '姓名', '电话', '状态']]
    for (const s of rows) sheet.push([s.Code, s.Name, s.Phone ?? '', s.IsActive ? '在职' : '离职'])
    return xlsxResponse('经手人.xlsx', [{ name: '经手人', rows: sheet }])
  })

  on('POST', '/staff/import', 'm07.import', ({ files, user }) => {
    const parsed = engine.parseImport(file => (files ?? []).find(f => f.name === 'file'), '姓名', 4)
    if (parsed.error) return parsed.error
    const { rows } = parsed
    const errors = []
    let success = 0
    rows.forEach((r, i) => {
      const line = i + 2
      const name = r.get('姓名')
      if (!name) { errors.push({ line, message: '姓名为空' }); return }
      let code = r.get('工号')
      if (code) {
        const ex = db.prepare('SELECT * FROM Staff WHERE Code=?').get(code)
        if (ex && ex.Name !== name) { errors.push({ line, message: `工号冲突：${code}` }); return }
        if (ex) db.prepare('UPDATE Staff SET Name=?, Phone=?, IsActive=1 WHERE Id=?').run(name, r.get('电话') || null, ex.Id)
        else db.prepare('INSERT INTO Staff(Code,Name,Phone,IsActive) VALUES(?,?,?,1)').run(code, name, r.get('电话') || null)
      } else {
        code = nextCode(db, 'EMP', tzOf())
        db.prepare('INSERT INTO Staff(Code,Name,Phone,IsActive) VALUES(?,?,?,1)').run(code, name, r.get('电话') || null)
      }
      success++
    })
    return { status: 200, json: saveImportTask(db, user.Id, 'staff', rows.length, success, errors) }
  })

  // ---------------- 部门 / 物料分类 / 数据字典 ----------------
  on('GET', '/departments', 'g01.view', () => {
    return { status: 200, json: db.prepare('SELECT Id, Code, Name, ParentId, Path, Level FROM Department WHERE IsActive=1 ORDER BY Code').all()
      .map(d => ({ id: d.Id, code: d.Code, name: d.Name, parentId: d.ParentId, path: d.Path, level: d.Level })) }
  })

  on('GET', '/material-categories', 'm01.view', () => {
    return { status: 200, json: db.prepare('SELECT Id, Code, Name, ParentId, Level, Sort FROM MaterialCategory WHERE IsActive=1 ORDER BY Sort, Code').all()
      .map(c => ({ id: c.Id, code: c.Code, name: c.Name, parentId: c.ParentId, level: c.Level, sort: c.Sort })) }
  })

  on('POST', '/material-categories', 'm09.edit', ({ body }) => {
    const code = String(body?.code ?? '').trim().toUpperCase()
    const name = String(body?.name ?? '').trim()
    if (!code || !name) throw fail(422, 'VALIDATION_FAILED', '编码与名称不能为空', 'Code and name are required')
    if (db.prepare('SELECT Id FROM MaterialCategory WHERE Code=?').get(code)) {
      throw fail(409, 'DUPLICATE_CODE', '分类编码已存在', 'Category code already exists')
    }
    const sort = Math.round(Number(body?.sort ?? 0) || 0)
    const info = db.prepare('INSERT INTO MaterialCategory(Code,Name,ParentId,Path,Level,Sort,IsActive) VALUES(?,?,NULL,?,1,?,1)')
      .run(code, name, '/', sort)
    const id = Number(info.lastInsertRowid)
    db.prepare('UPDATE MaterialCategory SET Path=? WHERE Id=?').run('/' + id + '/', id)
    return { status: 201, json: { id } }
  })

  on('PUT', '/material-categories/:id(\\d+)', 'm09.edit', ({ params, body }) => {
    const row = db.prepare('SELECT * FROM MaterialCategory WHERE Id=?').get(Number(params.id))
    if (!row) throw fail(404, 'NOT_FOUND', '分类不存在', 'Category not found')
    const code = String(body?.code ?? row.Code).trim().toUpperCase()
    const name = String(body?.name ?? '').trim()
    if (!code || !name) throw fail(422, 'VALIDATION_FAILED', '编码与名称不能为空', 'Code and name are required')
    const dup = db.prepare('SELECT Id FROM MaterialCategory WHERE Code=? AND Id<>?').get(code, row.Id)
    if (dup) throw fail(409, 'DUPLICATE_CODE', '分类编码已存在', 'Category code already exists')
    db.prepare('UPDATE MaterialCategory SET Code=?, Name=?, Sort=? WHERE Id=?')
      .run(code, name, Math.round(Number(body?.sort ?? row.Sort) || 0), row.Id)
    return { status: 204, json: null }
  })

  on('DELETE', '/material-categories/:id(\\d+)', 'm09.edit', ({ params, user }) => {
    const row = db.prepare('SELECT * FROM MaterialCategory WHERE Id=?').get(Number(params.id))
    if (!row) throw fail(404, 'NOT_FOUND', '分类不存在', 'Category not found')
    const used = db.prepare('SELECT COUNT(*) n FROM Material WHERE CategoryId=?').get(row.Id).n
    if (used > 0) throw fail(409, 'ENTITY_IN_USE', '分类已被物料引用，不能删除', 'Category in use; cannot delete')
    db.prepare('UPDATE MaterialCategory SET IsActive=0 WHERE Id=?').run(row.Id)
    writeAudit(db, user.Id, 'category.delete', `分类:${row.Code}`, row.Name)
    return { status: 204, json: null }
  })

  // ---------------- 批次编码规则 ----------------
  on('GET', '/batch-rule', 'f03.view', () => {
    const rule = readBatchRule(db)
    return { status: 200, json: { ...rule, sample: batchSample(rule) } }
  })
  on('PUT', '/batch-rule', 'f03.view', ({ body, user }) => {
    const rule = {
      prefix: String(body?.prefix ?? '').trim().slice(0, 10),
      dateFormat: ['YYYYMMDD', 'YYYYMM', 'NONE'].includes(body?.dateFormat) ? body.dateFormat : 'YYYYMMDD',
      seqDigits: Math.min(8, Math.max(2, Math.round(Number(body?.seqDigits) || 4)))
    }
    db.prepare('INSERT INTO Setting(Key,Value,UpdatedAt) VALUES(?,?,?) ON CONFLICT(Key) DO UPDATE SET Value=excluded.Value, UpdatedAt=excluded.UpdatedAt')
      .run('batch.rule', JSON.stringify(rule), nowIso())
    writeAudit(db, user.Id, 'batch.rule.save', '批次编码规则', `${rule.prefix}${rule.dateFormat === 'NONE' ? '' : rule.dateFormat}+${rule.seqDigits} 位流水`)
    return { status: 200, json: { ok: true, ...rule, sample: batchSample(rule) } }
  })

  on('GET', '/dicts', 'm09.view', () => {
    const dicts = db.prepare('SELECT * FROM Dictionary WHERE IsActive=1 ORDER BY Sort, Code').all()
    return {
      status: 200,
      json: dicts.map(d => ({ code: d.Code, name: d.Name, sort: d.Sort, itemCount: db.prepare('SELECT COUNT(*) n FROM DictionaryItem WHERE DictId=? AND IsActive=1').get(d.Id).n }))
    }
  })

  on('GET', '/dicts/:code/items', 'm09.view', ({ params }) => {
    const dict = db.prepare('SELECT * FROM Dictionary WHERE Code=?').get(params.code)
    if (!dict) throw fail(404, 'NOT_FOUND', '字典不存在', 'Dictionary not found')
    const items = db.prepare('SELECT Id, Code, Name, IncludeInCost, TaxRate, Sort, IsActive FROM DictionaryItem WHERE DictId=? ORDER BY Sort, Code').all(dict.Id)
    return { status: 200, json: items.map(i => ({ id: i.Id, code: i.Code, name: i.Name, includeInCost: !!i.IncludeInCost, taxRate: i.TaxRate, sort: i.Sort, isActive: !!i.IsActive })) }
  })

  on('POST', '/dicts/:code/items', 'm09.edit', ({ params, body }) => {
    const dict = db.prepare('SELECT * FROM Dictionary WHERE Code=?').get(params.code)
    if (!dict) throw fail(404, 'NOT_FOUND', '字典不存在', 'Dictionary not found')
    const code = String(body?.code ?? '').trim().toUpperCase()
    const name = String(body?.name ?? '').trim()
    if (!code || !name) throw fail(422, 'VALIDATION_FAILED', '编码与名称不能为空', 'Code and name are required')
    if (db.prepare('SELECT Id FROM DictionaryItem WHERE DictId=? AND Code=?').get(dict.Id, code)) {
      throw fail(409, 'DUPLICATE_CODE', '字典项编码已存在', 'Dictionary item code already exists')
    }
    const taxRate = body?.taxRate === null || body?.taxRate === undefined || body?.taxRate === '' ? null : Number(body.taxRate)
    if (taxRate !== null && !(taxRate >= 0 && taxRate <= 100)) throw fail(422, 'VALIDATION_FAILED', '税率必须在 0 到 100 之间', 'Tax rate must be 0-100')
    const sort = Math.round(Number(body?.sort ?? 0) || 0)
    const info = db.prepare('INSERT INTO DictionaryItem(DictId,Code,Name,IncludeInCost,TaxRate,Sort,IsActive) VALUES(?,?,?,0,?,?,1)')
      .run(dict.Id, code, name, taxRate, sort)
    return { status: 201, json: { id: Number(info.lastInsertRowid) } }
  })

  on('PUT', '/dicts/:code/items/:id(\\d+)', 'm09.edit', ({ params, body }) => {
    const dict = db.prepare('SELECT * FROM Dictionary WHERE Code=?').get(params.code)
    const row = db.prepare('SELECT * FROM DictionaryItem WHERE DictId=? AND Id=?').get(dict?.Id ?? 0, Number(params.id))
    if (!row) throw fail(404, 'NOT_FOUND', '字典项不存在', 'Dictionary item not found')
    const code = String(body?.code ?? row.Code).trim().toUpperCase()
    const name = String(body?.name ?? '').trim()
    if (!code || !name) throw fail(422, 'VALIDATION_FAILED', '编码与名称不能为空', 'Code and name are required')
    const dup = db.prepare('SELECT Id FROM DictionaryItem WHERE DictId=? AND Code=? AND Id<>?').get(dict.Id, code, row.Id)
    if (dup) throw fail(409, 'DUPLICATE_CODE', '字典项编码已存在', 'Dictionary item code already exists')
    const taxRate = body?.taxRate === null || body?.taxRate === undefined || body?.taxRate === '' ? null : Number(body.taxRate)
    if (taxRate !== null && !(taxRate >= 0 && taxRate <= 100)) throw fail(422, 'VALIDATION_FAILED', '税率必须在 0 到 100 之间', 'Tax rate must be 0-100')
    db.prepare('UPDATE DictionaryItem SET Code=?, Name=?, TaxRate=?, Sort=? WHERE Id=?')
      .run(code, name, taxRate, Math.round(Number(body?.sort ?? row.Sort) || 0), row.Id)
    return { status: 204, json: null }
  })

  on('DELETE', '/dicts/:code/items/:id(\\d+)', 'm09.edit', ({ params, user }) => {
    const dict = db.prepare('SELECT * FROM Dictionary WHERE Code=?').get(params.code)
    const row = db.prepare('SELECT * FROM DictionaryItem WHERE DictId=? AND Id=?').get(dict?.Id ?? 0, Number(params.id))
    if (!row) throw fail(404, 'NOT_FOUND', '字典项不存在', 'Dictionary item not found')
    db.prepare('UPDATE DictionaryItem SET IsActive=0 WHERE Id=?').run(row.Id)
    writeAudit(db, user.Id, 'dict.item.delete', `字典:${dict.Code}/${row.Code}`, row.Name)
    return { status: 204, json: null }
  })

  // ---------------- 导入任务复看 ----------------
  on('GET', '/import-tasks/:id(\\d+)', 'm01.import', ({ params }) => {
    const t = db.prepare('SELECT * FROM ImportTask WHERE Id=?').get(Number(params.id))
    if (!t) throw fail(404, 'NOT_FOUND', '导入任务不存在', 'Import task not found')
    return { status: 200, json: { id: t.Id, kind: t.Kind, status: t.Status, total: t.Total, success: t.Success, failed: t.Failed, errors: JSON.parse(t.Errors ?? '[]') } }
  })

  // ---------------- 期初建账 ----------------
  on('GET', '/opening', 'm10.edit', () => {
    const os = openingStateOf()
    const stocks = db.prepare(`SELECT s.Id, s.MaterialId, s.WarehouseId, s.Qty, s.Amount, s.BatchNo, s.Date FROM OpeningStock s ORDER BY s.Id`).all()
    const partners = db.prepare('SELECT Id, PartnerId, Receivable, Payable, Date FROM OpeningPartner ORDER BY Id').all()
    const accounts = db.prepare('SELECT Id, Name, Category, OpeningBalance FROM SettlementAccount WHERE IsActive=1 ORDER BY IsDefault DESC, Code').all()
    const stockTotal = num2(stocks.reduce((s, x) => s + x.Amount, 0))
    const partnerNet = num2(partners.reduce((s, x) => s + x.Receivable - x.Payable, 0))
    const accountTotal = num2(accounts.reduce((s, x) => s + x.OpeningBalance, 0))
    return {
      status: 200,
      json: {
        stocks: stocks.map(s => ({ materialId: s.MaterialId, warehouseId: s.WarehouseId, qty: dec4(s.Qty), amount: dec2(s.Amount), batchNo: s.BatchNo ?? null, date: s.Date ?? null })),
        partners: partners.map(p => ({ partnerId: p.PartnerId, receivable: dec2(p.Receivable), payable: dec2(p.Payable), date: p.Date ?? null })),
        accounts: accounts.map(a => ({ id: a.Id, name: a.Name, category: a.Category, openingBalance: dec2(a.OpeningBalance) })),
        totals: { stock: stockTotal, partnerNet, account: accountTotal, balanced: Math.abs(stockTotal + partnerNet - accountTotal) <= 0.01 },
        confirmedAt: os?.ConfirmedAt ?? null,
        openingDate: os?.OpeningDate ?? null,
        status: os?.Status ?? 0
      }
    }
  })

  on('PUT', '/opening/stocks', 'm10.edit', ({ body, user }) => {
    if (openingConfirmed()) throw fail(409, 'OPENING_CONFIRMED', '期初已确认建账，不可再修改', 'Opening confirmed and locked')
    const rows = Array.isArray(body) ? body : []
    const seen = new Set()
    const clean = []
    for (const r of rows) {
      const materialId = Number(r?.materialId ?? 0)
      const warehouseId = Number(r?.warehouseId ?? 0)
      const qty = num4(toNum(r?.qty, 0))
      const amount = round2(toNum(r?.amount, 0))
      if (materialId === 0 && warehouseId === 0 && qty === 0) continue
      if (!db.prepare('SELECT Id FROM Material WHERE Id=?').get(materialId)) throw fail(422, 'VALIDATION_FAILED', '物料不存在', 'Material not found')
      if (!db.prepare('SELECT Id FROM Warehouse WHERE Id=?').get(warehouseId)) throw fail(422, 'VALIDATION_FAILED', '仓库不存在', 'Warehouse not found')
      if (!(qty > 0)) throw fail(422, 'VALIDATION_FAILED', '期初数量必须大于 0，无期初的商品请删除该行', 'Opening qty must be greater than 0')
      if (amount < 0) throw fail(422, 'VALIDATION_FAILED', '金额不能为负', 'Amount cannot be negative')
      const key = `${materialId}:${warehouseId}`
      if (seen.has(key)) throw fail(422, 'VALIDATION_FAILED', '同一商品在同一仓库只能录一行期初', 'One opening row per material per warehouse')
      seen.add(key)
      const date = /^\d{4}-\d{2}-\d{2}$/.test(String(r?.date ?? '')) ? String(r.date) : null
      clean.push({ materialId, warehouseId, qty, amount, batchNo: (r?.batchNo ?? '') !== '' ? String(r.batchNo).trim() : null, date })
    }
    db.prepare('DELETE FROM OpeningStock').run()
    const ins = db.prepare('INSERT INTO OpeningStock(MaterialId,WarehouseId,Qty,Amount,BatchNo,Date) VALUES(?,?,?,?,?,?)')
    for (const c of clean) ins.run(c.materialId, c.warehouseId, c.qty, c.amount, c.batchNo, c.date)
    writeAudit(db, user.Id, 'opening.save', '期初存草稿', `商品期初 ${clean.length} 行`)
    return { status: 204, json: null }
  })

  on('PUT', '/opening/partners', 'm10.edit', ({ body, user }) => {
    if (openingConfirmed()) throw fail(409, 'OPENING_CONFIRMED', '期初已确认建账，不可再修改', 'Opening confirmed and locked')
    const rows = Array.isArray(body) ? body : []
    const seen = new Set()
    const clean = []
    for (const r of rows) {
      const partnerId = Number(r?.partnerId ?? 0)
      const receivable = round2(toNum(r?.receivable, 0))
      const payable = round2(toNum(r?.payable, 0))
      if (partnerId === 0 && receivable === 0 && payable === 0) continue
      if (!db.prepare('SELECT Id FROM Partner WHERE Id=?').get(partnerId)) throw fail(422, 'VALIDATION_FAILED', '往来单位不存在', 'Partner not found')
      if (receivable < 0 || payable < 0) throw fail(422, 'VALIDATION_FAILED', '应收应付不能为负', 'AR/AP cannot be negative')
      if (seen.has(partnerId)) throw fail(422, 'VALIDATION_FAILED', '同一往来单位只能录一行期初', 'One opening row per partner')
      seen.add(partnerId)
      const date = /^\d{4}-\d{2}-\d{2}$/.test(String(r?.date ?? '')) ? String(r.date) : null
      clean.push({ partnerId, receivable, payable, date })
    }
    db.prepare('DELETE FROM OpeningPartner').run()
    const ins = db.prepare('INSERT INTO OpeningPartner(PartnerId,Receivable,Payable,Date) VALUES(?,?,?,?)')
    for (const c of clean) ins.run(c.partnerId, c.receivable, c.payable, c.date)
    writeAudit(db, user.Id, 'opening.save', '期初存草稿', `往来期初 ${clean.length} 行`)
    return { status: 204, json: null }
  })

  on('PUT', '/opening/date', 'm10.edit', ({ body, user }) => {
    const date = String(body?.date ?? '').trim()
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw fail(422, 'VALIDATION_FAILED', '期初日期格式不正确', 'Invalid opening date format')
    if (date > todayInTz(tzOf())) throw fail(422, 'VALIDATION_FAILED', '期初日期不能晚于今天', 'Opening date cannot be in the future')
    const os = openingStateOf()
    db.prepare('UPDATE OpeningState SET OpeningDate=?, RowVersion=RowVersion+1 WHERE Id=?').run(date, os.Id)
    writeAudit(db, user.Id, 'opening.date', `期初:${date}`, '修改期初日期')
    return { status: 204, json: null }
  })

  on('POST', '/opening/confirm', 'm10.edit', ({ body, user }) => {
    const os = openingStateOf()
    if (os.Status === 1) throw fail(409, 'OPENING_CONFIRMED', '期初已确认建账，不可再修改', 'Opening confirmed and locked')
    const stocks = db.prepare('SELECT * FROM OpeningStock').all()
    const partners = db.prepare('SELECT * FROM OpeningPartner').all()
    const accounts = db.prepare('SELECT * FROM SettlementAccount WHERE IsActive=1').all()
    const stockTotal = num2(stocks.reduce((s, x) => s + x.Amount, 0))
    const partnerNet = num2(partners.reduce((s, x) => s + x.Receivable - x.Payable, 0))
    const accountTotal = num2(accounts.reduce((s, x) => s + x.OpeningBalance, 0))
    const diff = num2(stockTotal + partnerNet - accountTotal)
    if (Math.abs(diff) > 0.01) {
      throw fail(422, 'OPENING_NOT_BALANCED', `试算不平，差额 ${dec2(Math.abs(diff))}，请检查库存、往来与账户期初`,
        `Trial balance off by ${dec2(Math.abs(diff))}`)
    }
    let openingDate = String(body?.openingDate ?? '').trim()
    if (openingDate === '') openingDate = todayInTz(tzOf())
    if (!/^\d{4}-\d{2}-\d{2}$/.test(openingDate)) throw fail(422, 'VALIDATION_FAILED', '建账日期格式不正确', 'Invalid opening date')
    if (openingDate > todayInTz(tzOf())) throw fail(422, 'VALIDATION_FAILED', '期初日期不能晚于今天', 'Opening date cannot be in the future')

    const upBalance = db.prepare(`INSERT INTO StockBalance(WarehouseId,MaterialId,Qty,Amount,RowVersion) VALUES(?,?,?,?,1)
        ON CONFLICT(WarehouseId, MaterialId) DO UPDATE SET Qty=Qty+excluded.Qty, Amount=Amount+excluded.Amount`)
      , insBatch = db.prepare('INSERT INTO StockBatch(WarehouseId,MaterialId,BatchNo,Qty,Amount,CreatedAt) VALUES(?,?,?,?,?,?)')
    for (const s of stocks) {
      if (!(s.Qty > 0)) continue
      upBalance.run(s.WarehouseId, s.MaterialId, s.Qty, s.Amount)
      const mat = db.prepare('SELECT * FROM Material WHERE Id=?').get(s.MaterialId)
      const batchNo = s.BatchNo && s.BatchNo !== '' ? s.BatchNo : (mat?.IsBatchManaged ? '期初' : null)
      if (batchNo) insBatch.run(s.WarehouseId, s.MaterialId, batchNo, s.Qty, s.Amount, nowIso())
    }
    db.prepare('UPDATE OpeningState SET Status=1, OpeningDate=?, ConfirmedAt=?, ConfirmedBy=?, RowVersion=RowVersion+1 WHERE Id=?')
      .run(openingDate, nowIso(), 'admin', os.Id)
    writeAudit(db, user.Id, 'opening.confirm', `期初:${openingDate}`, `库存 ${dec2(stockTotal)} + 往来净 ${dec2(partnerNet)} ＝ 账户 ${dec2(accountTotal)}`)
    return { status: 200, json: { openingDate, stockTotal, partnerNet, accountTotal } }
  })

  on('POST', '/opening/import-stocks', 'm10.edit', ({ files, user }) => {
    if (openingConfirmed()) throw fail(409, 'OPENING_CONFIRMED', '期初已确认建账，不可再修改', 'Opening confirmed and locked')
    const parsed = engine.parseImport(file => (files ?? []).find(f => f.name === 'file'), '物料编码', 4)
    if (parsed.error) return parsed.error
    const { rows } = parsed
    const errors = []
    let success = 0
    rows.forEach((r, i) => {
      const line = i + 2
      const mcode = r.get('物料编码')
      const wcode = r.get('仓库编码')
      const mat = mcode ? db.prepare('SELECT * FROM Material WHERE Code=?').get(mcode) : null
      const wh = wcode ? db.prepare('SELECT * FROM Warehouse WHERE Code=?').get(wcode) : null
      if (!mat) { errors.push({ line, message: `物料编码不存在：${mcode}` }); return }
      if (!wh) { errors.push({ line, message: `仓库编码不存在：${wcode}` }); return }
      const qty = num4(toNum(r.get('数量'), 0))
      if (!(qty > 0)) { errors.push({ line, message: '数量必须大于 0' }); return }
      const amount = round2(toNum(r.get('金额'), 0))
      if (amount < 0) { errors.push({ line, message: '金额不能为负' }); return }
      let batchNo = r.get('批次号') || null
      if ((!batchNo || batchNo === '') && mat.IsBatchManaged) batchNo = '期初'
      const date = /^\d{4}-\d{2}-\d{2}$/.test(r.get('日期')) ? r.get('日期') : null
      const ex = db.prepare('SELECT * FROM OpeningStock WHERE MaterialId=? AND WarehouseId=?').get(mat.Id, wh.Id)
      if (ex) db.prepare('UPDATE OpeningStock SET Qty=?, Amount=?, BatchNo=?, Date=? WHERE Id=?').run(qty, amount, batchNo, date, ex.Id)
      else db.prepare('INSERT INTO OpeningStock(MaterialId,WarehouseId,Qty,Amount,BatchNo,Date) VALUES(?,?,?,?,?,?)').run(mat.Id, wh.Id, qty, amount, batchNo, date)
      success++
    })
    return { status: 200, json: saveImportTask(db, user.Id, 'opening-stock', rows.length, success, errors) }
  })

  on('POST', '/opening/import-partners', 'm10.edit', ({ files, user }) => {
    if (openingConfirmed()) throw fail(409, 'OPENING_CONFIRMED', '期初已确认建账，不可再修改', 'Opening confirmed and locked')
    const parsed = engine.parseImport(file => (files ?? []).find(f => f.name === 'file'), '应收', 4)
    if (parsed.error) return parsed.error
    const { rows } = parsed
    const errors = []
    let success = 0
    rows.forEach((r, i) => {
      const line = i + 2
      const pcode = r.get('往来单位编码')
      const p = pcode ? db.prepare('SELECT * FROM Partner WHERE Code=?').get(pcode) : null
      if (!p) { errors.push({ line, message: `往来单位编码不存在：${pcode}` }); return }
      const receivable = round2(toNum(r.get('应收'), 0))
      const payable = round2(toNum(r.get('应付'), 0))
      if (receivable < 0 || payable < 0) { errors.push({ line, message: '应收应付不能为负' }); return }
      const date = /^\d{4}-\d{2}-\d{2}$/.test(r.get('日期')) ? r.get('日期') : null
      const ex = db.prepare('SELECT * FROM OpeningPartner WHERE PartnerId=?').get(p.Id)
      if (ex) db.prepare('UPDATE OpeningPartner SET Receivable=?, Payable=?, Date=? WHERE Id=?').run(receivable, payable, date, ex.Id)
      else db.prepare('INSERT INTO OpeningPartner(PartnerId,Receivable,Payable,Date) VALUES(?,?,?,?)').run(p.Id, receivable, payable, date)
      success++
    })
    return { status: 200, json: saveImportTask(db, user.Id, 'opening-partner', rows.length, success, errors) }
  })
}
