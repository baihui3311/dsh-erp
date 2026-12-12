import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ApiError, asList, http, qs } from '../api'
import { useI18n } from '../i18n'
import {
  DshBanner, DshButton, DshDataTable, DshDialog, DshDrawer, DshField, DshInput,
  DshPage, DshPagination, DshSelect, DshStatusTag
} from '../dsh'
import { fmtDateTime, todayISO } from '../tz'
import { printSheet, printList } from '../print'

type OpenPo = { id: number; billNo: string; lines: { materialId: number; qty: string; receivedQty: string; price: string }[] }
type BillSummary = { id: number; billNo: string; type: number; state: number; billDate: string; warehouseName: string; partnerName: string | null; totalAmount: string; lineCount: number; batchNos?: string | null }
type BillLine = { id?: number; materialId: number; materialCode?: string; materialName?: string; qty: string; price: string; batchNo: string }
type Bill = {
  id: number; billNo: string; type: number; state: number; billDate: string; warehouseId: number; toWarehouseId: number | null; partnerName?: string | null
  partnerId: number | null; remark: string | null; totalAmount: string; executedAt: string | null
  sourceBillId: number | null; sourceBillNo: string | null; sourceRemainingQty: string | null
  lines: { id: number; materialId: number; materialCode: string; materialName: string; qty: string; price: string; amount: string; costAmount: string | null; batchNo: string | null; receivedQty?: string }[]
}

const TYPE_KEY: Record<number, string> = { 1: 't1', 2: 't2', 3: 't3', 4: 't4', 5: 't5', 6: 't6', 9: 't9' }
const STATE: Record<number, { label: string; tone: 'g' | 'b' | 'n' | 'a' | 'r' }> = {
  0: { label: 'd0', tone: 'g' }, 1: { label: 'd1', tone: 'a' }, 2: { label: 'd2', tone: 'b' },
  3: { label: 'd3', tone: 'n' }, 4: { label: 'd4', tone: 'g' }, 8: { label: 'd8', tone: 'r' }, 9: { label: 'd9', tone: 'r' }
}

