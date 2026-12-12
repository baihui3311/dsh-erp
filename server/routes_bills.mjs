// 单据引擎：七类单据状态机、执行记账（移动加权 + 批次 FIFO）、冲回、库存查询、导入导出
import {
  fail, nowIso, todayInTz, dec2, dec4, qty, num2, num4, round2, round4, toNum,
  nextBillNo, nextBatchNo, writeAudit
} from './util.mjs'

export const TYPE_PREFIX = { 1: 'PI', 2: 'SO', 3: 'DB', 4: 'PD', 5: 'PR', 6: 'SR', 9: 'PO' }
export const TYPE_NAMES = { 1: '采购入库', 2: '销售出库', 3: '库存调拨', 4: '库存盘点', 5: '采购退货', 6: '销售退货', 9: '采购订单' }

// 状态机：state → action → target（采购订单类型覆盖见 maybeTarget）
export function transition(state, action, type) {
  const map = {
    0: { submit: 1, void: 9 },
    1: { withdraw: 0, reject: 0, approve: 2, void: 9 },
    2: { unapprove: 1, execute: 3, close: 4 },
    3: { reverse: 2, close: 4 },
    4: { reopen: 3 }
  }
  const t = map[state]?.[action]
  if (t === undefined) {
    const names = { 0: '草稿', 1: '已提交', 2: '已审核', 3: '已执行', 4: '已关闭', 8: '已冲销', 9: '已作废' }
    throw fail(409, 'STATE_CONFLICT', `状态 ${names[state] ?? state} 不允许执行 ${action}`, `State ${state} does not allow ${action}`)
  }
  if (type === 9) {
    if (action === 'close' && state === 2) return 4
    if (action === 'reopen' && state === 4) return 2
    if (action === 'execute') throw fail(422, 'NOT_SUPPORTED', '采购订单不执行出入库，请通过采购入库单收货', 'Purchase orders are fulfilled by purchase inbound bills')
  }
  if (action === 'close' && state === 2 && type !== 9) {
    throw fail(409, 'STATE_CONFLICT', '状态 已审核 不允许执行 close', 'Approved state does not allow close')
  }
  return t
}

