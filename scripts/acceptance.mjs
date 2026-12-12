// dsh-erp 全功能数据验收：自起临时引擎（全新临时库），逐板块断言，无需外部服务
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { createEngine } from '../server/app.mjs'

const engine = createEngine({ dataDir: fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-erp-acc-')) })
const BASE = '/api/v1'
let pass = 0, fail = 0
const ck = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(ok ? 'PASS' : 'FAIL', name, ok ? '' : detail) }
const N = v => Number(String(v ?? 0))
const q2 = v => Math.round(N(v) * 100) / 100

async function call(method, p, body, tok) {
  const [pathOnly, queryText] = p.split('?')
  const headers = {}
  let rawBody = null
  if (body !== undefined && body !== null && body.multipart) {
    headers['Content-Type'] = body.multipart.ct
    rawBody = Buffer.from(body.multipart.body, 'utf8')
  } else if (body !== undefined && body !== null) {
    headers['Content-Type'] = 'application/json'
    rawBody = Buffer.from(JSON.stringify(body), 'utf8')
  }
  if (tok) headers.Authorization = 'Bearer ' + tok
  const r = await engine.handle(method, pathOnly, {
    headers, body: null, rawBody,
    query: new URLSearchParams(queryText ?? '')
  })
  const text = r.raw ? r.raw.toString('latin1') : (r.json === undefined || r.json === null ? '' : JSON.stringify(r.json))
  let json = null
  if (!r.raw && text) { try { json = JSON.parse(text) } catch { json = null } }
  return { status: r.status, json, text, raw: r.raw ?? null }
}
const csvUpload = (path, content, tok) => call('POST', path, { multipart: (() => {
  const b = '----X'
  const body = `--${b}\r\nContent-Disposition: form-data; name="file"; filename="t.csv"\r\nContent-Type: text/csv\r\n\r\n${content}\r\n--${b}--\r\n`
  return { ct: 'multipart/form-data; boundary=----X', body }
})() }, tok)

const today = new Date().toISOString().slice(0, 10)
const period = today.slice(0, 7).replace('-', '')

// ============ S1 鉴权 ============
{
  const un0 = await call('POST', '/session/unlock', { passcode: '' })
  await call('POST', '/session/passcode', { currentPasscode: null, newPasscode: 'demo123' }, un0.json.token)
  const bad = await call('POST', '/session/unlock', { passcode: 'wrong-xyz' })
  ck('S1 错误口令 401', bad.status === 401 && bad.json.code === 'AUTH_FAILED')
  const good = await call('POST', '/session/unlock', { passcode: 'demo123' })
  ck('S1 正确口令解锁', good.status === 200)
  await call('POST', '/session/passcode', { currentPasscode: 'demo123', newPasscode: null }, good.json.token)
  const un = await call('POST', '/session/unlock', { passcode: '' })
  ck('S1 管理员解锁', un.status === 200 && !!un.json.token)
  var admin = un.json.token
  const noauth = await call('GET', '/materials', undefined, null)
  ck('S1 无令牌 401', noauth.status === 401)
  const login = await call('POST', '/auth/login', { userName: 'viewer', password: '' })
  ck('S1 viewer 登录', login.status === 200 && login.json.userName === 'viewer')
  var viewer = login.json.token
  const me = await call('GET', '/auth/me', undefined, admin)
  ck('S1 /auth/me 权限 92 项', me.json.permissions.length === 92)
}

// ============ S2 基础资料 ============
{
  let r = await call('POST', '/materials', { name: '', baseUnitId: 1 }, admin)
  ck('S2 物料名称必填', r.status === 422 && r.json.message.includes('名称'))
  r = await call('POST', '/materials', { name: 'X', baseUnitId: 999 }, admin)
  ck('S2 基本单位不存在校验', r.status === 422 && r.json.message.includes('基本单位'))
  r = await call('POST', '/materials', { name: 'X', baseUnitId: 1, taxRate: 101 }, admin)
  ck('S2 税率区间校验', r.status === 422 && r.json.message.includes('税率'))
  r = await call('POST', '/materials', { name: '测试物料A', spec: 'A1', baseUnitId: 1, taxRate: 13 }, admin)
  ck('S2 物料自动编号', r.status === 201 && /^M-\d{6}-\d{4}$/.test(r.json.code), r.json.code)
  var matA = r.json
  r = await call('POST', '/materials', { code: matA.code, name: '重复', baseUnitId: 1 }, admin)
  ck('S2 编号重复 409', r.status === 409 && r.json.code === 'DUPLICATE_CODE')
  r = await call('PUT', `/materials/${matA.id}`, { code: matA.code, name: '测试物料A2', baseUnitId: 1, taxRate: 13, rowVersion: matA.rowVersion }, admin)
  ck('S2 物料修改', r.status === 200 && r.json.name === '测试物料A2')
  r = await call('PUT', `/materials/${matA.id}`, { code: matA.code, name: 'X', baseUnitId: 1, taxRate: 200, rowVersion: matA.rowVersion + 1 }, admin)
  ck('S2 修改税率越界 422', r.status === 422)
  r = await call(`POST`, `/materials/${matA.id}/approve`, undefined, admin)
  ck('S2 物料审核', r.status === 204)
  r = await call('PUT', `/materials/${matA.id}`, { code: matA.code, name: 'Y', baseUnitId: 1, rowVersion: 99 }, admin)
  ck('S2 已审核禁改 409', r.status === 409 && r.json.code === 'APPROVED')
  r = await call('POST', `/materials/${matA.id}/unapprove`, undefined, admin)
  ck('S2 取消审核', r.status === 204)
  r = await call('DELETE', `/materials/${matA.id}`, undefined, admin)
  ck('S2 无引用可删', r.status === 204)

  r = await call('POST', '/warehouses', { name: '验收二仓' }, admin)
  ck('S2 仓库自动编号', r.status === 201 && r.json.code.startsWith('WH-'))
  var wh2 = r.json
  r = await call('POST', '/warehouses', { name: '', code: 'WH-X' }, admin)
  ck('S2 仓名必填', r.status === 422)

  r = await call('POST', '/uoms', { name: '千克2' }, admin)
  ck('S2 单位编码必填', r.status === 422)
  r = await call('POST', '/uoms', { code: 'DAN', name: '打', unitFamily: '计数' }, admin)
  ck('S2 单位创建', r.status === 201)
  r = await call('POST', '/uoms', { code: 'DAN', name: '打2', unitFamily: '计数' }, admin)
  ck('S2 单位编码重复 409', r.status === 409)
  const pcs = (await call('GET', '/uoms', undefined, admin)).json.items.find(u => u.code === 'PCS')
  r = await call('DELETE', `/uoms/${pcs.id}`, undefined, admin)
  ck('S2 被引用单位禁删 409', r.status === 409)

  r = await call('POST', '/staff', { name: '验收员工' }, admin)
  ck('S2 经手人自动工号', r.status === 201 && r.json.code.startsWith('EMP-'))
  const stf = r.json
  r = await call('PUT', `/staff/${stf.id}`, { name: stf.name, isActive: false }, admin)
  ck('S2 在职状态走异动接口 422', r.status === 422 && r.json.code === 'TRANSFER_REQUIRED')

  r = await call('POST', '/partners', { name: '验收供应商', type: 1 }, admin)
  ck('S2 供应商创建', r.status === 201 && r.json.code.startsWith('P-'))
  var sup = r.json
  r = await call('POST', '/partners', { name: '验收客户', type: 2, creditLimit: 100 }, admin)
  ck('S2 客户创建(额度100)', r.status === 201)
  var cust = r.json
  r = await call('POST', '/partners', { name: '坏类型', type: 9 }, admin)
  ck('S2 往来类型校验', r.status === 422)

  const dicts = await call('GET', '/dicts', undefined, admin)
  ck('S2 字典 6 组', dicts.json.length === 6)
  r = await call('POST', '/dicts/settle/items', { code: 'S99', name: '验收结算' }, admin)
  ck('S2 字典项新增', r.status === 201)
  r = await call('POST', '/dicts/settle/items', { code: 'S99', name: '重复' }, admin)
  ck('S2 字典项重复 409', r.status === 409)

  const acc0 = (await call('GET', '/accounts', undefined, admin)).json.items
  r = await call('POST', '/accounts', { name: '验收账户', category: 1, isDefault: true }, admin)
  ck('S2 账户新建默认', r.status === 201 && r.json.isDefault)
  const accNew = r.json
  const acc1 = acc0.find(a => a.isDefault)
  ck('S2 旧默认被让位', !(await call('GET', '/accounts', undefined, admin)).json.items.find(a => a.id === acc1.id).isDefault)
  r = await call('PUT', `/accounts/${accNew.id}`, { name: accNew.name, category: accNew.category, isDefault: false }, admin)
  ck('S2 必须保留一个默认账户', r.status === 422, JSON.stringify(r.json))
  r = await call('PUT', `/accounts/${accNew.id}`, { name: accNew.name, category: 9 }, admin)
  ck('S2 账户类别校验', r.status === 422)

  const imp = await csvUpload('/materials/import', '编码,名称,规格,基本单位,税率\nM-IMP-01,导入物料A,,PCS,13\nM-IMP-01,导入物料A改,,PCS,9\nM-IMP-02,坏单位行,X,BADUNIT,1\n', admin)
  ck('S2 物料导入 成功2 失败1', imp.json.success === 2 && imp.json.failed === 1, JSON.stringify(imp.json))
  const exp = await call('GET', '/materials/export', undefined, admin)
  ck('S2 物料导出 xlsx(PK)', exp.text.startsWith('PK') || (exp.raw ?? exp.text).startsWith('PK') || exp.text.slice(0, 2) === 'PK')
}

// ============ S3 期初建账 ============
{
  let r = await call('POST', '/materials', { code: 'BM-01', name: '批次物料', baseUnitId: 1, isBatchManaged: true, taxRate: 13 }, admin)
  ck('S3 批次物料创建', r.status === 201)
  const bm = r.json
  const whs = (await call('GET', '/warehouses', undefined, admin)).json.items
  var wh1 = whs.find(w => w.code === 'WH-01')
  var m01 = (await call('GET', '/materials?keyword=M-01-00001', undefined, admin)).json.items[0]

  r = await call('PUT', '/opening/stocks', [
    { materialId: m01.id, warehouseId: wh1.id, qty: 100, amount: 6000, batchNo: 'OP-1', date: '2026-11-01' },
    { materialId: m01.id, warehouseId: wh1.id, qty: 1, amount: 1 }, // 重复行
  ], admin)
  ck('S3 同商品同仓库重复行 422', r.status === 422)
  r = await call('PUT', '/opening/stocks', [
    { materialId: m01.id, warehouseId: wh1.id, qty: 0, amount: 0 },
  ], admin)
  ck('S3 期初数量必须>0', r.status === 422)
  r = await call('PUT', '/opening/stocks', [
    { materialId: m01.id, warehouseId: wh1.id, qty: 100, amount: 6000, batchNo: 'OP-1', date: '2026-11-01' },
    { materialId: bm.id, warehouseId: wh1.id, qty: 50, amount: 5000, batchNo: '', date: '2026-11-01' },
    { materialId: matA.id, warehouseId: wh1.id, qty: 3, amount: 30, date: '2026-11-01' },
  ], admin)
  ck('S3 商品期初存草稿', r.status === 204, JSON.stringify(r.json))
  r = await call('PUT', '/opening/partners', [
    { partnerId: (await call('GET', '/partners?keyword=C-00001', undefined, admin)).json.items[0].id, receivable: 0, payable: 20000, date: '2026-11-01' },
  ], admin)
  ck('S3 往来期初存草稿', r.status === 204)
  r = await call('PUT', '/opening/date', { date: '2026-11-01' }, admin)
  ck('S3 期初日期设置', r.status === 204)
  r = await call('PUT', '/opening/date', { date: '2030-01-01' }, admin)
  ck('S3 期初日期不能晚于今天', r.status === 422)

  const partners = (await call('GET', '/partners?size=200', undefined, admin)).json.items
  const c1 = partners.find(p => p.code === 'C-00001')
  r = await call('POST', '/opening/confirm', { openingDate: '2026-11-01' }, admin)
  ck('S3 试算不平 422', r.status === 422 && r.json.message.includes('试算不平'), r.json.message)
  // 平衡：库存 300000 + 往来净 -20000 = 账户 280000
  await call('PUT', '/opening/stocks', [
    { materialId: m01.id, warehouseId: wh1.id, qty: 100, amount: 6000, batchNo: 'OP-1', date: '2026-11-01' },
    { materialId: bm.id, warehouseId: wh1.id, qty: 50, amount: 5000, batchNo: '', date: '2026-11-01' },
    { materialId: matA.id, warehouseId: wh1.id, qty: 3, amount: 289000, date: '2026-11-01' },
  ], admin)
  r = await call('POST', '/opening/confirm', { openingDate: '2026-11-01' }, admin)
  ck('S3 确认建账', r.status === 200 && r.json.openingDate === '2026-11-01', JSON.stringify(r.json))
  r = await call('PUT', '/opening/stocks', [], admin)
  ck('S3 建账后期初锁定 409', r.status === 409 && r.json.code === 'OPENING_CONFIRMED')
  const batches = (await call('GET', '/stock/batches', undefined, admin)).json.items
  ck('S3 未填批次归入「期初」', batches.some(b => b.materialCode === 'BM-01' && b.batchNo === '期初' && N(b.qty) === 50))
  ck('S3 期初批次保留原号', batches.some(b => b.batchNo === 'OP-1' && N(b.qty) === 100))
}

// ============ S4 采购订单与下推 ============
{
  const mats = (await call('GET', '/materials?keyword=BM-01', undefined, admin)).json.items
  var bm = mats[0]
  const partners = (await call('GET', '/partners?size=200', undefined, admin)).json.items
  var sup = partners.find(p => p.code === 'S-00001')
  const wh1 = (await call('GET', '/warehouses', undefined, admin)).json.items.find(w => w.code === 'WH-01')

  let r = await call('POST', '/bills', { type: 9, billDate: today, warehouseId: wh1.id, partnerId: sup.id, lines: [{ materialId: bm.id, qty: 10, price: 10, batchNo: 'B1' }] }, admin)
  ck('S4 采购订单创建', r.status === 201 && r.json.state === 0)
  var po = r.json
  r = await call('POST', `/bills/${po.id}/execute`, undefined, admin)
  ck('S4 订单不可直接执行', r.status === 422 || r.status === 409)
  await call('POST', `/bills/${po.id}/submit`, undefined, admin)
  await call('POST', `/bills/${po.id}/approve`, undefined, admin)
  r = await call('POST', `/bills/${po.id}/close`, undefined, admin)
  ck('S4 订单可关闭', r.status === 200 && r.json.state === 4)
  r = await call('POST', `/bills/${po.id}/reopen`, undefined, admin)
  ck('S4 订单重开回已审核', r.status === 200 && r.json.state === 2)
  const openPos = await call('GET', '/bills/open-pos?partnerId=' + sup.id, undefined, admin)
  ck('S4 open-pos 列出未收订单', openPos.json.some(x => x.id === po.id))

  // 部分收货 6
  const pi1Body = { type: 1, billDate: today, warehouseId: wh1.id, partnerId: sup.id, sourceBillId: po.id, remark: '下推-部分', lines: [{ materialId: bm.id, qty: 6, price: 10, batchNo: 'B1' }] }
  r = await call('POST', '/bills', pi1Body, admin)
  ck('S4 下推采购入库', r.status === 201 && r.json.sourceBillNo === po.billNo)
  var pi1 = r.json
  for (const a of ['submit', 'approve', 'execute']) await call('POST', `/bills/${pi1.id}/${a}`, undefined, admin)
  let d = await call('GET', `/bills/${po.id}`, undefined, admin)
  ck('S4 收货回写已收量 6', N(d.json.lines[0].receivedQty) === 6 && d.json.state === 2)
  // 超量收货 5
  r = await call('POST', '/bills', { ...pi1Body, lines: [{ materialId: bm.id, qty: 5, price: 10, batchNo: 'B1' }] }, admin)
  ck('S4 超订单剩余量 422', r.status === 422 && r.json.message.includes('剩余数量'))
  // 余量 4 收满 → 订单自动关闭
  r = await call('POST', '/bills', { ...pi1Body, remark: '下推-收满', lines: [{ materialId: bm.id, qty: 4, price: 10, batchNo: 'B1' }] }, admin)
  var pi2 = r.json
  for (const a of ['submit', 'approve', 'execute']) await call('POST', `/bills/${pi2.id}/${a}`, undefined, admin)
  d = await call('GET', `/bills/${po.id}`, undefined, admin)
  ck('S4 收满自动关闭订单', d.json.state === 4, 'state=' + d.json.state)
}

// ============ S5 成本引擎 ============
{
  const wh1 = (await call('GET', '/warehouses', undefined, admin)).json.items.find(w => w.code === 'WH-01')
  const partners = (await call('GET', '/partners?size=200', undefined, admin)).json.items
  const cust = partners.find(p => p.code === 'C-00001')
  const supp = partners.find(p => p.code === 'S-00001')
  const bm = (await call('GET', '/materials?keyword=BM-01', undefined, admin)).json.items[0]
  var m01 = (await call('GET', '/materials?keyword=M-01-00001', undefined, admin)).json.items[0]
  const mk = async (type, partnerId, lines, toWh) => {
    let r = await call('POST', '/bills', { type, billDate: today, warehouseId: wh1.id, toWarehouseId: toWh ?? null, partnerId: partnerId ?? null, lines }, admin)
    for (const a of ['submit', 'approve', 'execute']) r = await call('POST', `/bills/${r.json.id}/${a}`, undefined, admin)
    return r
  }
  // 批次基线：期初 50@100；PI(订单)已入 B1 10@10 → 批次 期初50/5000, B1 10/100；结存 60/5100
  let bal = await call('GET', `/stock/balances?warehouseId=${wh1.id}&keyword=BM-01`, undefined, admin)
  ck('S5 结存=移动加权', bal.json.items[0] && N(bal.json.items[0].qty) === 60 && q2(bal.json.items[0].amount) === 5100, JSON.stringify(bal.json.items))

  // SO-1 12 件 → FIFO 期初 12@100
  let r = await mk(2, cust.id, [{ materialId: bm.id, qty: 12, price: 150 }])
  ck('S5 销售出库执行', r.status === 200 && r.json.state === 3)
  var so1 = r.json
  ck('S5 SO 成本=期初批次均价×12', q2(so1.lines[0].costAmount) === 1200, so1.lines[0].costAmount)
  // 立即冲回 → 结存还原 60/5100 → 再重新执行
  r = await call('POST', `/bills/${so1.id}/reverse`, undefined, admin)
  ck('S5 冲回成功回已审核', r.status === 200 && r.json.state === 2)
  let balChk = await call('GET', `/stock/balances?warehouseId=${wh1.id}&keyword=BM-01`, undefined, admin)
  ck('S5 冲回还原结存 60/5100', N(balChk.json.items[0].qty) === 60 && q2(balChk.json.items[0].amount) === 5100, JSON.stringify(balChk.json.items))
  r = await call('POST', `/bills/${so1.id}/execute`, undefined, admin)
  ck('S5 重新执行', r.status === 200)
  // SO-2 45 件 → 期初余38@100 + B1 7@10
  r = await mk(2, cust.id, [{ materialId: bm.id, qty: 45, price: 150 }])
  ck('S5 FIFO 跨批次成本 3870', q2(r.json.lines[0].costAmount) === 3870, r.json.lines[0].costAmount)
  // 超储
  r = await mk(2, cust.id, [{ materialId: bm.id, qty: 10, price: 150 }])
  ck('S5 批次库存不足 409', r.status === 409 && r.json.code === 'STOCK_INSUFFICIENT', r.json.message)
  const b1After = (await call('GET', '/stock/batches?keyword=BM-01', undefined, admin)).json.items.filter(b => b.batchNo === 'B1')
  ck('S5 FIFO 后 B1 余 3@10', b1After.length === 1 && N(b1After[0].qty) === 3 && q2(b1After[0].amount) === 30, JSON.stringify(b1After))

  // 采购退货 2 件（FIFO 出）
  r = await mk(5, supp.id, [{ materialId: bm.id, qty: 2, price: 10 }])
  ck('S5 采购退货执行', r.status === 200)
  // 销售退货 5 件 @70 → 按当前均价 60 入库
  r = await mk(6, cust.id, [{ materialId: m01.id, qty: 5, price: 70 }])
  ck('S5 销售退货按均价入库', r.status === 200 && q2(r.json.lines[0].costAmount) === 300, r.json.lines[0].costAmount)

  // 调拨 B1 1 件 → 二仓（同名批次搬运）
  r = await mk(3, null, [{ materialId: bm.id, qty: 1, price: 10 }], wh2.id)
  ck('S5 调拨执行', r.status === 200)
  const wh2Batch = (await call('GET', `/stock/batches?warehouseId=${wh2.id}`, undefined, admin)).json.items
  ck('S5 调拨同名批次到调入仓', wh2Batch.some(b => b.batchNo === 'B1' && N(b.qty) === 1), JSON.stringify(wh2Batch))

  // 盘点：盘盈 5 / 盘亏 15（M-01 均价 60）
  r = await mk(4, null, [{ materialId: m01.id, qty: 110, price: 60 }])
  let d = r.json
  ck('S5 盘点盈 记账', r.status === 200 && q2(d.lines[0].costAmount) === 300 && N(d.lines[0].bookQty) === 105, JSON.stringify(d.lines[0]))
  r = await mk(4, null, [{ materialId: m01.id, qty: 90, price: 60 }])
  ck('S5 盘点亏 记账', r.status === 200 && q2(r.json.lines[0].costAmount) === 1200 && N(r.json.lines[0].bookQty) === 110, JSON.stringify(r.json.lines[0]))
  bal = await call('GET', `/stock/balances?warehouseId=${wh1.id}&keyword=M-01-00001`, undefined, admin)
  ck('S5 盘点后结存 90/5400', N(bal.json.items[0].qty) === 90 && q2(bal.json.items[0].amount) === 5400, JSON.stringify(bal.json.items))

  // 信用额度：C-T1 额度 100
  r = await call('POST', '/partners', { code: 'C-T1', name: '额度客户', type: 2, creditLimit: 100 }, admin)
  const ct1 = r.json
  r = await mk(2, ct1.id, [{ materialId: m01.id, qty: 1, price: 200 }])
  ck('S5 信用额度超限 409', r.status === 409 && r.json.code === 'CREDIT_EXCEEDED', r.json.message)
  r = await mk(2, ct1.id, [{ materialId: m01.id, qty: 1, price: 90 }])
  ck('S5 额度内通过', r.status === 200)
  r = await mk(2, ct1.id, [{ materialId: m01.id, qty: 1, price: 50 }])
  ck('S5 已占用后再超限 409', r.status === 409 && r.json.code === 'CREDIT_EXCEEDED')

  // 单据导入（草稿）与导出
  const imp = await csvUpload(`/bills/import?type=1`, `日期,仓库编码,往来单位编码,物料编码,数量,单价,批次号,备注\n${today},WH-01,${supp.code},${m01.code},2,60,,导入入库\n`, admin)
  ck('S5 单据导入落草稿', imp.json.success === 1, JSON.stringify(imp.json))
  const bills = await call('GET', '/bills?type=1&state=0', undefined, admin)
  ck('S5 导入单为草稿', bills.json.items.every(b => b.state === 0) && bills.json.items.length >= 1)
  const exp = await call('GET', '/bills/export', undefined, admin)
  ck('S5 单据导出 xlsx', exp.text.startsWith('PK'))
  // 状态冲突
  const anyExec = (await call('GET', '/bills?type=2&state=3', undefined, admin)).json.items[0]
  r = await call('POST', `/bills/${anyExec.id}/submit`, undefined, admin)
  ck('S5 非法流转 STATE_CONFLICT', r.status === 409 && r.json.code === 'STATE_CONFLICT')
  // 作废草稿
  const draft = (await call('GET', '/bills?type=1&state=0', undefined, admin)).json.items[0]
  r = await call('POST', `/bills/${draft.id}/void`, undefined, admin)
  ck('S5 草稿作废', r.status === 200 && r.json.state === 9)
}

// ============ S6 财务 ============
{
  const partners = (await call('GET', '/partners?size=200', undefined, admin)).json.items
  const cust = partners.find(p => p.code === 'C-00001')
  const accs = (await call('GET', '/accounts', undefined, admin)).json.items
  const ac01 = accs.find(a => a.code === 'AC01')

  const soList = (await call('GET', '/bills?type=2&state=3', undefined, admin)).json.items
  const so1 = soList.find(b => b.billNo === so1No())
  function so1No() { return globalThis.__so1No }
  // 记录 SO-1 单号（前次执行后的详情里取）
  if (!so1) {
    // SO-1 已被冲回再执行，状态 3
    const all = (await call('GET', '/bills?type=2', undefined, admin)).json.items
    globalThis.__so1No = (await call('GET', `/bills/${(await call('GET', '/bills?type=2', undefined, admin)).json.items[0].id}`, undefined, admin)).json.billNo
  }
  const so1id = (async () => {
    const all = (await call('GET', '/bills?type=2', undefined, admin)).json.items
    for (const b of all) {
      const d = await call('GET', `/bills/${b.id}`, undefined, admin)
      if (d.json.remark !== undefined && d.json.lines?.[0]?.qty && N(d.json.lines[0].qty) === 12 && d.json.state === 3) return d.json
    }
    return null
  })()
  const so1bill = await so1id
  ck('S6 找到 SO-1 已执行', !!so1bill)

  let r = await call('POST', '/finance-bills', { type: 1, partnerId: cust.id, accountId: ac01.id, totalAmount: so1bill.totalAmount, discountAmount: '0', allocations: [{ sourceBillId: so1bill.id, amount: so1bill.totalAmount }] }, admin)
  ck('S6 收款关联销售出库', r.status === 201, JSON.stringify(r.json))
  var rec1 = r.json
  for (const a of ['submit', 'approve', 'execute']) r = await call('POST', `/finance-bills/${rec1.id}/${a}`, undefined, admin)
  ck('S6 收款执行入账', r.status === 200 && r.json.state === 3)
  r = await call('POST', '/finance-bills', { type: 1, partnerId: cust.id, accountId: ac01.id, totalAmount: '5000', discountAmount: '0', allocations: [{ sourceBillId: so1bill.id, amount: '5000' }] }, admin)
  ck('S6 超核销 409 OVER_SETTLED', r.status === 409 && r.json.code === 'OVER_SETTLED', r.json.message)

  // 销售退货冲抵
  const mk = async (type, partnerId, lines) => {
    let r = await call('POST', '/bills', { type, billDate: today, warehouseId: (await call('GET', '/warehouses', undefined, admin)).json.items.find(w => w.code === 'WH-01').id, partnerId: partnerId ?? null, lines }, admin)
    for (const a of ['submit', 'approve', 'execute']) r = await call('POST', `/bills/${r.json.id}/${a}`, undefined, admin)
    return r
  }
  r = await mk(6, cust.id, [{ materialId: m01.id, qty: 1, price: 150 }])
  const sr = r.json
  const open1 = await call('GET', '/finance-bills/open-bills?type=1', undefined, admin)
  const srRow = open1.json.find(x => x.id === sr.id)
  ck('S6 待核销含退货负数行', srRow && N(srRow.totalAmount) < 0, JSON.stringify(srRow))
  r = await call('POST', '/finance-bills', { type: 1, partnerId: cust.id, accountId: ac01.id, totalAmount: '150', discountAmount: '0', allocations: [{ sourceBillId: sr.id, amount: '150' }] }, admin)
  ck('S6 收款挂退货冲抵', r.status === 201, JSON.stringify(r.json))
  const rec3 = r.json
  for (const a of ['submit', 'approve', 'execute']) r = await call('POST', `/finance-bills/${rec3.id}/${a}`, undefined, admin)
  ck('S6 退货冲抵执行(负数核销)', r.status === 200 && r.json.state === 3)
  const open2 = await call('GET', '/finance-bills/open-bills?type=1', undefined, admin)
  ck('S6 冲抵后退货不再出现', !open2.json.some(x => x.id === sr.id))

  // 转账
  const ac02 = accs.find(a => a.code === 'AC02')
  const before = (await call('GET', '/accounts', undefined, admin)).json.items
  const b01 = before.find(a => a.code === 'AC01'), b02 = before.find(a => a.code === 'AC02')
  r = await call('POST', '/finance-bills', { type: 3, accountId: ac01.id, toAccountId: ac02.id, totalAmount: '100' }, admin)
  const tr = r.json
  for (const a of ['submit', 'approve', 'execute']) r = await call('POST', `/finance-bills/${tr.id}/${a}`, undefined, admin)
  ck('S6 转账执行', r.status === 200 && r.json.state === 3)
  const after = (await call('GET', '/accounts', undefined, admin)).json.items
  ck('S6 账户余额随转账变动', q2(after.find(a => a.code === 'AC02').currentBalance) === q2(b02.currentBalance) + 100
    && q2(after.find(a => a.code === 'AC01').currentBalance) === q2(b01.currentBalance) - 100)

  // 冲回收款 → 核销删除、源单重新待核销
  r = await call('POST', `/finance-bills/${rec1.id}/reverse`, undefined, admin)
  ck('S6 收款冲回', r.status === 200 && r.json.state === 2)
  const open3 = await call('GET', '/finance-bills/open-bills?type=1', undefined, admin)
  ck('S6 冲回后源单回到待核销', open3.json.some(x => x.id === so1bill.id))

  // 财务导入/导出
  const imp = await csvUpload('/finance-bills/import', `类型,日期,账户编码,转入账户编码,往来单位编码,合计,优惠,实际\n收款,${today},AC01,,C-00001,88,0,88\n`, admin)
  ck('S6 财务导入落草稿', imp.json.success === 1, JSON.stringify(imp.json))
  const exp = await call('GET', '/finance-bills/export', undefined, admin)
  ck('S6 财务导出 xlsx', exp.text.startsWith('PK'))

  // 待核销页签应付
  const openAp = await call('GET', '/finance-bills/open-bills?type=2', undefined, admin)
  ck('S6 应付待核销含采购入库', Array.isArray(openAp.json) && openAp.json.length >= 1)
}

// ============ S7 期间闸门 ============
{
  const close = async p => call('POST', `/stock/periods/${p}/close`, undefined, admin)
  const reopen = async p => call('POST', `/stock/periods/${p}/reopen`, undefined, admin)
  const partners = (await call('GET', '/partners?size=200', undefined, admin)).json.items
  const cust = partners.find(p => p.code === 'C-00001')
  var m01 = (await call('GET', '/materials?keyword=M-01-00001', undefined, admin)).json.items[0]
  const wh1 = (await call('GET', '/warehouses', undefined, admin)).json.items.find(w => w.code === 'WH-01')
  let r = await call('POST', '/bills', { type: 2, billDate: today, warehouseId: wh1.id, partnerId: cust.id, lines: [{ materialId: m01.id, qty: 1, price: 60 }] }, admin)
  const gate = r.json
  for (const a of ['submit', 'approve']) await call('POST', `/bills/${gate.id}/${a}`, undefined, admin)
  r = await close('202611'); ck('S7 顺序结账 202611', r.status === 204 || r.status === 200)
  r = await close('202612'); ck('S7 顺序结账 202612', r.status === 204 || r.status === 200)
  r = await call('POST', `/bills/${gate.id}/execute`, undefined, admin)
  ck('S7 已结期间执行被拒 PERIOD_CLOSED', r.status === 409 && r.json.code === 'PERIOD_CLOSED', r.json.message)
  r = await reopen('202611')
  ck('S7 反结账须从最近期间', r.status === 422)
  r = await reopen('202612'); ck('S7 反结账 202612', r.status === 204 || r.status === 200)
  r = await reopen('202611'); ck('S7 反结账 202611', r.status === 204 || r.status === 200)
  r = await call('POST', `/bills/${gate.id}/execute`, undefined, admin)
  ck('S7 反结账后可执行', r.status === 200)
}

// ============ S8 系统 ============
{
  let r = await call('PUT', '/system/settings', { language: 'zh-CN', displayTimeZone: 'Tokyo Standard Time', autoLockMinutes: 15, onboarded: true }, admin)
  ck('S8 切换东京时区', r.status === 204)
  r = await call('GET', '/system/settings', undefined, admin)
  ck('S8 设置回读 IANA/偏移', r.json.ianaTimeZone === 'Asia/Tokyo' && r.json.utcOffset.includes('+09:00'), JSON.stringify(r.json))
  r = await call('GET', '/system/timezones', undefined, admin)
  ck('S8 时区清单 144 条', r.json.length === 144 && r.json.some(z => z.id === 'Tokyo Standard Time'))
  r = await call('PUT', '/system/settings', { language: 'zh-CN', displayTimeZone: 'China Standard Time', autoLockMinutes: 15, onboarded: true }, admin)
  ck('S8 切回北京时区', r.status === 204)
  r = await call('PUT', '/system/settings', { language: 'xx' }, admin)
  ck('S8 非法语言 422', r.status === 422)

  const auditBefore = (await call('GET', '/system/audit-logs?page=1&size=1', undefined, admin)).json.total
  ck('S8 审计有留痕', auditBefore > 10, String(auditBefore))
  const auditRows = (await call('GET', '/system/audit-logs?page=1&size=3', undefined, admin)).json.items
  ck('S8 审计字段驼峰', auditRows.every(x => 'createdAt' in x && 'userName' in x))

  const bk = await call('POST', '/system/backups', undefined, admin)
  ck('S8 备份创建', bk.status === 200 && bk.json.name.startsWith('erp-backup-'))
  const bks = await call('GET', '/system/backups', undefined, admin)
  ck('S8 备份列表', bks.json.some(b => b.name === bk.json.name))

  const tasks = await call('GET', '/import-tasks/1', undefined, admin)
  ck('S8 导入任务可复看', tasks.status === 200 && !!tasks.json.kind)
}

// ============ S9 权限与字段裁剪 ============
{
  let r = await call('GET', '/materials', undefined, viewer)
  ck('S9 viewer 可读档案', r.status === 200)
  r = await call('POST', '/materials', { name: 'V', baseUnitId: 1 }, viewer)
  ck('S9 viewer 建档 403', r.status === 403 && r.json.code === 'PERM_DENIED')
  r = await call('GET', '/reports/dashboard', undefined, viewer)
  ck('S9 viewer 看板 403 (r11)', r.status === 403)
  r = await call('GET', '/reports/inventory-summary', undefined, viewer)
  ck('S9 viewer R02 可读', r.status === 200)
  r = await call('GET', '/stock/balances', undefined, viewer)
  ck('S9 viewer 金额字段裁剪', r.json.items.every(x => x.amount === null && x.avgCost === null))
  r = await call('POST', '/finance-bills', { type: 3, accountId: 1, toAccountId: 2, totalAmount: '1' }, viewer)
  ck('S9 viewer 财务 403', r.status === 403)
  const adminBal = await call('GET', '/stock/balances', undefined, admin)
  ck('S9 管理员可见金额', adminBal.json.items.some(x => x.amount !== null))
}

console.log(`\n结果: ${pass} 通过 / ${fail} 失败`)
process.exit(fail === 0 ? 0 : 1)