export function Bills() {
  const { t, lang } = useI18n()
  const zh = lang === 'zh-CN'
  const [params, setParams] = useSearchParams()
  const typeParam = params.get('type') ?? ''
  const activeType = typeParam ? Number(typeParam) : null

  const impRef = React.useRef<HTMLInputElement>(null)
  const [importResult, setImportResult] = useState<{ total: number; success: number; failed: number; errors: { line: number; message: string }[] | null } | null>(null)
  const [importError, setImportError] = useState('')

  function billTemplate() {
    const csv = [String.fromCharCode(65279) + '日期,仓库编码,往来单位编码,调入仓库编码,物料编码,数量,单价,批次号,备注', '2026-11-28,WH-01,C-00001,,M-00001,10,50,,演示'].join(String.fromCharCode(10))
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    a.download = '业务单据-导入模板.csv'
    a.click()
    URL.revokeObjectURL(a.href)
  }

  async function onImportFile(file: File) {
    setImportError('')
    try {
      const res = await http.upload<{ total: number; success: number; failed: number; errors: { line: number; message: string }[] | null }>(`/bills/import?type=${filters.type}`, file)
      setImportResult(res)
      await load()
    } catch (e) {
      setImportResult(null)
      setImportError(e instanceof ApiError ? e.message : '导入失败')
    }
  }

  const [filters, setFilters] = useState({ type: typeParam, state: '', keyword: '' })
  const [sel, setSel] = useState<Set<string>>(new Set())
  const [page, setPage] = useState(1)
  const [data, setData] = useState<{ total: number; items: BillSummary[] }>({ total: 0, items: [] })
  const [loading, setLoading] = useState(true)
  const pageSize = 15

  const [creating, setCreating] = useState(params.get('new') === '1')
  const [detailId, setDetailId] = useState<number | null>(params.get('open') ? Number(params.get('open')) : null)
  const [push, setPush] = useState<null | { type: number; source: Bill }>(null)
  const [editingId, setEditingId] = useState<number | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      setData(await http.get(`/bills${qs({ type: filters.type, state: filters.state, keyword: filters.keyword, page, size: pageSize })}`))
    } finally { setLoading(false) }
  }, [filters, page])

  useEffect(() => { void load() }, [load])
  useEffect(() => { setSel(new Set()) }, [page])
  useEffect(() => {
    if (typeParam !== filters.type) setFilters(f => ({ ...f, type: typeParam }))
    if (params.get('new') === '1') setCreating(true)
    const open = params.get('open')
    if (open) setDetailId(Number(open))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params])

  const pages = Math.max(1, Math.ceil(data.total / pageSize))
  const typeLabel = (n: number) => t.bill.types[TYPE_KEY[n] as keyof typeof t.bill.types] ?? String(n)
  const stateTag = (n: number) => {
    const s = STATE[n]
    const label = t.bill.states[s.label as keyof typeof t.bill.states] ?? String(n)
    return <DshStatusTag tone={s.tone}>{label}</DshStatusTag>
  }

  return (
    <DshPage
      title={t.bill.title}
      sub={activeType ? `${t.bill.types[TYPE_KEY[activeType] as keyof typeof t.bill.types]} · ${typeParam}` : undefined}
      actions={<>
        <DshButton variant="primary" onClick={() => setCreating(true)}>
          {t.common.create}{activeType ? typeLabel(activeType) : t.bill.title}
        </DshButton>
        <DshButton onClick={() => void load()}>{t.common.refresh}</DshButton>
      </>}
    >
      <div className="dsh-filters">
        <span className="dsh-f">
          <label>{t.bill.type}</label>
          <DshSelect value={filters.type} width={130} onChange={v => { setFilters(f => ({ ...f, type: v })); setPage(1); setParams(v ? { type: v } : {}) }}
            options={[{ value: '', label: t.common.all }, ...Object.entries(t.bill.types).map(([k, label]) => ({ value: k.replace('t', ''), label }))]} />
        </span>
        <span className="dsh-f">
          <label>{t.bill.state}</label>
          <DshSelect value={filters.state} width={120} onChange={v => { setFilters(f => ({ ...f, state: v })); setPage(1) }}
            options={[{ value: '', label: t.common.all }, ...Object.entries(t.bill.states).map(([k, label]) => ({ value: k.replace('d', ''), label }))]} />
        </span>
        <DshInput value={filters.keyword} placeholder={t.bill.keyword} onEnter={() => { setPage(1); void load() }} onChange={v => setFilters(f => ({ ...f, keyword: v }))} />
        <DshButton onClick={() => { setPage(1); void load() }}>{t.common.query}</DshButton>
        <DshButton onClick={() => void http.download(`/bills/export?${qs({ type: filters.type || '', state: filters.state || '', keyword: filters.keyword })}`, `${t.bill.title}.xlsx`)}>{t.common.export}</DshButton>
        <DshButton onClick={() => impRef.current?.click()}>{zh ? '导入' : 'Import'}</DshButton>
        <DshButton onClick={billTemplate}>{zh ? '下载模板' : 'Template'}</DshButton>
        <DshButton onClick={() => printList()}>{t.common.print}</DshButton>
        {sel.size > 0 ? <span className="dsh-f" style={{ color: 'var(--fde-color-primary)', fontWeight: 600 }}>{zh ? `已选 ${sel.size} 项` : `${sel.size} selected`} <button className="lnk" onClick={() => setSel(new Set())} style={{ border: 0, background: 'none', cursor: 'pointer', color: 'var(--fde-color-text-3)' }}>{zh ? '清除' : 'clear'}</button></span> : null}
        {sel.size === 1 ? <>
          <DshButton variant="primary" onClick={() => { const id = Number([...sel][0]); setDetailId(id); setSel(new Set()) }}>{zh ? '查看' : 'View'}</DshButton>
        </> : null}
        <input ref={impRef} type="file" accept=".csv" style={{ display: 'none' }}
          onChange={e => { const f = e.target.files?.[0]; if (f) void onImportFile(f); e.target.value = '' }} />
        {importError ? <DshBanner tone="r">{importError}</DshBanner> : null}
        {importResult ? <DshBanner tone={importResult.failed ? 'w' : 'b'}>{`${zh ? '导入完成' : 'Import'}：${zh ? '成功' : 'ok'} ${importResult.success}/${importResult.total}${importResult.failed && importResult.errors ? ' · ' + (zh ? '首条错误' : 'err') + ` 第${importResult.errors[0].line}行 ${importResult.errors[0].message}` : ''}`}</DshBanner> : null}
      </div>

      <DshDataTable
        caption={t.bill.title} loading={loading} rowKey={b => String(b.id)}
        rows={data.items} emptyText={`${t.common.total} 0`}
        selectable selected={sel}
        onSelect={(k, c) => setSel(prev => { const n = new Set(prev); c ? n.add(k) : n.delete(k); return n })}
        onSelectAll={c => setSel(c ? new Set(data.items.map(b => String(b.id))) : new Set())}
        selectAllChecked={data.items.length > 0 && sel.size === data.items.length}
        onRowDoubleClick={b => { setDetailId(b.id); setSel(new Set([String(b.id)])) }}
        columns={[
          { key: 'billNo', title: t.bill.billNoDate, render: b => <span className="mono">{b.billNo}<br /><small className="faint">{b.billDate}</small></span> },
          { key: 'type', title: t.bill.type, render: b => typeLabel(b.type) },
          { key: 'partnerName', title: t.bill.partner, render: b => b.partnerName ?? '—' },
          { key: 'warehouseName', title: t.bill.warehouse },
          { key: 'state', title: t.bill.state, render: b => stateTag(b.state) },
          { key: 'totalAmount', title: t.bill.amount, num: true, render: b => <span className="num">{b.totalAmount}</span> },
          { key: 'batchNos', title: t.stock.batchNo, render: b => b.batchNos ? <span className="mono">{b.batchNos}</span> : <span className="faint">—</span> },
          { key: 'lineCount', title: t.bill.lines, num: true }
        ]}
      />
      <DshPagination total={data.total} page={page} pages={pages} onPage={setPage}
        labels={{ total: t.common.total, page: t.common.page, of: t.common.of, prev: t.common.prev, next: t.common.next }} />

      {creating ? <BillCreate defaultType={activeType ?? 1} onClose={() => { setCreating(false); setParams(typeParam ? { type: typeParam } : {}) }} onCreated={id => { setCreating(false); setDetailId(id); void load() }} /> : null}
      {push ? <BillCreate prefill={{
        type: push.type, sourceBillId: push.source.id, warehouseId: push.source.warehouseId,
        partnerId: push.source.partnerId ?? 0, remark: `由 ${push.source.billNo} 下推`,
        lines: push.source.lines.map(l => ({
          materialId: l.materialId, qty: String(push.type === 1 ? Math.max(0, Number(l.qty) - Number(l.receivedQty ?? 0)) : l.qty),
          price: l.price, batchNo: l.batchNo ?? ''
        })).filter(l => Number(l.qty) > 0)
      }} onClose={() => { setPush(null); void load() }} onCreated={id => { setPush(null); setDetailId(id); void load() }} /> : null}
      {detailId ? <BillDetail id={detailId} onClose={() => { setDetailId(null); void load() }} onPush={(type, source) => { setDetailId(null); setPush({ type, source }) }} onEdit={eid => { setDetailId(null); setEditingId(eid) }} /> : null}
      {editingId ? <BillCreate editId={editingId} onClose={() => setEditingId(null)} onCreated={eid => { setEditingId(null); setDetailId(eid); void load() }} /> : null}
    </DshPage>
  )
}

