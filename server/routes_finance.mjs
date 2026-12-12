// 财务单据：收款 / 付款 / 转账 + 核销（退货负数行冲抵）+ 执行入账与冲回
import {
  fail, nowIso, todayInTz, dec2, round2, round4, nextBillNo, writeAudit
} from './util.mjs'

export function registerFinanceRoutes(on, db, engine) {
  const tzOf = () => engine.tzIana()
  const srcTypeFor = kind => (Number(kind) === 1 ? 2 : 1) // 收款→销售出库；付款→采购入库

  function settledStats(billId) {
    const rows = db.prepare('SELECT IFNULL(SUM(ABS(Amount)),0) n FROM Settlement WHERE BillId=?').get(billId)
    return rows.n
  }
  function openBillsOf(kind, partnerId) {
    const src = srcTypeFor(kind)
    const retType = src === 2 ? 6 : 5
    let bills = db.prepare(`SELECT * FROM Bill WHERE State=3 AND Type IN (?,?) ORDER BY BillDate, Id`).all(src, retType)
    if (partnerId) bills = bills.filter(b => b.PartnerId === Number(partnerId))
    const out = []
    for (const b of bills) {
      const signed = b.Type === retType ? -b.TotalAmount : b.TotalAmount
      const settled = settledStats(b.Id)
      const remaining = signed > 0 ? signed - settled : signed + settled
      if (Math.abs(remaining) <= 0.005) continue
      const p = b.PartnerId ? db.prepare('SELECT Name FROM Partner WHERE Id=?').get(b.PartnerId) : null
      out.push({
        id: b.Id, type: Number(kind), billNo: b.BillNo, billDate: b.BillDate,
        partnerName: p?.Name ?? null, totalAmount: dec2(signed),
        settled: dec2(settled), remaining: dec2(remaining)
      })
    }
    return out.sort((a, b) => (a.billDate + a.billNo).localeCompare(b.billDate + b.billNo))
  }

  on('GET', '/finance-bills/open-bills', 'fin.view', ({ q }) => {
    const kind = Number(q.get('type') ?? 0)
    if (kind !== 1 && kind !== 2) throw fail(422, 'VALIDATION_FAILED', '仅收付款支持核销', 'Only receipts and payments support allocation')
    return { status: 200, json: openBillsOf(kind, q.get('partnerId')) }
  })

  on('GET', '/finance-bills', 'fin.view', ({ q }) => {
    const type = Number(q.get('type') ?? 0)
    const state = q.get('state') === null || q.get('state') === '' ? null : Number(q.get('state'))
    const keyword = (q.get('keyword') ?? '').trim()
    const size = Math.min(200, Math.max(1, Number(q.get('size') ?? 15) || 15))
    const page = Math.max(1, Number(q.get('page') ?? 1) || 1)
    let rows = db.prepare('SELECT * FROM FinanceBill ORDER BY Id DESC').all()
    if (type) rows = rows.filter(r => r.Type === type)
    if (state !== null && Number.isFinite(state)) rows = rows.filter(r => r.State === state)
    if (keyword) rows = rows.filter(r => r.BillNo.includes(keyword))
    const items = rows.map(f => finSummary(f))
    return { status: 200, json: { total: items.length, items: items.slice((page - 1) * size, page * size) } }
  })

  function finSummary(f) {
    const p = f.PartnerId ? db.prepare('SELECT Name FROM Partner WHERE Id=?').get(f.PartnerId) : null
    const a = db.prepare('SELECT Name FROM SettlementAccount WHERE Id=?').get(f.AccountId)
    const toA = f.ToAccountId ? db.prepare('SELECT Name FROM SettlementAccount WHERE Id=?').get(f.ToAccountId) : null
    return {
      id: f.Id, billNo: f.BillNo, type: f.Type, state: f.State, billDate: f.BillDate,
      partnerName: p?.Name ?? null, accountName: a?.Name ?? '', toAccountName: toA?.Name ?? null,
      totalAmount: dec2(f.TotalAmount), discountAmount: dec2(f.DiscountAmount), actualAmount: dec2(f.ActualAmount)
    }
  }

  on('GET', '/finance-bills/:id(\\d+)', 'fin.view', ({ params }) => {
    const f = db.prepare('SELECT * FROM FinanceBill WHERE Id=?').get(Number(params.id))
    if (!f) throw fail(404, 'NOT_FOUND', '财务单据不存在', 'Finance bill not found')
    const allocations = db.prepare('SELECT * FROM FinanceAllocation WHERE FinanceBillId=? ORDER BY Id').all(f.Id)
    return {
      status: 200,
      json: {
        ...finSummary(f),
        remark: f.Remark ?? null, executedAt: f.ExecutedAt ?? null, rowVersion: f.RowVersion, createdBy: f.CreatedBy ?? null,
        allocations: allocations.map(a => {
          const src = db.prepare('SELECT BillNo FROM Bill WHERE Id=?').get(a.SourceBillId)
          return { sourceBillId: a.SourceBillId, sourceBillNo: src?.BillNo ?? String(a.SourceBillId), amount: dec2(a.Amount) }
        })
      }
    }
  })

  on('POST', '/finance-bills', 'fin.create', ({ body, user }) => {
    const type = Number(body?.type ?? 0)
    if (![1, 2, 3].includes(type)) throw fail(400, 'VALIDATION_FAILED', '单据类型无效', 'Invalid finance bill type')
    const date = /^\d{4}-\d{2}-\d{2}$/.test(String(body?.billDate ?? '')) ? String(body.billDate) : todayInTz(tzOf())
    const account = db.prepare('SELECT * FROM SettlementAccount WHERE Id=? AND IsActive=1').get(Number(body?.accountId) || 0)
    if (!account) throw fail(422, 'VALIDATION_FAILED', '账户不存在或已停用', 'Account missing or inactive')
    const isTransfer = type === 3
    let partnerId = null
    if (!isTransfer) {
      partnerId = Number(body?.partnerId ?? 0) || null
      if (!partnerId || !db.prepare('SELECT Id FROM Partner WHERE Id=?').get(partnerId)) {
        throw fail(422, 'VALIDATION_FAILED', '往来单位必填', 'Partner is required')
      }
    }
    let toAccountId = null
    if (isTransfer) {
      toAccountId = Number(body?.toAccountId ?? 0) || null
      const toAcc = toAccountId ? db.prepare('SELECT * FROM SettlementAccount WHERE Id=? AND IsActive=1').get(toAccountId) : null
      if (!toAcc) throw fail(422, 'VALIDATION_FAILED', '转入账户不存在或已停用', 'Target account missing or inactive')
      if (toAcc.Id === account.Id) throw fail(422, 'VALIDATION_FAILED', '转出与转入账户不能相同', 'Accounts must differ')
    }
    const totalAmount = round2(Number(body?.totalAmount ?? 0))
    if (!(totalAmount > 0)) throw fail(422, 'VALIDATION_FAILED', '合计金额必须大于 0', 'Total amount must be greater than 0')
    let discountAmount = 0
    if (!isTransfer) {
      discountAmount = round2(Number(body?.discountAmount ?? 0))
      if (discountAmount < 0) throw fail(422, 'VALIDATION_FAILED', '优惠金额不能为负', 'Discount cannot be negative')
      if (discountAmount > totalAmount) throw fail(422, 'VALIDATION_FAILED', '优惠金额不能大于合计金额', 'Discount exceeds total')
    }
    const actualAmount = round2(Math.max(0, totalAmount - discountAmount))
    const allocations = Array.isArray(body?.allocations) ? body.allocations : []
    if (isTransfer && allocations.length > 0) throw fail(422, 'VALIDATION_FAILED', '转账单不能核销上游单据', 'Transfers cannot allocate')
    const seen = new Set()
    let sum = 0
    const clean = []
    for (const a of allocations) {
      const sourceBillId = Number(a?.sourceBillId ?? 0)
      const amount = round2(Number(a?.amount ?? 0))
      if (!sourceBillId) throw fail(422, 'VALIDATION_FAILED', '上游单据必填', 'Source bill required')
      if (!(amount > 0)) throw fail(422, 'VALIDATION_FAILED', '核销金额必须大于 0', 'Allocation must be greater than 0')
      if (seen.has(sourceBillId)) throw fail(422, 'VALIDATION_FAILED', '同一上游单据不能重复核销', 'Duplicate source bill')
      seen.add(sourceBillId)
      const src = db.prepare('SELECT * FROM Bill WHERE Id=?').get(sourceBillId)
      if (!src) throw fail(422, 'VALIDATION_FAILED', '上游单据不存在', 'Source bill not found')
      const expected = srcTypeFor(type)
      const isReturn = src.Type === 6 || src.Type === 5
      if (src.State !== 3 || (src.Type !== expected && !isReturn)) {
        throw fail(422, 'VALIDATION_FAILED', '只能核销已执行且类型匹配的上游单据', 'Source must be executed with matching type')
      }
      if (src.PartnerId !== partnerId) throw fail(422, 'VALIDATION_FAILED', '上游单据与往来单位不一致', 'Partner mismatch')
      const signed = isReturn ? -src.TotalAmount : src.TotalAmount
      const settled = settledStats(src.Id)
      const remaining = signed > 0 ? signed - settled : signed + settled
      const credit = isReturn ? -remaining : remaining
      if (amount > credit + 0.001) {
        throw fail(409, 'OVER_SETTLED', isReturn
          ? `退货 ${src.BillNo} 可冲抵 ${dec2(credit)}，本次核销 ${dec2(amount)}`
          : `上游 ${src.BillNo} 剩余未结 ${dec2(remaining)}，本次核销 ${dec2(amount)}`,
          `Source ${src.BillNo} remaining ${dec2(remaining)} < ${dec2(amount)}`)
      }
      sum += amount
      clean.push({ sourceBillId, amount })
    }
    if (sum > totalAmount + 0.001) throw fail(422, 'VALIDATION_FAILED', '核销合计不能超过合计金额', 'Allocations exceed total')
    const billNo = nextBillNo(db, 'FIN', date.slice(0, 7).replace('-', ''))
    const info = db.prepare(`INSERT INTO FinanceBill(BillNo,Type,State,BillDate,PartnerId,AccountId,ToAccountId,CreatedBy,TotalAmount,DiscountAmount,ActualAmount,Remark,RowVersion,CreatedAt)
      VALUES(?,?,0,?,?,?,?,?,?,?,?,?,1,?)`).run(
      billNo, type, date, partnerId, account.Id, toAccountId, user?.userName ?? 'admin',
      totalAmount, discountAmount, actualAmount, body?.remark ? String(body.remark) : null, nowIso())
    const id = Number(info.lastInsertRowid)
    const ins = db.prepare('INSERT INTO FinanceAllocation(FinanceBillId,SourceBillId,Amount) VALUES(?,?,?)')
    for (const a of clean) ins.run(id, a.sourceBillId, a.amount)
    const created = db.prepare('SELECT * FROM FinanceBill WHERE Id=?').get(id)
    return { status: 201, json: finSummary(created) }
  })

  on('PUT', '/finance-bills/:id(\\d+)', 'fin.create', ({ params, body, user }) => {
    const f = db.prepare('SELECT * FROM FinanceBill WHERE Id=?').get(Number(params.id))
    if (!f) throw fail(404, 'NOT_FOUND', '财务单据不存在', 'Finance bill not found')
    if (f.State !== 0) throw fail(409, 'STATE_CONFLICT', '只有草稿单可以修改', 'Only draft finance bills can be edited')
    const type = f.Type
    if (body?.type !== undefined && Number(body.type) !== type) throw fail(422, 'VALIDATION_FAILED', '单据类型不可修改', 'Finance bill type is immutable')
    const date = /^\d{4}-\d{2}-\d{2}$/.test(String(body?.billDate ?? '')) ? String(body.billDate) : f.BillDate
    const account = db.prepare('SELECT * FROM SettlementAccount WHERE Id=? AND IsActive=1').get(Number(body?.accountId) || 0)
    if (!account) throw fail(422, 'VALIDATION_FAILED', '账户不存在或已停用', 'Account missing or inactive')
    const isTransfer = type === 3
    let partnerId = null
    if (!isTransfer) {
      partnerId = Number(body?.partnerId ?? 0) || null
      if (!partnerId || !db.prepare('SELECT Id FROM Partner WHERE Id=?').get(partnerId)) {
        throw fail(422, 'VALIDATION_FAILED', '往来单位必填', 'Partner is required')
      }
    }
    let toAccountId = null
    if (isTransfer) {
      toAccountId = Number(body?.toAccountId ?? 0) || null
      const toAcc = toAccountId ? db.prepare('SELECT * FROM SettlementAccount WHERE Id=? AND IsActive=1').get(toAccountId) : null
      if (!toAcc) throw fail(422, 'VALIDATION_FAILED', '转入账户不存在或已停用', 'Target account missing or inactive')
      if (toAcc.Id === account.Id) throw fail(422, 'VALIDATION_FAILED', '转出与转入账户不能相同', 'Accounts must differ')
    }
    const totalAmount = round2(Number(body?.totalAmount ?? 0))
    if (!(totalAmount > 0)) throw fail(422, 'VALIDATION_FAILED', '合计金额必须大于 0', 'Total amount must be greater than 0')
    let discountAmount = 0
    if (!isTransfer) {
      discountAmount = round2(Number(body?.discountAmount ?? 0))
      if (discountAmount < 0) throw fail(422, 'VALIDATION_FAILED', '优惠金额不能为负', 'Discount cannot be negative')
      if (discountAmount > totalAmount) throw fail(422, 'VALIDATION_FAILED', '优惠金额不能大于合计金额', 'Discount exceeds total')
    }
    const actualAmount = round2(Math.max(0, totalAmount - discountAmount))
    const allocations = Array.isArray(body?.allocations) ? body.allocations : []
    if (isTransfer && allocations.length > 0) throw fail(422, 'VALIDATION_FAILED', '转账单不能核销上游单据', 'Transfers cannot allocate')
    const seen = new Set()
    const clean = []
    for (const a of allocations) {
      const sourceBillId = Number(a?.sourceBillId ?? 0)
      const amount = round2(Number(a?.amount ?? 0))
      if (!sourceBillId) throw fail(422, 'VALIDATION_FAILED', '上游单据必填', 'Source bill required')
      if (!(amount > 0)) throw fail(422, 'VALIDATION_FAILED', '核销金额必须大于 0', 'Allocation must be greater than 0')
      if (seen.has(sourceBillId)) throw fail(422, 'VALIDATION_FAILED', '同一上游单据不能重复核销', 'Duplicate source bill')
      seen.add(sourceBillId)
      const src = db.prepare('SELECT * FROM Bill WHERE Id=?').get(sourceBillId)
      if (!src) throw fail(422, 'VALIDATION_FAILED', '上游单据不存在', 'Source bill not found')
      const expected = srcTypeFor(type)
      const isReturn = src.Type === 6 || src.Type === 5
      if (src.State !== 3 || (src.Type !== expected && !isReturn)) {
        throw fail(422, 'VALIDATION_FAILED', '只能核销已执行且类型匹配的上游单据', 'Source must be executed with matching type')
      }
      if (src.PartnerId !== partnerId) throw fail(422, 'VALIDATION_FAILED', '上游单据与往来单位不一致', 'Partner mismatch')
      clean.push({ sourceBillId, amount })
    }
    db.prepare('UPDATE FinanceBill SET BillDate=?, PartnerId=?, AccountId=?, ToAccountId=?, TotalAmount=?, DiscountAmount=?, ActualAmount=?, Remark=?, RowVersion=RowVersion+1 WHERE Id=?')
      .run(date, partnerId, account.Id, toAccountId, totalAmount, discountAmount, actualAmount, body?.remark ? String(body.remark) : null, f.Id)
    db.prepare('DELETE FROM FinanceAllocation WHERE FinanceBillId=?').run(f.Id)
    const ins = db.prepare('INSERT INTO FinanceAllocation(FinanceBillId,SourceBillId,Amount) VALUES(?,?,?)')
    for (const a of clean) ins.run(f.Id, a.sourceBillId, a.amount)
    writeAudit(db, user.Id, 'finance.update', `财务单据:${f.BillNo}`, '修改草稿')
    const after = db.prepare('SELECT * FROM FinanceBill WHERE Id=?').get(f.Id)
    return { status: 200, json: finSummary(after) }
  })

  const ACTION_CODE = { submit: 'fin.create', approve: 'fin.approve', execute: 'fin.execute', reverse: 'fin.reverse', withdraw: 'fin.create', void: 'fin.create' }
  on('POST', '/finance-bills/:id/:action', null, ctx => {
    const { params, user, lang } = ctx
    const action = String(params.action)
    const code = ACTION_CODE[action]
    if (!code) throw fail(404, 'NOT_FOUND', '未知操作', 'Unknown action')
    engine.requirePerm(ctx, code)
    const f = db.prepare('SELECT * FROM FinanceBill WHERE Id=?').get(Number(params.id))
    if (!f) throw fail(404, 'NOT_FOUND', '财务单据不存在', 'Finance bill not found')
    const flow = { 0: { submit: 1, void: 9, withdraw: 0 }, 1: { approve: 2, void: 9 }, 2: { execute: 3, unapprove: 1 }, 3: { reverse: 2 } }
    const target = flow[f.State]?.[action]
    if (target === undefined) {
      const names = { 0: '草稿', 1: '已提交', 2: '已审核', 3: '已执行' }
      throw fail(409, 'STATE_CONFLICT', `状态 ${names[f.State] ?? f.State} 不允许执行 ${action}`, `State ${f.State} does not allow ${action}`)
    }
    if (action === 'approve' || action === 'execute' || action === 'reverse') assertPeriodOpen(f.BillDate)
    if (action === 'execute') executeFinance(f)
    else if (action === 'reverse') {
      db.prepare('DELETE FROM Settlement WHERE FinanceBillId=?').run(f.Id)
    }
    db.prepare('UPDATE FinanceBill SET State=?, ExecutedAt=?, RowVersion=RowVersion+1 WHERE Id=?')
      .run(action === 'execute' ? 3 : target, action === 'execute' ? nowIso() : null, f.Id)
    const names = { submit: '提交', approve: '审核', execute: '执行入账', reverse: '冲回', withdraw: '撤回', void: '作废', unapprove: '反审核' }
    writeAudit(db, user.Id, `finance.${action}`, `财务单据:${f.BillNo}`, names[action] ?? action)
    const after = db.prepare('SELECT * FROM FinanceBill WHERE Id=?').get(f.Id)
    return { status: 200, json: finSummary(after) }
  })

  function assertPeriodOpen(date) {
    const period = String(date ?? '').slice(0, 7).replace('-', '')
    const p = db.prepare('SELECT * FROM StockPeriod WHERE Period=?').get(period)
    if (p?.IsClosed) throw fail(409, 'PERIOD_CLOSED', `期间 ${period.slice(0, 4)}-${period.slice(4)} 已结账`, `Period ${period} is closed`)
  }

  function executeFinance(f) {
    const allocations = db.prepare('SELECT * FROM FinanceAllocation WHERE FinanceBillId=?').all(f.Id)
    const ins = db.prepare('INSERT INTO Settlement(BillId,FinanceBillId,Amount,SettledAt) VALUES(?,?,?,?)')
    for (const a of allocations) {
      const src = db.prepare('SELECT * FROM Bill WHERE Id=?').get(a.SourceBillId)
      if (!src) throw fail(422, 'VALIDATION_FAILED', '上游单据不存在', 'Source bill not found')
      const expected = srcTypeFor(f.Type)
      const isReturn = src.Type === 6 || src.Type === 5
      if (src.State !== 3 || (src.Type !== expected && !isReturn)) {
        throw fail(422, 'VALIDATION_FAILED', '只能核销已执行且类型匹配的上游单据', 'Source must be executed with matching type')
      }
      if (f.PartnerId && src.PartnerId !== f.PartnerId) throw fail(422, 'VALIDATION_FAILED', '上游单据与往来单位不一致', 'Partner mismatch')
      const signed = isReturn ? -src.TotalAmount : src.TotalAmount
      const settled = settledStats(src.Id)
      const remaining = signed > 0 ? signed - settled : signed + settled
      const amount = isReturn ? -Math.abs(a.Amount) : a.Amount
      if (signed > 0 && amount > remaining + 0.001) {
        throw fail(409, 'OVER_SETTLED', `上游 ${src.BillNo} 剩余未结 ${dec2(remaining)}，无法核销 ${dec2(amount)}`,
          `Source ${src.BillNo} remaining ${dec2(remaining)}`)
      }
      if (isReturn && Math.abs(amount) > -remaining + 0.001) {
        throw fail(409, 'OVER_SETTLED', `退货 ${src.BillNo} 可冲抵 ${dec2(-remaining)}，无法冲抵 ${dec2(-amount)}`,
          `Return ${src.BillNo} credit ${dec2(-remaining)}`)
      }
      ins.run(src.Id, f.Id, amount, nowIso())
    }
  }

  on('GET', '/finance-bills/export', 'fin.view', ({ q }) => {
    const type = Number(q.get('type') ?? 0)
    let rows = db.prepare('SELECT * FROM FinanceBill ORDER BY Id DESC LIMIT 5000').all()
    if (type) rows = rows.filter(r => r.Type === type)
    const names = { 1: '收款', 2: '付款', 3: '转账' }
    const states = { 0: '草稿', 1: '已提交', 2: '已审核', 3: '已执行' }
    const sheet = [['单号', '日期', '类型', '状态', '往来单位', '账户', '转入账户', '合计', '优惠', '实际']]
    for (const f of rows) {
      const s = finSummary(f)
      sheet.push([f.BillNo, f.BillDate, names[f.Type] ?? f.Type, states[f.State] ?? f.State,
        s.partnerName ?? '', s.accountName, s.toAccountName ?? '', s.totalAmount, s.discountAmount, s.actualAmount])
    }
    return { status: 200, raw: engine.xlsxBuild([{ name: '财务单据清单', rows: sheet }]), contentType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', filename: `财务单据清单-${todayInTz(tzOf()).replace(/-/g, '')}.xlsx` }
  })

  on('POST', '/finance-bills/import', 'fin.create', ({ files, user }) => {
    const parsed = engine.parseImport(file => (files ?? []).find(f => f.name === 'file'), '合计', 4)
    if (parsed.error) return parsed.error
    const { rows } = parsed
    const errors = []
    let success = 0
    for (let i = 0; i < rows.length; i++) {
      const line = i + 2
      const r = rows[i]
      try {
        const typeText = r.get('类型')
        const type = typeText === '付款' ? 2 : typeText === '转账' ? 3 : 1
        const date = /^\d{4}-\d{2}-\d{2}$/.test(r.get('日期')) ? r.get('日期') : todayInTz(tzOf())
        const acc = db.prepare('SELECT * FROM SettlementAccount WHERE UPPER(Code)=UPPER(?)').get(r.get('账户编码'))
        if (!acc) throw fail(422, 'VALIDATION_FAILED', `账户编码不存在：${r.get('账户编码')}`, 'Account code not found')
        let toAcc = null
        if (type === 3) {
          toAcc = db.prepare('SELECT * FROM SettlementAccount WHERE UPPER(Code)=UPPER(?)').get(r.get('转入账户编码'))
          if (!toAcc) throw fail(422, 'VALIDATION_FAILED', `转入账户编码不存在：${r.get('转入账户编码')}`, 'Target account not found')
        }
        let partnerId = null
        const pcode = r.get('往来单位编码')
        if (pcode) {
          const p = db.prepare('SELECT * FROM Partner WHERE Code=?').get(pcode)
          if (p) partnerId = p.Id
        }
        const total = round2(Number(r.get('合计') || 0))
        if (!(total > 0)) throw fail(422, 'VALIDATION_FAILED', '合计金额必须大于 0', 'Total must be greater than 0')
        const discount = round2(Number(r.get('优惠') || 0))
        let actual = r.get('实际') !== '' && r.get('实际') !== undefined ? round2(Number(r.get('实际') || 0)) : round2(total - discount)
        if (!(actual > 0)) throw fail(422, 'VALIDATION_FAILED', '实际金额必须大于 0', 'Actual must be greater than 0')
        if (type !== 3 && !partnerId) throw fail(422, 'VALIDATION_FAILED', '往来单位必填', 'Partner is required')
        const billNo = nextBillNo(db, type === 1 ? 'SK' : type === 2 ? 'FK' : 'ZZ', date.slice(0, 7).replace('-', ''))
        db.prepare(`INSERT INTO FinanceBill(BillNo,Type,State,BillDate,PartnerId,AccountId,ToAccountId,CreatedBy,TotalAmount,DiscountAmount,ActualAmount,Remark,RowVersion,CreatedAt)
          VALUES(?,?,0,?,?,?,?,?,?,?,?,?,?,1)`).run(billNo, type, date, partnerId, acc.Id, toAcc?.Id ?? null, 'import', total, discount, actual, r.get('备注') || null, nowIso())
        success++
      } catch (e) {
        if (e?.status === 422 && /往来单位必填/.test(e.message)) {
          // 与原实现一致：该错误不在逐行 catch 范围内，整批中断
          throw e
        }
        errors.push({ line, message: e?.message ?? String(e) })
      }
    }
    return { status: 200, json: engine.saveImportTask(user.Id, 'finance', rows.length, success, errors) }
  })
}