export function registerBillRoutes(on, db, engine) {
  const tzOf = () => engine.tzIana()
  const seeCost = () => engine.canSeeCost()

  const getBalance = (wh, mat) => db.prepare('SELECT * FROM StockBalance WHERE WarehouseId=? AND MaterialId=?').get(wh, mat)
    ?? { WarehouseId: wh, MaterialId: mat, Qty: 0, Amount: 0 }
  const avgCost = (wh, mat) => {
    const b = getBalance(wh, mat)
    return b.Qty > 0 ? b.Amount / b.Qty : 0
  }
  const moveBalance = (wh, mat, dQty, dAmount) => {
    db.prepare(`INSERT INTO StockBalance(WarehouseId,MaterialId,Qty,Amount,RowVersion) VALUES(?,?,?,?,1)
      ON CONFLICT(WarehouseId, MaterialId) DO UPDATE SET Qty=Qty+excluded.Qty, Amount=Amount+excluded.Amount, RowVersion=RowVersion+1`)
      .run(wh, mat, dQty, dAmount)
  }
  const batchAdd = (wh, mat, batchNo, dQty, dAmount) => {
    if (!batchNo) return
    const row = db.prepare('SELECT * FROM StockBatch WHERE WarehouseId=? AND MaterialId=? AND BatchNo=?').get(wh, mat, batchNo)
    if (row) db.prepare('UPDATE StockBatch SET Qty=Qty+?, Amount=Amount+?, RowVersion=RowVersion+1 WHERE Id=?').run(dQty, dAmount, row.Id)
    else db.prepare('INSERT INTO StockBatch(WarehouseId,MaterialId,BatchNo,Qty,Amount,CreatedAt) VALUES(?,?,?,?,?,?)')
      .run(wh, mat, batchNo, dQty, dAmount, nowIso())
  }
  // FIFO 取数：按批次创建时间 + Id 顺序；不足返回 shortage
  function fifoTake(wh, mat, need, matName) {
    const rows = db.prepare(`SELECT * FROM StockBatch WHERE WarehouseId=? AND MaterialId=? AND Qty>0.0001 ORDER BY CreatedAt, Id`).all(wh, mat)
    let remain = need
    const takes = []
    let cost = 0
    for (const b of rows) {
      if (remain <= 0.0001) break
      const take = Math.min(b.Qty, remain)
      const avg = b.Qty > 0 ? b.Amount / b.Qty : 0
      takes.push({ id: b.Id, batchNo: b.BatchNo, qty: take, avg, amount: take * avg })
      cost += take * avg
      remain -= take
    }
    if (remain > 0.0001) {
      throw fail(409, 'STOCK_INSUFFICIENT', `批次库存不足（物料 ${matName ?? mat}，差 ${qty(remain)}）`,
        `Insufficient batch stock (material ${matName ?? mat}, short ${qty(remain)})`)
    }
    return { takes, cost }
  }
  // 指定批次扣减（出库类单据在库存中选择批次时使用）
  function takeFromBatch(wh, mat, batchNo, need, matName) {
    const b = db.prepare('SELECT * FROM StockBatch WHERE WarehouseId=? AND MaterialId=? AND BatchNo=? AND Qty>0.0001').get(wh, mat, batchNo)
    if (!b) throw fail(422, 'BATCH_NOT_FOUND', `库存中不存在批次 ${batchNo}（物料 ${matName ?? mat}）`, 'Batch not found in stock')
    if (b.Qty + 0.0001 < need) {
      throw fail(409, 'STOCK_INSUFFICIENT', `批次 ${batchNo} 库存不足（剩余 ${qty(b.Qty)}，需要 ${qty(need)}）`,
        `Insufficient stock in batch ${batchNo}`)
    }
    const avg = b.Qty > 0 ? b.Amount / b.Qty : 0
    return { takes: [{ id: b.Id, batchNo: b.BatchNo, qty: need, avg, amount: need * avg }], cost: need * avg }
  }
  const fifoConsume = (wh, mat, take) => {
    for (const t of take.takes) {
      db.prepare('UPDATE StockBatch SET Qty=Qty-?, Amount=Amount-?, RowVersion=RowVersion+1 WHERE Id=?').run(t.qty, t.amount, t.id)
    }
  }
  function ledgerRow(bill, wh, mat, batchNo, direction, q, amount, unitCost, reversalOf = null, occurredAt = null) {
    db.prepare(`INSERT INTO StockLedger(WarehouseId,MaterialId,BillId,BillNo,BatchNo,Direction,Qty,Amount,UnitCost,OccurredAt,ReversalOfId)
      VALUES(?,?,?,?,?,?,?,?,?,?,?)`).run(wh, mat, bill.Id, bill.BillNo, batchNo ?? null, direction, q, round2(amount), round4(unitCost), occurredAt ?? nowIso(), reversalOf)
  }
  function assertPeriodOpen(date) {
    const period = String(date ?? '').slice(0, 7).replace('-', '')
    const p = db.prepare('SELECT * FROM StockPeriod WHERE Period=?').get(period)
    if (p?.IsClosed) throw fail(409, 'PERIOD_CLOSED', `期间 ${period.slice(0, 4)}-${period.slice(4)} 已结账`, `Period ${period} is closed`)
  }
  const matName = id => db.prepare('SELECT Name FROM Material WHERE Id=?').get(id)?.Name ?? String(id)
  const isBatchManaged = id => !!db.prepare('SELECT IsBatchManaged FROM Material WHERE Id=?').get(id)?.IsBatchManaged

  function sumLines(billId) {
    return db.prepare('SELECT IFNULL(SUM(Amount),0) n FROM BillLine WHERE BillId=?').get(billId).n
  }
  function assertNoEmptyOrDup(billId) {
    const lines = db.prepare('SELECT * FROM BillLine WHERE BillId=?').all(billId)
    if (lines.length === 0) throw fail(422, 'VALIDATION_FAILED', '分录不能为空', 'Lines cannot be empty')
    const seen = new Set()
    for (const l of lines) {
      const key = `${l.MaterialId}:${l.BatchNo ?? ''}`
      if (seen.has(key)) throw fail(422, 'VALIDATION_FAILED', '同一物料同一批次不能重复行', 'Duplicate line for same material and batch')
      seen.add(key)
    }
  }
  function partnerCreditOk(partnerId, addAmount) {
    const p = db.prepare('SELECT * FROM Partner WHERE Id=?').get(partnerId)
    if (!p || !(p.CreditLimit > 0)) return
    const occupied = Math.max(0, engine.partnerReceivable(partnerId))
    if (occupied + addAmount > p.CreditLimit + 0.001) {
      throw fail(409, 'CREDIT_EXCEEDED',
        `信用额度不足：额度 ${dec2(p.CreditLimit)}，已占用 ${dec2(occupied)}，本单 ${dec2(addAmount)}`,
        `Credit limit exceeded: limit ${dec2(p.CreditLimit)}, occupied ${dec2(occupied)}, this bill ${dec2(addAmount)}`)
    }
  }

  // ---- 执行：按类型记账 ----
  function executeBill(bill, user) {
    const lines = db.prepare('SELECT * FROM BillLine WHERE BillId=? ORDER BY Id').all(bill.Id)
    assertPeriodOpen(bill.BillDate)
    if (bill.Type === 9) throw fail(422, 'NOT_SUPPORTED', '采购订单不执行出入库，请通过采购入库单收货', 'Purchase orders are fulfilled by inbound bills')
    for (const l of lines) {
      const mat = db.prepare('SELECT * FROM Material WHERE Id=?').get(l.MaterialId)
      if (!mat) throw fail(422, 'VALIDATION_FAILED', `物料不存在：${l.MaterialId}`, 'Material not found')
      if ((bill.Type === 1 || bill.Type === 6) && !(l.Price > 0)) {
        throw fail(422, 'VALIDATION_FAILED', '入库类单据单价必须大于 0', 'Inbound unit price must be greater than 0')
      }
      if ((bill.Type === 1 || bill.Type === 6) && mat.IsBatchManaged && !(l.BatchNo ?? '').trim()) {
        l.BatchNo = nextBatchNo(db, bill.BillDate)
        db.prepare('UPDATE BillLine SET BatchNo=? WHERE Id=?').run(l.BatchNo, l.Id)
      }
    }
    if (bill.Type === 2 && bill.PartnerId) partnerCreditOk(bill.PartnerId, bill.TotalAmount)

    for (const l of lines) {
      const wh = bill.WarehouseId
      if (bill.Type === 1) {
        moveBalance(wh, l.MaterialId, l.Qty, l.Amount)
        const avg = avgCost(wh, l.MaterialId)
        batchAdd(wh, l.MaterialId, l.BatchNo, l.Qty, l.Amount)
        ledgerRow(bill, wh, l.MaterialId, l.BatchNo, 1, l.Qty, l.Amount, avg)
        db.prepare('UPDATE BillLine SET CostAmount=? WHERE Id=?').run(round2(l.Amount), l.Id)
      } else if (bill.Type === 6) {
        const avg = avgCost(wh, l.MaterialId)
        const amount = avg > 0 ? round2(l.Qty * avg) : round2(l.Qty * l.Price)
        moveBalance(wh, l.MaterialId, l.Qty, amount)
        batchAdd(wh, l.MaterialId, l.BatchNo, l.Qty, amount)
        ledgerRow(bill, wh, l.MaterialId, l.BatchNo, 1, l.Qty, amount, amount / l.Qty)
        db.prepare('UPDATE BillLine SET CostAmount=? WHERE Id=?').run(amount, l.Id)
      } else if (bill.Type === 2 || bill.Type === 5) {
        if (isBatchManaged(l.MaterialId)) {
          const chosen = (l.BatchNo ?? '').trim()
          const take = chosen ? takeFromBatch(wh, l.MaterialId, chosen, l.Qty, matName(l.MaterialId)) : fifoTake(wh, l.MaterialId, l.Qty, matName(l.MaterialId))
          fifoConsume(wh, l.MaterialId, take)
          moveBalance(wh, l.MaterialId, -l.Qty, -take.cost)
          for (const t of take.takes) ledgerRow(bill, wh, l.MaterialId, t.batchNo, -1, t.qty, t.amount, t.avg)
          db.prepare('UPDATE BillLine SET CostAmount=? WHERE Id=?').run(round2(take.cost), l.Id)
        } else {
          const avg = avgCost(wh, l.MaterialId)
          const cost = round2(l.Qty * avg)
          moveBalance(wh, l.MaterialId, -l.Qty, -cost)
          ledgerRow(bill, wh, l.MaterialId, null, -1, l.Qty, cost, avg)
          db.prepare('UPDATE BillLine SET CostAmount=? WHERE Id=?').run(cost, l.Id)
        }
      } else if (bill.Type === 3) {
        const toWh = bill.ToWarehouseId
        if (isBatchManaged(l.MaterialId)) {
          const chosen = (l.BatchNo ?? '').trim()
          const take = chosen ? takeFromBatch(wh, l.MaterialId, chosen, l.Qty, matName(l.MaterialId)) : fifoTake(wh, l.MaterialId, l.Qty, matName(l.MaterialId))
          fifoConsume(wh, l.MaterialId, take)
          moveBalance(wh, l.MaterialId, -l.Qty, -take.cost)
          moveBalance(toWh, l.MaterialId, l.Qty, take.cost)
          for (const t of take.takes) {
            batchAdd(toWh, l.MaterialId, chosen || t.batchNo, t.qty, t.amount)
            ledgerRow(bill, wh, l.MaterialId, t.batchNo, -1, t.qty, t.amount, t.avg)
            ledgerRow(bill, toWh, l.MaterialId, chosen || t.batchNo, 1, t.qty, t.amount, t.avg)
          }
          db.prepare('UPDATE BillLine SET CostAmount=? WHERE Id=?').run(round2(take.cost), l.Id)
        } else {
          const avg = avgCost(wh, l.MaterialId)
          const cost = round2(l.Qty * avg)
          moveBalance(wh, l.MaterialId, -l.Qty, -cost)
          moveBalance(toWh, l.MaterialId, l.Qty, cost)
          ledgerRow(bill, wh, l.MaterialId, null, -1, l.Qty, cost, avg)
          ledgerRow(bill, toWh, l.MaterialId, null, 1, l.Qty, cost, avg)
          db.prepare('UPDATE BillLine SET CostAmount=? WHERE Id=?').run(cost, l.Id)
        }
      } else if (bill.Type === 4) {
        const before = getBalance(wh, l.MaterialId)
        const diff = round4(l.Qty - before.Qty)
        db.prepare('UPDATE BillLine SET BookQty=? WHERE Id=?').run(before.Qty, l.Id)
        const avg = before.Qty > 0 ? before.Amount / before.Qty : l.Price
        if (diff > 0) {
          const amount = round2(diff * avg)
          moveBalance(wh, l.MaterialId, diff, amount)
          ledgerRow(bill, wh, l.MaterialId, l.BatchNo, 1, diff, amount, avg)
          db.prepare('UPDATE BillLine SET CostAmount=? WHERE Id=?').run(amount, l.Id)
        } else if (diff < 0) {
          const amount = round2(-diff * avg)
          moveBalance(wh, l.MaterialId, diff, -amount)
          ledgerRow(bill, wh, l.MaterialId, l.BatchNo, -1, -diff, amount, avg)
          db.prepare('UPDATE BillLine SET CostAmount=? WHERE Id=?').run(amount, l.Id)
        } else {
          db.prepare('UPDATE BillLine SET CostAmount=0 WHERE Id=?').run(l.Id)
        }
      }
    }
    // 采购入库回写订单已收量；收满自动关闭
    if (bill.Type === 1 && bill.SourceBillId) {
      for (const l of lines) {
        const poLine = db.prepare('SELECT * FROM BillLine WHERE BillId=? AND MaterialId=?').get(bill.SourceBillId, l.MaterialId)
        if (poLine) db.prepare('UPDATE BillLine SET ReceivedQty=ReceivedQty+? WHERE Id=?').run(l.Qty, poLine.Id)
      }
      const po = db.prepare('SELECT * FROM Bill WHERE Id=?').get(bill.SourceBillId)
      if (po && po.State === 2) {
        const pl = db.prepare('SELECT * FROM BillLine WHERE BillId=?').all(po.Id)
        if (pl.every(x => x.ReceivedQty >= x.Qty - 0.0001)) {
          db.prepare('UPDATE Bill SET State=4 WHERE Id=?').run(po.Id)
        }
      }
    }
    db.prepare('UPDATE Bill SET State=3, ExecutedAt=?, RowVersion=RowVersion+1 WHERE Id=?').run(nowIso(), bill.Id)
  }

  // ---- 冲回：按原流水逆向回滚（五道阻断） ----
  function reverseBill(bill, user) {
    assertPeriodOpen(bill.BillDate)
    const settled = db.prepare('SELECT COUNT(*) n FROM Settlement WHERE BillId=?').get(bill.Id).n
    if (settled > 0) throw fail(409, 'DOWNSTREAM_SETTLED', '下游已核销/已开票/已付款', 'Downstream settlements exist')
    const execAt = bill.ExecutedAt ?? ''
    const later = db.prepare(`SELECT COUNT(*) n FROM StockLedger l JOIN Bill b ON b.Id=l.BillId
      WHERE l.Id > (SELECT IFNULL(MAX(Id),0) FROM StockLedger WHERE BillId=?)
        AND l.Direction < 0 AND l.Amount > 0 AND (l.WarehouseId=? OR l.WarehouseId=?)`).get(bill.Id, bill.WarehouseId, bill.ToWarehouseId ?? 0).n
    if (later > 0) throw fail(409, 'COST_LOCKED', '存在后续出库且成本已结转，请先做成本重算', 'Later outbound consumed the cost; recalc first')
    const originals = db.prepare('SELECT * FROM StockLedger WHERE BillId=? ORDER BY Id DESC').all(bill.Id)
    if (originals.length === 0) throw fail(409, 'COST_LOCKED', '单据没有可冲回的库存流水', 'No stock moves to reverse')
    // 冲回不得把任何仓库×物料的结存推成负数（负数意味着后续出库已按别的成本结转）
    const projected = new Map()
    for (const o of originals) {
      const k = `${o.WarehouseId}:${o.MaterialId}`
      const cur = projected.get(k) ?? getBalance(o.WarehouseId, o.MaterialId)
      const next = { Qty: cur.Qty - o.Direction * o.Qty, Amount: cur.Amount - o.Direction * o.Amount }
      projected.set(k, next)
      if (next.Qty < -0.0001 || next.Amount < -0.01) {
        throw fail(409, 'COST_LOCKED', '冲回金额为负，需先做成本重算', 'Reversal amount is negative; recalc first')
      }
    }
    for (const o of originals) {
      const d = o.Direction > 0 ? -1 : 1
      moveBalance(o.WarehouseId, o.MaterialId, -o.Direction * o.Qty, -o.Direction * o.Amount)
      if (o.BatchNo) {
        if (o.Direction > 0) batchAdd(o.WarehouseId, o.MaterialId, o.BatchNo, -o.Qty, -o.Amount)
        else batchAdd(o.WarehouseId, o.MaterialId, o.BatchNo, o.Qty, o.Amount)
      }
      ledgerRow(bill, o.WarehouseId, o.MaterialId, o.BatchNo, d, o.Direction * o.Qty, d * o.Amount, o.UnitCost, o.Id)
    }
    if (bill.Type === 1 && bill.SourceBillId) {
      for (const l of db.prepare('SELECT * FROM BillLine WHERE BillId=?').all(bill.Id)) {
        const poLine = db.prepare('SELECT * FROM BillLine WHERE BillId=? AND MaterialId=?').get(bill.SourceBillId, l.MaterialId)
        if (poLine) db.prepare('UPDATE BillLine SET ReceivedQty=MAX(0, ReceivedQty-?) WHERE Id=?').run(l.Qty, poLine.Id)
      }
      const po = db.prepare('SELECT * FROM Bill WHERE Id=?').get(bill.SourceBillId)
      if (po?.State === 4) db.prepare('UPDATE Bill SET State=2 WHERE Id=?').run(po.Id)
    }
    db.prepare('UPDATE Bill SET State=2, ExecutedAt=NULL, RowVersion=RowVersion+1 WHERE Id=?').run(bill.Id)
  }

  // ---------------- DTO ----------------
  function billDto(bill) {
    const wh = db.prepare('SELECT Name FROM Warehouse WHERE Id=?').get(bill.WarehouseId)
    const toWh = bill.ToWarehouseId ? db.prepare('SELECT Name FROM Warehouse WHERE Id=?').get(bill.ToWarehouseId) : null
    const partner = bill.PartnerId ? db.prepare('SELECT Name FROM Partner WHERE Id=?').get(bill.PartnerId) : null
    const source = bill.SourceBillId ? db.prepare('SELECT BillNo FROM Bill WHERE Id=?').get(bill.SourceBillId) : null
    const lines = db.prepare('SELECT * FROM BillLine WHERE BillId=? ORDER BY Id').all(bill.Id)
    const cost = seeCost()
    const po = bill.Type === 9
    return {
      id: bill.Id, billNo: bill.BillNo, type: bill.Type, state: bill.State, billDate: bill.BillDate,
      warehouseId: bill.WarehouseId, warehouseName: wh?.Name ?? String(bill.WarehouseId),
      toWarehouseId: bill.ToWarehouseId ?? null, toWarehouseName: toWh?.Name ?? null,
      partnerId: bill.PartnerId ?? null, partnerName: partner?.Name ?? null,
      remark: bill.Remark ?? null, totalAmount: dec2(bill.TotalAmount), rowVersion: bill.RowVersion,
      createdAt: bill.CreatedAt, executedAt: bill.ExecutedAt ?? null,
      sourceBillId: bill.SourceBillId ?? null, sourceBillNo: source?.BillNo ?? null,
      sourceRemainingQty: bill.SourceBillId ? sourceRemaining(bill.SourceBillId) : null,
      lines: lines.map(l => {
        const m = db.prepare('SELECT Code, Name FROM Material WHERE Id=?').get(l.MaterialId)
        return {
          id: l.Id, materialId: l.MaterialId, materialCode: m?.Code ?? '', materialName: m?.Name ?? '',
          qty: qty(l.Qty), price: dec2(l.Price), amount: dec2(l.Amount),
          batchNo: l.BatchNo ?? null, bookQty: l.BookQty ?? null,
          costAmount: cost ? dec2(l.CostAmount ?? 0) : null,
          receivedQty: po ? qty(l.ReceivedQty) : 0
        }
      })
    }
  }
  function sourceRemaining(poId) {
    const lines = db.prepare('SELECT Qty, ReceivedQty FROM BillLine WHERE BillId=?').all(poId)
    return num2(lines.reduce((s, l) => s + Math.max(0, l.Qty - l.ReceivedQty), 0))
  }
  const summaryDto = b => {
    const wh = db.prepare('SELECT Name FROM Warehouse WHERE Id=?').get(b.WarehouseId)
    const partner = b.PartnerId ? db.prepare('SELECT Name FROM Partner WHERE Id=?').get(b.PartnerId) : null
    const lines = db.prepare('SELECT COUNT(*) n FROM BillLine WHERE BillId=?').get(b.Id).n
    const batches = db.prepare(`SELECT DISTINCT BatchNo FROM BillLine WHERE BillId=? AND BatchNo IS NOT NULL AND BatchNo<>''`).all(b.Id)
    return {
      id: b.Id, billNo: b.BillNo, type: b.Type, state: b.State, billDate: b.BillDate,
      warehouseName: wh?.Name ?? String(b.WarehouseId), partnerName: partner?.Name ?? null,
      totalAmount: dec2(b.TotalAmount), lineCount: lines,
      batchNos: batches.length ? batches.map(x => x.BatchNo).join('、') : null
    }
  }

  // ---------------- 路由 ----------------
  on('GET', '/bills', 'b01.view', ({ q }) => {
    const type = Number(q.get('type') ?? 0)
    const state = q.get('state') === null || q.get('state') === '' ? null : Number(q.get('state'))
    const keyword = (q.get('keyword') ?? '').trim()
    const from = q.get('from'), to = q.get('to')
    const size = Math.min(200, Math.max(1, Number(q.get('size') ?? 15) || 15))
    const page = Math.max(1, Number(q.get('page') ?? 1) || 1)
    let rows = db.prepare('SELECT * FROM Bill ORDER BY Id DESC').all()
    if (type) rows = rows.filter(r => r.Type === type)
    if (state !== null && Number.isFinite(state)) rows = rows.filter(r => r.State === state)
    if (keyword) rows = rows.filter(r => r.BillNo.includes(keyword))
    if (from) rows = rows.filter(r => r.BillDate >= from)
    if (to) rows = rows.filter(r => r.BillDate <= to)
    return { status: 200, json: { total: rows.length, items: rows.slice((page - 1) * size, page * size).map(summaryDto) } }
  })

  on('GET', '/bills/open-pos', 'b01.view', ({ q }) => {
    const partnerId = Number(q.get('partnerId') ?? 0)
    let pos = db.prepare(`SELECT * FROM Bill WHERE Type=9 AND State IN (2,3) ${partnerId ? 'AND PartnerId=?' : ''} ORDER BY Id DESC LIMIT 50`)
      .all(...(partnerId ? [partnerId] : []))
    pos = pos.map(po => ({
      id: po.Id, billNo: po.BillNo, billDate: po.BillDate,
      lines: db.prepare('SELECT * FROM BillLine WHERE BillId=?').all(po.Id)
        .filter(l => l.Qty - l.ReceivedQty > 0.0001)
        .map(l => ({ materialId: l.MaterialId, qty: l.Qty, receivedQty: l.ReceivedQty, price: l.Price, batchNo: l.BatchNo ?? null }))
    })).filter(po => po.lines.length > 0)
    return { status: 200, json: pos }
  })

  on('GET', '/bills/:id(\\d+)', 'b01.view', ({ params }) => {
    const bill = db.prepare('SELECT * FROM Bill WHERE Id=?').get(Number(params.id))
    if (!bill) throw fail(404, 'NOT_FOUND', '单据不存在', 'Bill not found')
    return { status: 200, json: billDto(bill) }
  })

  on('POST', '/bills', 'b01.create', ({ body, user }) => {
    const type = Number(body?.type ?? 0)
    if (!TYPE_PREFIX[type]) throw fail(400, 'VALIDATION_FAILED', '单据类型无效', 'Invalid bill type')
    const date = String(body?.billDate ?? '').trim()
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw fail(422, 'VALIDATION_FAILED', '单据日期无效', 'Invalid bill date')
    const warehouseId = Number(body?.warehouseId ?? 0)
    if (!db.prepare('SELECT Id FROM Warehouse WHERE Id=?').get(warehouseId)) throw fail(422, 'VALIDATION_FAILED', '仓库必填', 'Warehouse is required')
    const needsPartner = [1, 2, 5, 6, 9].includes(type)
    let partnerId = null
    if (needsPartner) {
      partnerId = Number(body?.partnerId ?? 0) || null
      const p = partnerId ? db.prepare('SELECT * FROM Partner WHERE Id=?').get(partnerId) : null
      if (!p) throw fail(422, 'VALIDATION_FAILED', '往来单位必填', 'Partner is required')
      const sell = type === 2 || type === 6
      if (sell && p.Type === 1) throw fail(422, 'VALIDATION_FAILED', '销售单据的往来单位不能是纯供应商', 'Sales bills require a customer-capable partner')
      if (!sell && p.Type === 2) throw fail(422, 'VALIDATION_FAILED', '采购单据的往来单位不能是纯客户', 'Purchase bills require a supplier-capable partner')
    }
    let toWarehouseId = null
    if (type === 3) {
      toWarehouseId = Number(body?.toWarehouseId ?? 0)
      if (!toWarehouseId) throw fail(422, 'VALIDATION_FAILED', '调入仓库必填', 'Target warehouse is required')
      if (toWarehouseId === warehouseId) throw fail(422, 'VALIDATION_FAILED', '调出与调入仓库不能相同', 'Target warehouse must differ')
    }
    let sourceBillId = null
    if (type === 1 && Number(body?.sourceBillId ?? 0) > 0) {
      sourceBillId = Number(body.sourceBillId)
      const po = db.prepare('SELECT * FROM Bill WHERE Id=?').get(sourceBillId)
      if (!po || po.Type !== 9) throw fail(422, 'VALIDATION_FAILED', '来源单据必须是采购订单', 'Source must be a purchase order')
      if (po.State !== 2) throw fail(422, 'VALIDATION_FAILED', '只有已审核的采购订单可以收货', 'Only approved purchase orders can be received')
      if (po.PartnerId !== partnerId) throw fail(422, 'VALIDATION_FAILED', '入库往来单位与采购订单不一致', 'Partner mismatch with purchase order')
      if (db.prepare('SELECT COUNT(*) n FROM BillLine WHERE BillId=?').get(po.Id).n === 0) {
        throw fail(422, 'VALIDATION_FAILED', '采购订单分录为空', 'Purchase order has no lines')
      }
    }
    const lines = Array.isArray(body?.lines) ? body.lines : []
    if (lines.length === 0) throw fail(422, 'VALIDATION_FAILED', '分录不能为空', 'Lines cannot be empty')
    const clean = []
    for (const l of lines) {
      const materialId = Number(l?.materialId ?? 0)
      const mat = db.prepare('SELECT * FROM Material WHERE Id=?').get(materialId)
      if (!mat) throw fail(422, 'VALIDATION_FAILED', '物料必填', 'Material is required')
      let batchNo = (l?.batchNo ?? '') !== '' && l?.batchNo !== null ? String(l.batchNo).trim() : null
      const price = round2(Number(l?.price ?? 0))
      if (price < 0) throw fail(422, 'VALIDATION_FAILED', '单价不能为负', 'Price cannot be negative')
      let q = num4(Number(l?.qty ?? 0))
      if (type === 4 ? q < 0 : !(q > 0)) throw fail(422, 'VALIDATION_FAILED', '数量必须大于 0', 'Qty must be greater than 0')
      if ((type === 1 || type === 6) && !mat.IsBatchManaged) batchNo = null
      if ((type === 1 || type === 6) && mat.IsBatchManaged && !batchNo) batchNo = nextBatchNo(db, date)
      if (sourceBillId) {
        const poLine = db.prepare('SELECT * FROM BillLine WHERE BillId=? AND MaterialId=?').get(sourceBillId, materialId)
        if (!poLine) throw fail(422, 'VALIDATION_FAILED', `物料 ${mat.Name} 不在采购订单行中`, 'Material not in purchase order lines')
        if (q > poLine.Qty - poLine.ReceivedQty + 0.0001) {
          throw fail(422, 'VALIDATION_FAILED', `收货数量超过采购订单剩余数量（物料 ${mat.Name}）`, 'Receive qty exceeds PO remaining')
        }
      }
      clean.push({ materialId, qty: q, price, amount: round2(q * price), batchNo })
    }
    const billNo = nextBillNo(db, TYPE_PREFIX[type], date.slice(0, 7).replace('-', ''))
    const total = round2(clean.reduce((s, l) => s + l.amount, 0))
    const info = db.prepare(`INSERT INTO Bill(BillNo,Type,State,BillDate,WarehouseId,ToWarehouseId,PartnerId,SourceBillId,Remark,TotalAmount,RowVersion,CreatedAt)
      VALUES(?,?,0,?,?,?,?,?,?,?,?,1)`).run(
      billNo, type, date, warehouseId, toWarehouseId, partnerId, sourceBillId,
      body?.remark ? String(body.remark) : null, total, nowIso())
    const billId = Number(info.lastInsertRowid)
    const insLine = db.prepare('INSERT INTO BillLine(BillId,MaterialId,Qty,Price,Amount,BatchNo) VALUES(?,?,?,?,?,?)')
    for (const l of clean) insLine.run(billId, l.materialId, l.qty, l.price, l.amount, l.batchNo)
    const bill = db.prepare('SELECT * FROM Bill WHERE Id=?').get(billId)
    return { status: 201, json: billDto(bill) }
  })

  on('PUT', '/bills/:id(\\d+)', 'b01.create', ({ params, body, user }) => {
    const bill = db.prepare('SELECT * FROM Bill WHERE Id=?').get(Number(params.id))
    if (!bill) throw fail(404, 'NOT_FOUND', '单据不存在', 'Bill not found')
    if (bill.State !== 0) throw fail(409, 'STATE_CONFLICT', '只有草稿单可以修改', 'Only draft bills can be edited')
    const type = bill.Type
    if (body?.type !== undefined && Number(body.type) !== type) throw fail(422, 'VALIDATION_FAILED', '单据类型不可修改', 'Bill type is immutable')
    const date = String(body?.billDate ?? '').trim()
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw fail(422, 'VALIDATION_FAILED', '单据日期无效', 'Invalid bill date')
    const warehouseId = Number(body?.warehouseId ?? 0)
    if (!db.prepare('SELECT Id FROM Warehouse WHERE Id=?').get(warehouseId)) throw fail(422, 'VALIDATION_FAILED', '仓库必填', 'Warehouse is required')
    const needsPartner = [1, 2, 5, 6, 9].includes(type)
    let partnerId = null
    if (needsPartner) {
      partnerId = Number(body?.partnerId ?? 0) || null
      const p = partnerId ? db.prepare('SELECT * FROM Partner WHERE Id=?').get(partnerId) : null
      if (!p) throw fail(422, 'VALIDATION_FAILED', '往来单位必填', 'Partner is required')
      const sell = type === 2 || type === 6
      if (sell && p.Type === 1) throw fail(422, 'VALIDATION_FAILED', '销售单据的往来单位不能是纯供应商', 'Sales bills require a customer-capable partner')
      if (!sell && p.Type === 2) throw fail(422, 'VALIDATION_FAILED', '采购单据的往来单位不能是纯客户', 'Purchase bills require a supplier-capable partner')
    }
    let toWarehouseId = null
    if (type === 3) {
      toWarehouseId = Number(body?.toWarehouseId ?? 0)
      if (!toWarehouseId) throw fail(422, 'VALIDATION_FAILED', '调入仓库必填', 'Target warehouse is required')
      if (toWarehouseId === warehouseId) throw fail(422, 'VALIDATION_FAILED', '调出与调入仓库不能相同', 'Target warehouse must differ')
    }
    let sourceBillId = null
    if (type === 1 && Number(body?.sourceBillId ?? 0) > 0) {
      sourceBillId = Number(body.sourceBillId)
      const po = db.prepare('SELECT * FROM Bill WHERE Id=?').get(sourceBillId)
      if (!po || po.Type !== 9) throw fail(422, 'VALIDATION_FAILED', '来源单据必须是采购订单', 'Source must be a purchase order')
      if (po.State !== 2) throw fail(422, 'VALIDATION_FAILED', '只有已审核的采购订单可以收货', 'Only approved purchase orders can be received')
      if (po.PartnerId !== partnerId) throw fail(422, 'VALIDATION_FAILED', '入库往来单位与采购订单不一致', 'Partner mismatch with purchase order')
      if (db.prepare('SELECT COUNT(*) n FROM BillLine WHERE BillId=?').get(po.Id).n === 0) {
        throw fail(422, 'VALIDATION_FAILED', '采购订单分录为空', 'Purchase order has no lines')
      }
    }
    const lines = Array.isArray(body?.lines) ? body.lines : []
    if (lines.length === 0) throw fail(422, 'VALIDATION_FAILED', '分录不能为空', 'Lines cannot be empty')
    const clean = []
    for (const l of lines) {
      const materialId = Number(l?.materialId ?? 0)
      const mat = db.prepare('SELECT * FROM Material WHERE Id=?').get(materialId)
      if (!mat) throw fail(422, 'VALIDATION_FAILED', '物料必填', 'Material is required')
      let batchNo = (l?.batchNo ?? '') !== '' && l?.batchNo !== null ? String(l.batchNo).trim() : null
      const price = round2(Number(l?.price ?? 0))
      if (price < 0) throw fail(422, 'VALIDATION_FAILED', '单价不能为负', 'Price cannot be negative')
      let q = num4(Number(l?.qty ?? 0))
      if (type === 4 ? q < 0 : !(q > 0)) throw fail(422, 'VALIDATION_FAILED', '数量必须大于 0', 'Qty must be greater than 0')
      if ((type === 1 || type === 6) && !mat.IsBatchManaged) batchNo = null
      if ((type === 1 || type === 6) && mat.IsBatchManaged && !batchNo) batchNo = nextBatchNo(db, date)
      if (sourceBillId) {
        const poLine = db.prepare('SELECT * FROM BillLine WHERE BillId=? AND MaterialId=?').get(sourceBillId, materialId)
        if (!poLine) throw fail(422, 'VALIDATION_FAILED', `物料 ${mat.Name} 不在采购订单行中`, 'Material not in purchase order lines')
        if (q > poLine.Qty - poLine.ReceivedQty + 0.0001) {
          throw fail(422, 'VALIDATION_FAILED', `收货数量超过采购订单剩余数量（物料 ${mat.Name}）`, 'Receive qty exceeds PO remaining')
        }
      }
      clean.push({ materialId, qty: q, price, amount: round2(q * price), batchNo })
    }
    const total = round2(clean.reduce((s, l) => s + l.amount, 0))
    db.prepare('UPDATE Bill SET BillDate=?, WarehouseId=?, ToWarehouseId=?, PartnerId=?, SourceBillId=?, Remark=?, TotalAmount=?, RowVersion=RowVersion+1 WHERE Id=?')
      .run(date, warehouseId, toWarehouseId, partnerId, sourceBillId, body?.remark ? String(body.remark) : null, total, bill.Id)
    db.prepare('DELETE FROM BillLine WHERE BillId=?').run(bill.Id)
    const insLine = db.prepare('INSERT INTO BillLine(BillId,MaterialId,Qty,Price,Amount,BatchNo) VALUES(?,?,?,?,?,?)')
    for (const l of clean) insLine.run(bill.Id, l.materialId, l.qty, l.price, l.amount, l.batchNo)
    writeAudit(db, user.Id, 'bill.update', `单据:${bill.BillNo}`, '修改草稿')
    const after = db.prepare('SELECT * FROM Bill WHERE Id=?').get(bill.Id)
    return { status: 200, json: billDto(after) }
  })

  const ACTION_CODE = {
    submit: 'b01.submit', withdraw: 'b01.submit', approve: 'b01.approve', unapprove: 'b01.approve',
    reject: 'b01.approve', execute: 'b01.execute', reverse: 'b01.reverse', close: 'b01.close',
    reopen: 'b01.close', void: 'b01.void'
  }
  on('POST', '/bills/:id/:action', null, ctx => {
    const { params, user, lang } = ctx
    const action = String(params.action)
    const code = ACTION_CODE[action]
    if (!code) throw fail(404, 'NOT_FOUND', '未知操作', 'Unknown action')
    engine.requirePerm(ctx, code)
    const bill = db.prepare('SELECT * FROM Bill WHERE Id=?').get(Number(params.id))
    if (!bill) throw fail(404, 'NOT_FOUND', '单据不存在', 'Bill not found')
    const target = transition(bill.State, action, bill.Type)
    if (action === 'submit' || action === 'approve') assertNoEmptyOrDup(bill.Id)
    if (action === 'approve' || action === 'execute' || action === 'reverse') assertPeriodOpen(bill.BillDate)
    if (action === 'execute') executeBill(bill, user)
    else if (action === 'reverse') reverseBill(bill, user)
    else db.prepare('UPDATE Bill SET State=?, RowVersion=RowVersion+1 WHERE Id=?').run(target, bill.Id)
    const names = { submit: '提交', approve: '审核', execute: '执行', reverse: '冲回', void: '作废', close: '关闭', reopen: '重开', reject: '驳回', withdraw: '撤回', unapprove: '反审核' }
    writeAudit(db, user.Id, `bill.${action}`, `单据:${bill.BillNo}`, names[action] ?? action)
    const after = db.prepare('SELECT * FROM Bill WHERE Id=?').get(bill.Id)
    return { status: 200, json: billDto(after) }
  })

  on('GET', '/bills/export', 'b01.view', ({ q }) => {
    const type = Number(q.get('type') ?? 0)
    const state = q.get('state') === '' || q.get('state') === null ? null : Number(q.get('state'))
    const keyword = (q.get('keyword') ?? '').trim()
    const from = q.get('from'), to = q.get('to')
    let rows = db.prepare('SELECT * FROM Bill ORDER BY Id DESC LIMIT 5000').all()
    if (type) rows = rows.filter(r => r.Type === type)
    if (state !== null && Number.isFinite(state)) rows = rows.filter(r => r.State === state)
    if (keyword) rows = rows.filter(r => r.BillNo.includes(keyword))
    if (from) rows = rows.filter(r => r.BillDate >= from)
    if (to) rows = rows.filter(r => r.BillDate <= to)
    const names = { 1: '采购入库', 2: '销售出库', 3: '库存调拨', 4: '库存盘点', 5: '采购退货', 6: '销售退货', 9: '采购订单' }
    const states = { 0: '草稿', 1: '已提交', 2: '已审核', 3: '已执行', 4: '已关闭', 8: '已冲回', 9: '已作废' }
    const sheet = [['单号', '日期', '类型', '状态', '仓库', '往来单位', '金额', '批次号']]
    for (const b of rows) {
      const s = summaryDto(b)
      sheet.push([b.BillNo, b.BillDate, names[b.Type] ?? String(b.Type), states[b.State] ?? String(b.State),
        s.warehouseName, s.partnerName ?? '', dec2(b.TotalAmount), s.batchNos ?? ''])
    }
    return xlsxOf(`业务单据清单-${todayInTz(tzOf()).replace(/-/g, '')}.xlsx`, [{ name: '业务单据清单', rows: sheet }])
  })

  function xlsxOf(filename, sheets) {
    return { status: 200, raw: engine.xlsxBuild(sheets), contentType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', filename }
  }

  on('POST', '/bills/import', 'b01.create', ({ q, files, user }) => {
    const type = Number(q.get('type') ?? 0)
    if (!type || !TYPE_PREFIX[type]) throw fail(422, 'VALIDATION_FAILED', '该单据类型不支持导入', 'Bill type does not support import')
    if (type === 4) throw fail(422, 'VALIDATION_FAILED', '该单据类型不支持导入', 'Bill type does not support import')
    const parsed = engine.parseImport(file => (files ?? []).find(f => f.name === 'file'), '物料编码', 4)
    if (parsed.error) return parsed.error
    const { rows } = parsed
    const errors = []
    let success = 0
    for (let i = 0; i < rows.length; i++) {
      const line = i + 2
      const r = rows[i]
      try {
        const date = /^\d{4}-\d{2}-\d{2}$/.test(r.get('日期')) ? r.get('日期') : todayInTz(tzOf())
        const mat = db.prepare('SELECT * FROM Material WHERE Code=?').get(r.get('物料编码'))
        if (!mat) throw fail(422, 'VALIDATION_FAILED', `物料编码不存在：${r.get('物料编码')}`, 'Material code not found')
        const wh = db.prepare('SELECT * FROM Warehouse WHERE Code=?').get(r.get('仓库编码'))
        if (!wh) throw fail(422, 'VALIDATION_FAILED', `仓库编码不存在：${r.get('仓库编码')}`, 'Warehouse code not found')
        let toWh = null
        if (type === 3) {
          toWh = db.prepare('SELECT * FROM Warehouse WHERE Code=?').get(r.get('调入仓库编码'))
          if (!toWh) throw fail(422, 'VALIDATION_FAILED', `调入仓库编码不存在：${r.get('调入仓库编码')}`, 'Target warehouse not found')
          if (toWh.Id === wh.Id) throw fail(422, 'VALIDATION_FAILED', '调出与调入仓库相同', 'Same source and target warehouse')
        }
        const qtyN = num4(toNum(r.get('数量'), 0))
        if (!(qtyN > 0)) throw fail(422, 'VALIDATION_FAILED', '数量必须大于 0', 'Qty must be greater than 0')
        const price = round2(toNum(r.get('单价'), 0))
        if ((type === 1 || type === 6) && !(price > 0)) throw fail(422, 'VALIDATION_FAILED', '入库类单据单价必须大于 0', 'Inbound price must be greater than 0')
        let partnerId = null
        const pcode = r.get('往来单位编码')
        if (pcode) {
          const p = db.prepare('SELECT * FROM Partner WHERE Code=?').get(pcode)
          if (!p) throw fail(422, 'VALIDATION_FAILED', `往来单位编码不存在：${pcode}`, 'Partner code not found')
          partnerId = p.Id
          const sell = type === 2 || type === 6
          if (sell && p.Type === 1) throw fail(422, 'VALIDATION_FAILED', '销售单据的往来单位不能是纯供应商', 'Sales partner must be customer-capable')
          if (!sell && p.Type === 2) throw fail(422, 'VALIDATION_FAILED', '采购单据的往来单位不能是纯客户', 'Purchase partner must be supplier-capable')
        } else if (needsPartner(type)) throw fail(422, 'VALIDATION_FAILED', '往来单位必填', 'Partner is required')
        let batchNo = r.get('批次号') || null
        if ((type === 1 || type === 6) && mat.IsBatchManaged && !batchNo) {
          throw fail(422, 'VALIDATION_FAILED', '批次管理物料入库行缺少批次号', 'Batch number required')
        }
        const billNo = nextBillNo(db, TYPE_PREFIX[type], date.slice(0, 7).replace('-', ''))
        const amount = round2(qtyN * price)
        const info = db.prepare(`INSERT INTO Bill(BillNo,Type,State,BillDate,WarehouseId,ToWarehouseId,PartnerId,Remark,TotalAmount,RowVersion,CreatedAt)
          VALUES(?,?,0,?,?,?,?,?,?,1,?)`).run(billNo, type, date, wh.Id, toWh?.Id ?? null, partnerId, r.get('备注') || null, amount, nowIso())
        db.prepare('INSERT INTO BillLine(BillId,MaterialId,Qty,Price,Amount,BatchNo) VALUES(?,?,?,?,?,?)')
          .run(Number(info.lastInsertRowid), mat.Id, qtyN, price, amount, batchNo)
        success++
      } catch (e) {
        errors.push({ line, message: e?.message ?? String(e) })
      }
    }
    return { status: 200, json: engine.saveImportTask(user.Id, `bill-${type}`, rows.length, success, errors) }
  })

  // ---------------- 库存查询 ----------------
  on('GET', '/stock/balances', 'stock.view', ({ q }) => {
    const warehouseId = Number(q.get('warehouseId') ?? 0)
    const keyword = (q.get('keyword') ?? '').trim()
    const size = Math.min(200, Math.max(1, Number(q.get('size') ?? 15) || 15))
    const page = Math.max(1, Number(q.get('page') ?? 1) || 1)
    const cost = seeCost()
    let rows = db.prepare(`
      SELECT sb.WarehouseId, sb.MaterialId, sb.Qty, sb.Amount, w.Name AS warehouseName,
        m.Code AS materialCode, m.Name AS materialName
      FROM StockBalance sb JOIN Warehouse w ON w.Id=sb.WarehouseId JOIN Material m ON m.Id=sb.MaterialId
      ORDER BY m.Code`).all()
    if (warehouseId) rows = rows.filter(r => r.WarehouseId === warehouseId)
    if (keyword) rows = rows.filter(r => r.materialCode.includes(keyword) || r.materialName.includes(keyword))
    const items = rows.map(r => ({
      warehouseId: r.WarehouseId, warehouseName: r.warehouseName, materialId: r.MaterialId,
      materialCode: r.materialCode, materialName: r.materialName,
      qty: qty(r.Qty),
      amount: cost ? dec2(r.Amount) : null,
      avgCost: cost && r.Qty > 0 ? dec4(r.Amount / r.Qty) : null
    }))
    return { status: 200, json: { total: items.length, items: items.slice((page - 1) * size, page * size) } }
  })

  on('GET', '/stock/batches', 'stock.view', ({ q }) => {
    const warehouseId = Number(q.get('warehouseId') ?? 0)
    const materialId = Number(q.get('materialId') ?? 0)
    const batchNo = (q.get('batchNo') ?? '').trim()
    const keyword = (q.get('keyword') ?? '').trim()
    const size = Math.min(200, Math.max(1, Number(q.get('size') ?? 15) || 15))
    const page = Math.max(1, Number(q.get('page') ?? 1) || 1)
    const cost = seeCost()
    let rows = db.prepare(`
      SELECT b.*, w.Name AS warehouseName, m.Code AS materialCode, m.Name AS materialName
      FROM StockBatch b JOIN Warehouse w ON w.Id=b.WarehouseId JOIN Material m ON m.Id=b.MaterialId
      WHERE b.Qty > 0.0001 ORDER BY m.Code, b.CreatedAt, b.Id`).all()
    if (warehouseId) rows = rows.filter(r => r.WarehouseId === warehouseId)
    if (materialId) rows = rows.filter(r => r.MaterialId === materialId)
    if (batchNo) rows = rows.filter(r => r.BatchNo.includes(batchNo))
    if (keyword) rows = rows.filter(r => r.materialCode.includes(keyword) || r.materialName.includes(keyword))
    const items = rows.map(r => ({
      warehouseId: r.WarehouseId, warehouseName: r.warehouseName, materialId: r.MaterialId,
      materialCode: r.materialCode, materialName: r.materialName, batchNo: r.BatchNo,
      qty: qty(r.Qty), amount: cost ? dec2(r.Amount) : null,
      avgCost: cost && r.Qty > 0 ? dec4(r.Amount / r.Qty) : null, createdAt: r.CreatedAt
    }))
    return { status: 200, json: { total: items.length, items: items.slice((page - 1) * size, page * size) } }
  })

  on('GET', '/stock/ledger', 'stock.view', ({ q }) => {
    const warehouseId = Number(q.get('warehouseId') ?? 0)
    const materialId = Number(q.get('materialId') ?? 0)
    const batchNo = (q.get('batchNo') ?? '').trim()
    const take = Math.min(200, Math.max(1, Number(q.get('take') ?? 100) || 100))
    const cost = seeCost()
    let rows = db.prepare(`
      SELECT l.*, w.Name AS warehouseName, m.Code AS materialCode, m.Name AS materialName
      FROM StockLedger l JOIN Warehouse w ON w.Id=l.WarehouseId JOIN Material m ON m.Id=l.MaterialId
      ORDER BY l.Id DESC LIMIT ?`).all(take * 4)
    if (warehouseId) rows = rows.filter(r => r.WarehouseId === warehouseId)
    if (materialId) rows = rows.filter(r => r.MaterialId === materialId)
    if (batchNo) rows = rows.filter(r => (r.BatchNo ?? '').includes(batchNo))
    return {
      status: 200,
      json: rows.slice(0, take).map(r => ({
        id: r.Id, occurredAt: r.OccurredAt, billNo: r.BillNo ?? '', materialCode: r.materialCode,
        materialName: r.materialName, warehouseName: r.warehouseName, direction: r.Direction,
        qty: qty(Math.abs(r.Qty)),
        amount: cost ? round2(r.Amount) : 0,
        unitCost: cost ? round4(r.UnitCost) : 0,
        batchNo: r.BatchNo ?? null
      }))
    }
  })
}

function needsPartner(type) { return [1, 2, 5, 6, 9].includes(Number(type)) }