function BillCreate({ defaultType, prefill, editId, onClose, onCreated }: {
  defaultType?: number; prefill?: { type: number; sourceBillId: number; warehouseId: number; partnerId: number; remark?: string; lines: BillLine[] }; editId?: number
  onClose: () => void; onCreated: (id: number) => void
}) {
  const { t, lang } = useI18n()
  const zh = lang === 'zh-CN'
  const [form, setForm] = useState<{ type: number; billDate: string; warehouseId: number; toWarehouseId: number; partnerId: number; sourceBillId: number; handlerId: number; remark: string; lines: BillLine[] }>(prefill ? {
    type: prefill.type ?? defaultType ?? 1, billDate: todayISO(), warehouseId: prefill.warehouseId, toWarehouseId: 0,
    partnerId: prefill.partnerId, sourceBillId: prefill.sourceBillId, handlerId: 0, remark: prefill.remark ?? '',
    lines: prefill.lines.map(l => ({ materialId: l.materialId, qty: l.qty, price: l.price, batchNo: l.batchNo ?? '' })) as BillLine[]
  } : {
    type: defaultType ?? 1, billDate: todayISO(), warehouseId: 0, toWarehouseId: 0,
    partnerId: 0, sourceBillId: 0, handlerId: 0, remark: '',
    lines: [{ materialId: 0, qty: '1', price: '0', batchNo: '' }] as BillLine[]
  })
  const [warehouses, setWarehouses] = useState<{ id: number; name: string }[]>([])
  const [partners, setPartners] = useState<{ id: number; name: string; type: number }[]>([])
  const [materials, setMaterials] = useState<{ id: number; name: string; code: string; isBatchManaged: boolean }[]>([])
  const [handlers, setHandlers] = useState<{ id: number; name: string }[]>([])
  const [openPos, setOpenPos] = useState<OpenPo[]>([])
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const isTransfer = form.type === 3
  const isPartnerDoc = [1, 2, 5, 6, 9].includes(form.type)
  const isPurchaseIn = form.type === 1
  const isOutbound = [2, 3, 5].includes(form.type)
  const isStocktake = form.type === 4

  useEffect(() => {
    void (async () => {
      try {
        const [w, p, m, h, bill] = await Promise.all([
          http.get<{ items: { id: number; name: string }[] }>('/warehouses'),
          http.get<{ items: { id: number; name: string; type: number }[] }>('/partners?size=200'),
          http.get<{ items: { id: number; name: string; code: string; isBatchManaged: boolean }[] }>('/materials?size=200'),
          http.get<{ items: { id: number; name: string }[] }>('/staff'),
          editId ? http.get<{ type: number; billDate: string; warehouseId: number; toWarehouseId: number | null; partnerId: number | null; sourceBillId: number | null; remark: string | null; lines: { materialId: number; qty: number; price: number; batchNo: string | null }[] }>(`/bills/${editId}`) : Promise.resolve(null)
        ])
        setWarehouses(asList(w))
        setPartners(asList(p))
        setMaterials(asList(m))
        setHandlers(asList(h))
        if (bill) {
          setForm({
            type: bill.type, billDate: bill.billDate, warehouseId: bill.warehouseId, toWarehouseId: bill.toWarehouseId ?? 0,
            partnerId: bill.partnerId ?? 0, sourceBillId: bill.sourceBillId ?? 0, handlerId: 0, remark: bill.remark ?? '',
            lines: (bill.lines ?? []).map(l => ({ materialId: l.materialId, qty: String(l.qty), price: String(l.price), batchNo: l.batchNo ?? '' })) as BillLine[]
          })
        } else {
          setForm(f => ({ ...f, warehouseId: asList(w)[0]?.id ?? 0, lines: [{ ...f.lines[0], materialId: asList(m)[0]?.id ?? 0 }] }))
        }
      } catch (e) { setError(e instanceof ApiError ? e.message : '加载基础资料失败') }
    })()
  }, [])

  useEffect(() => {
    setOpenPos([])
    if (!isPurchaseIn || !form.partnerId) return
    void http.get<OpenPo[]>(`/bills/open-pos${qs({ partnerId: form.partnerId })}`).then(setOpenPos).catch(() => {})
  }, [isPurchaseIn, form.partnerId])

  // 出库类批次下拉的数据源：当前仓库的库存批次
  const [stockBatches, setStockBatches] = useState<{ materialId: number; batchNo: string; qty: string }[]>([])
  useEffect(() => {
    if (!form.warehouseId) { setStockBatches([]); return }
    void http.get<{ items: { materialId: number; batchNo: string; qty: string }[] }>(`/stock/batches?warehouseId=${form.warehouseId}&size=200`)
      .then(x => setStockBatches(asList(x))).catch(() => setStockBatches([]))
  }, [form.warehouseId])

  const partnerType = [1, 5, 9].includes(form.type) ? 1 : 2
  const partnerOptions = [{ value: '0', label: '—' }, ...partners.filter(p => p.type === 3 || p.type === partnerType).map(p => ({ value: String(p.id), label: p.name }))]
  const batchRequired = (mid: number) => materials.find(m => m.id === mid)?.isBatchManaged && (form.type === 1 || form.type === 6)

  async function submit() {
    const msg = validate()
    if (msg) { setError(msg); return }
    setBusy(true)
    setError('')
    try {
      const payload = {
        type: form.type, billDate: form.billDate, warehouseId: form.warehouseId,
        toWarehouseId: isTransfer ? form.toWarehouseId : null,
        partnerId: isPartnerDoc ? form.partnerId || null : null,
        sourceBillId: isPurchaseIn && form.sourceBillId ? form.sourceBillId : null,
        remark: form.remark || null,
        lines: form.lines.map(l => ({
          materialId: l.materialId, qty: l.qty, price: l.price,
          batchNo: batchRequired(l.materialId) && l.batchNo.trim() ? l.batchNo.trim() : null
        }))
      }
      if (editId) {
        await http.putVoid(`/bills/${editId}`, payload)
        onCreated(editId)
        return
      }
      const bill = await http.post<{ id: number }>('/bills', payload)
      onCreated(bill.id)
    } catch (e) {
      setError(e instanceof ApiError ? e.message : editId ? '保存失败' : '创建失败')
    } finally { setBusy(false) }
  }

  function validate(): string {
    if (!form.warehouseId) return isTransfer ? '请选择调出仓库' : '请选择仓库'
    if (isTransfer) {
      if (!form.toWarehouseId) return '请选择调入仓库'
      if (form.toWarehouseId === form.warehouseId) return '调入仓库不能与调出仓库相同'
    }
    if (isPartnerDoc && partnerOptions.length > 1 && !form.partnerId) return '请选择往来单位'
    for (const [i, l] of form.lines.entries()) {
      if (!l.materialId) return `第 ${i + 1} 行未选择物料`
      if (!(Number(l.qty) > 0 || (isStocktake && Number(l.qty) === 0))) return `第 ${i + 1} 行数量必须大于 0`
      if (Number(l.price) < 0) return `第 ${i + 1} 行单价不能为负`
    }
    return ''
  }

  const total = form.lines.reduce((s, l) => s + Number(l.qty) * Number(l.price), 0)

  return (
    <DshDialog open fill title={(editId ? t.common.edit : t.common.create) + ' ' + t.bill.title} subtitle="草稿" onClose={onClose}
      footer={<><DshButton onClick={onClose}>{t.common.cancel}</DshButton><DshButton variant="primary" disabled={busy} onClick={() => void submit()}>{editId ? t.common.save : t.common.create}</DshButton></>}>
      {error ? <DshBanner tone="r">{error}</DshBanner> : null}
      <div className="dsh-grid">
        <DshField label={t.bill.type}>
          <DshSelect value={String(form.type)} disabled={!!editId} onChange={v => setForm(f => ({ ...f, type: Number(v) }))}
            options={Object.entries(t.bill.types).map(([k, label]) => ({ value: k.replace('t', ''), label }))} />
        </DshField>
        <DshField label={t.bill.billDate}><DshInput type="date" value={form.billDate} onChange={v => setForm(f => ({ ...f, billDate: v }))} /></DshField>
        <DshField label={isTransfer ? '调出仓库' : t.bill.warehouse}>
          <DshSelect value={String(form.warehouseId)} onChange={v => setForm(f => ({ ...f, warehouseId: Number(v) }))}
            options={[{ value: '0', label: '—' }, ...warehouses.map(w => ({ value: String(w.id), label: w.name }))]} />
        </DshField>
        {isTransfer ? (
          <DshField label="调入仓库">
            <DshSelect value={String(form.toWarehouseId)} onChange={v => setForm(f => ({ ...f, toWarehouseId: Number(v) }))}
              options={[{ value: '0', label: '—' }, ...warehouses.filter(w => w.id !== form.warehouseId).map(w => ({ value: String(w.id), label: w.name }))]} />
          </DshField>
        ) : null}
        {isPartnerDoc ? (
          <DshField label={t.bill.partner} required>
            <DshSelect value={String(form.partnerId)} onChange={v => setForm(f => ({ ...f, partnerId: Number(v), sourceBillId: 0 }))}
              options={partnerOptions} />
          </DshField>
        ) : null}
        {isPurchaseIn && openPos.length > 0 ? (
          <DshField label={t.bill.source}>
            <DshSelect value={String(form.sourceBillId)} onChange={v => {
              const poId = Number(v)
              const po = openPos.find(p => p.id === poId)
              setForm(f => po ? {
                ...f, sourceBillId: poId,
                lines: po.lines.map(l => ({ materialId: l.materialId, qty: String(Number(l.qty) - Number(l.receivedQty)), price: l.price, batchNo: '' }))
              } : { ...f, sourceBillId: 0 })
            }} options={[{ value: '0', label: '—' }, ...openPos.map(p => ({ value: String(p.id), label: p.billNo }))]} />
          </DshField>
        ) : null}
        <DshField label={t.bill.handler}>
          <DshSelect value={String(form.handlerId)} onChange={v => setForm(f => ({ ...f, handlerId: Number(v) }))}
            options={[{ value: '0', label: '—' }, ...handlers.map(h => ({ value: String(h.id), label: h.name }))]} />
        </DshField>
        <DshField label={t.bill.remark}><DshInput value={form.remark} onChange={v => setForm(f => ({ ...f, remark: v }))} /></DshField>
      </div>

      <table className="dsh-tbl">
        <thead><tr><th>物料</th><th className="num">可用库存</th><th className="num">数量</th><th>批次号</th><th className="num">单价</th><th className="num">金额</th><th /></tr></thead>
        <tbody>
          {form.lines.map((l, i) => {
            const managed = !!materials.find(m => m.id === l.materialId)?.isBatchManaged
            const outBatch = isOutbound && managed
            const batchesOfLine = stockBatches.filter(b => b.materialId === l.materialId)
            return (
              <tr key={i}>
                <td>
                  <DshSelect value={String(l.materialId)} onChange={v => setLine(i, { materialId: Number(v) })}
                    options={[{ value: '0', label: '—' }, ...materials.map(m => ({ value: String(m.id), label: `${m.code} ${m.name}` }))]} />
                </td>
                <td className="num" style={{ color: 'var(--fde-color-text-3)' }}>
                  {isOutbound ? (batchesOfLine.reduce((s, b) => s + Number(b.qty || 0), 0) || '—') : '—'}
                </td>
                <td><DshInput value={l.qty} onChange={v => setLine(i, { qty: v })} /></td>
                <td>
                  {outBatch ? (
                    <DshSelect value={l.batchNo} onChange={v => setLine(i, { batchNo: v })}
                      options={[{ value: '', label: zh ? '自动（FIFO）' : 'Auto (FIFO)' },
                        ...batchesOfLine.map(b => ({ value: b.batchNo, label: `${b.batchNo}（余 ${b.qty}）` }))]} />
                  ) : managed && (form.type === 1 || form.type === 6 || form.type === 4) ? (
                    <DshInput value={l.batchNo} placeholder={zh ? '留空自动生成' : 'Auto'} onChange={v => setLine(i, { batchNo: v })} />
                  ) : (
                    <DshInput value="" disabled placeholder="—" />
                  )}
                </td>
                <td><DshInput value={l.price} onChange={v => setLine(i, { price: v })} /></td>
                <td className="num">{(Number(l.qty) * Number(l.price)).toFixed(2)}</td>
                <td><span className="dsh-btn tx" onClick={() => removeLine(i)}>✕</span></td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 2px' }}>
        <DshButton variant="text" onClick={() => setForm(f => ({ ...f, lines: [...f.lines, { materialId: materials[0]?.id ?? 0, qty: '1', price: '0', batchNo: '' }] }))}>+ 行</DshButton>
        <span style={{ fontSize: 14 }}>合计 <b className="num">{total.toFixed(2)}</b> 元</span>
      </div>
    </DshDialog>
  )

  function setLine(i: number, patch: Partial<BillLine>) {
    setForm(f => ({ ...f, lines: f.lines.map((l, j) => j === i ? { ...l, ...patch } : l) }))
  }
  function removeLine(i: number) {
    setForm(f => f.lines.length > 1 ? { ...f, lines: f.lines.filter((_, j) => j !== i) } : f)
  }
}

export function BillDetail({ id, onClose, onChanged, onPush, onEdit }: { id: number; onClose: () => void; onChanged?: () => void; onPush?: (type: number, source: Bill) => void; onEdit?: (id: number) => void }) {
  const { t, lang } = useI18n()
  const zh = lang === 'zh-CN'
  const [bill, setBill] = useState<Bill | null>(null)
  const [error, setError] = useState('')
  const [confirming, setConfirming] = useState<'reverse' | 'void' | 'close' | null>(null)
  const [busy, setBusy] = useState(false)
  const [print3Open, setPrint3Open] = useState(false)
  const [delHint, setDelHint] = useState('')

  useEffect(() => {
    if (!print3Open) return
    const done = () => setPrint3Open(false)
    window.addEventListener('afterprint', done, { once: true })
    printSheet()
    return () => window.removeEventListener('afterprint', done)
  }, [print3Open])

  const load = useCallback(async () => {
    try { setBill(await http.get<Bill>(`/bills/${id}`)) }
    catch (e) { setError(e instanceof ApiError ? e.message : '加载失败') }
  }, [id])
  useEffect(() => { void load() }, [load])

  async function act(action: string, needConfirm?: 'reverse' | 'void' | 'close') {
    if (needConfirm && confirming !== needConfirm) { setConfirming(needConfirm); return }
    setBusy(true)
    setError('')
    setDelHint('')
    try {
      await http.postVoid(`/bills/${id}/${action}`)
      setConfirming(null)
      await load()
      onChanged?.()
    } catch (e) {
      const err = e instanceof ApiError ? e : null
      setError(err ? `${err.message}` : '操作失败')
      setConfirming(null)
    } finally { setBusy(false) }
  }

  if (!bill) return <DshDrawer open title="…" onClose={onClose}><div className="dsh-loading">…</div></DshDrawer>

  const state = STATE[bill.state]
  const stateLabel = t.bill.states[state.label as keyof typeof t.bill.states]
  const actions: { label: string; action: string; confirm?: 'reverse' | 'void' | 'close'; danger?: boolean }[] = []
  if (bill.state === 0) actions.push({ label: zh ? '编辑' : 'Edit', action: '__edit' }, { label: t.bill.submit, action: 'submit' }, { label: t.bill.voidDoc, action: 'void', confirm: 'void', danger: true })
  if (bill.state === 1) actions.push({ label: t.bill.approve, action: 'approve' }, { label: t.bill.reject, action: 'reject' }, { label: t.bill.voidDoc, action: 'void', confirm: 'void', danger: true })
  if (bill.state === 2 && bill.type !== 9) actions.push({ label: t.bill.execute, action: 'execute' })
  if (bill.state === 2 && bill.type === 9) actions.push({ label: t.bill.closeDoc, action: 'close' })
  if (bill.state === 3) actions.push({ label: t.bill.reverse, action: 'reverse', confirm: 'reverse', danger: true }, { label: t.bill.print3, action: '__print3' })
  if (bill.state === 4 && bill.type === 9) actions.push({ label: t.bill.reopen, action: 'reopen' })
  if (bill.type === 9 && (bill.state === 2 || bill.state === 3) && bill.lines.some(l => Number(l.qty) - Number(l.receivedQty ?? 0) > 0))
    actions.push({ label: zh ? '下推采购入库' : 'Push to Inbound', action: '__push_1' })
  if (bill.type === 1 && bill.state === 3)
    actions.push({ label: zh ? '下推采购退货' : 'Push to PR', action: '__push_5' })
  if (bill.type === 2 && bill.state === 3)
    actions.push({ label: zh ? '下推销售退货' : 'Push to SR', action: '__push_6' })

  return (
    <DshDrawer open title={bill.billNo} subtitle={`${t.bill.types[TYPE_KEY[bill.type] as keyof typeof t.bill.types]} · ${bill.billDate}`} onClose={onClose}
      footer={<>
        <DshButton onClick={onClose}>{t.common.close}</DshButton>
        <DshButton variant="danger" onClick={() => setDelHint(
          bill.state === 0 || bill.state === 1
            ? (zh ? '单据不可直接删除：草稿 / 已提交单据请使用「作废」保留留痕，草稿修改请用「编辑」。' : 'Bills cannot be deleted; use Void for drafts.')
            : bill.state === 2
              ? (zh ? '单据不可删除：已审核单据请先「反审核」或「驳回」纠错。' : 'Un-approve or reject first.')
              : bill.state === 3
                ? (zh ? '单据不可删除：已执行单据请先「冲回」，再「作废」。' : 'Reverse first, then void.')
                : (zh ? '该单据已作废。' : 'Already voided.')
        )}>{zh ? '删除' : 'Delete'}</DshButton>
        {actions.map(a => (
          <DshButton key={a.label + a.action} variant={a.danger ? 'danger' : confirming === a.confirm ? 'danger' : 'ghost'}
            disabled={busy} onClick={() => {
              if (a.action === '__print3') { setPrint3Open(true); return }
              if (a.action === '__edit') { onEdit?.(bill.id); return }
              if (a.action.startsWith('__push_')) { onPush?.(Number(a.action.slice(7)), bill); onClose(); return }
              void act(a.action, a.confirm)
            }}>
            {confirming === a.confirm ? { reverse: t.bill.confirmReverse, void: t.bill.confirmVoid, close: t.common.confirm }[a.confirm!] : a.label}
          </DshButton>
        ))}
      </>}>
      {error ? <DshBanner tone="r">{error}<span className="code">{(error.match(/\((\w+_)\w+\)/) ?? [])[1] ?? ''}</span></DshBanner> : null}
      {delHint ? <DshBanner tone="w">{delHint}</DshBanner> : null}
      {confirming === 'reverse' ? <DshBanner tone="w">{t.bill.reverseBanner}</DshBanner> : null}
      {confirming === 'void' ? <DshBanner tone="w">{t.bill.voidBanner}</DshBanner> : null}
      <div className="dsh-grid">
        <DshField label={t.bill.state}><DshStatusTag tone={state.tone}>{stateLabel}</DshStatusTag></DshField>
        <DshField label={t.bill.warehouse}><span>{bill.warehouseId}{bill.toWarehouseId ? ` → ${bill.toWarehouseId}` : ''}</span></DshField>
        <DshField label={t.bill.partner}><span>{bill.partnerId ?? '—'}</span></DshField>
        <DshField label={t.bill.billDate}><span className="mono">{bill.billDate}</span></DshField>
        <DshField label={t.bill.executedAt}><span className="mono">{fmtDateTime(bill.executedAt)}</span></DshField>
        {bill.sourceBillNo ? <DshField label={t.bill.source}><span className="mono blue">{bill.sourceBillNo} · {bill.sourceRemainingQty}</span></DshField> : null}
        <DshField label={t.bill.remark}><span>{bill.remark ?? '—'}</span></DshField>
      </div>
      <table className="dsh-tbl">
        <thead><tr><th>物料</th><th className="num">数量</th><th className="num">单价</th><th className="num">金额</th><th>批次号</th><th className="num">成本金额</th></tr></thead>
        <tbody>
          {bill.lines.map(l => (
            <tr key={l.id}>
              <td>{l.materialCode} {l.materialName}</td>
              <td className="num">{l.qty}</td>
              <td className="num">{l.price}</td>
              <td className="num">{l.amount}</td>
              <td className="mono">{l.batchNo ?? '—'}</td>
              <td className="num">{l.costAmount ?? '—'}</td>
            </tr>
          ))}
        </tbody>
        <tfoot><tr><td colSpan={3} style={{ textAlign: 'right' }}>合计</td><td className="num">{bill.totalAmount}</td><td colSpan={2} /></tr></tfoot>
      </table>
      {print3Open ? (
        <div className="print-sheet">
          {['存根联', '客户联', '财务联'].map(copy => (
            <div className="print-copy" key={copy}>
              <div className="pc-head"><b>M10 ERP · {t.bill.types[TYPE_KEY[bill.type] as keyof typeof t.bill.types]}单</b><span className="copy-tag">{copy}</span></div>
              <div className="pc-grid">
                <div><span className="lab">单号：</span><span className="val">{bill.billNo}</span></div>
                <div><span className="lab">日期：</span><span className="val">{bill.billDate}</span></div>
                <div><span className="lab">仓库：</span><span className="val">{bill.warehouseId}</span></div>
                <div><span className="lab">往来单位：</span><span className="val">{bill.partnerName ?? '—'}</span></div>
                {bill.toWarehouseId ? <div><span className="lab">调入仓库：</span><span className="val">{bill.toWarehouseId}</span></div> : null}
                <div><span className="lab">备注：</span><span className="val">{bill.remark ?? '—'}</span></div>
              </div>
              <table>
                <thead><tr><th>物料编码</th><th>名称</th><th>批次号</th><th>数量</th><th>单价</th><th>金额</th></tr></thead>
                <tbody>
                  {bill.lines.map(l => (
                    <tr key={l.id}>
                      <td>{l.materialCode}</td><td>{l.materialName}</td><td>{l.batchNo ?? '—'}</td>
                      <td className="num">{l.qty}</td><td className="num">{l.price}</td><td className="num">{l.amount}</td>
                    </tr>))}
                </tbody>
                <tfoot><tr><td colSpan={3}>合计</td><td className="num">{bill.lines.reduce((s2, l) => s2 + Number(l.qty), 0)}</td><td colSpan={2} /><td className="num">{bill.totalAmount}</td></tr></tfoot>
              </table>
              <div className="pc-sign"><span>制单人：__________</span><span>仓管：__________</span><span>客户/审批：__________</span></div>
            </div>
          ))}
        </div>
      ) : null}
    </DshDrawer>
  )
}

export function useBillsTitle() {
  const { t } = useI18n()
  return useMemo(() => t.bill.title, [t])
}
