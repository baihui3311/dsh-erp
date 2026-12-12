import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ApiError, asList, http, qs } from '../api'
import { useI18n } from '../i18n'
import { fmtDateTime } from '../tz'
import {
  DshBanner, DshButton, DshDataTable, DshDialog, DshDrawer, DshField, DshInput,
  DshPage, DshPagination, DshSegmented, DshSelect, DshStatusTag
} from '../dsh'
import { printSheet, printList } from '../print'

type FinSummary = { id: number; billNo: string; type: number; state: number; billDate: string; partnerName: string | null; accountName: string; totalAmount: string; discountAmount: string; actualAmount: string }
type OpenBill = { id: number; billNo: string; billDate: string; partnerId: number; partnerName: string; type: number; totalAmount: string; settled: string; remaining: string }
type FinDetail = FinSummary & { remark: string | null; executedAt: string | null; toAccountName: string | null; allocations: { sourceBillId: number; sourceBillNo: string; amount: string }[] }

const STATE: Record<number, { label: string; tone: 'g' | 'b' | 'n' | 'a' | 'r' }> = {
  0: { label: 'd0', tone: 'g' }, 1: { label: 'd1', tone: 'a' }, 2: { label: 'd2', tone: 'b' },
  3: { label: 'd3', tone: 'n' }, 4: { label: 'd4', tone: 'g' }, 8: { label: 'd8', tone: 'r' }, 9: { label: 'd9', tone: 'r' }
}

export function FinanceBills() {
  const { t, lang } = useI18n()
  const zh = lang === 'zh-CN'
  const finImpRef = React.useRef<HTMLInputElement>(null)
  const [finError, setFinError] = useState('')
  const [finImport, setFinImport] = useState<{ total: number; success: number; failed: number } | null>(null)

  async function onFinImport(file: File) {
    try {
      const res = await http.upload<{ total: number; success: number; failed: number }>('/finance-bills/import', file)
      setFinImport(res)
      await load()
    } catch (e) {
      setFinImport(null)
      setFinError(e instanceof ApiError ? e.message : '导入失败')
    }
  }

  const [tab, setTab] = useState('all')
  const [page, setPage] = useState(1)
  const [data, setData] = useState<{ total: number; items: FinSummary[] }>({ total: 0, items: [] })
  const [openRows, setOpenRows] = useState<OpenBill[]>([])
  const [loading, setLoading] = useState(true)
  const pageSize = 15
  const [creating, setCreating] = useState(false)
  const [detailId, setDetailId] = useState<number | null>(null)
  const [editingId, setEditingId] = useState<number | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      if (tab === 'open') {
        const [ar, ap] = await Promise.all([
          http.get<OpenBill[]>('/finance-bills/open-bills?type=1'),
          http.get<OpenBill[]>('/finance-bills/open-bills?type=2')
        ])
        setOpenRows([...ar, ...ap].sort((a, b) => a.billDate === b.billDate ? a.id - b.id : a.billDate.localeCompare(b.billDate)))
      } else {
        setData(await http.get(`/finance-bills${qs({ type: tab === 'all' ? '' : tab, page, size: pageSize })}`))
      }
    } finally { setLoading(false) }
  }, [tab, page])

  useEffect(() => { void load() }, [load])

  const typeLabel = (n: number) => n === 1 ? t.finance.tabs.receipt : n === 2 ? t.finance.tabs.payment : t.finance.tabs.transfer

  return (
    <DshPage title={t.finance.title} sub="收款 / 付款 / 转账核销"
      actions={<>
        <DshButton variant="primary" onClick={() => setCreating(true)}>{t.finance.newDoc}</DshButton>
        <DshButton onClick={() => void load()}>{t.common.refresh}</DshButton>
      </>}>
      <div className="dsh-filters">
        <DshButton onClick={() => void http.download(`/finance-bills/export?${qs({ type: tab !== 'all' ? tab : '' })}`, `${t.finance.title}.xlsx`)}>{t.common.export}</DshButton>
        <DshButton onClick={() => finImpRef.current?.click()}>{zh ? '导入' : 'Import'}</DshButton>
        <DshButton onClick={() => { const BOM = String.fromCharCode(65279); const csv = BOM + ['类型,日期,账户编码,转入账户编码,往来单位编码,合计,优惠,实际', '收款,2026-11-28,AC-01,,C-00001,1000,0,1000'].join(String.fromCharCode(10)); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' })); a.download = '财务单据-导入模板.csv'; a.click(); URL.revokeObjectURL(a.href) }}>{zh ? '下载模板' : 'Template'}</DshButton>
        <DshButton onClick={() => printList()}>{t.common.print}</DshButton>
        <input ref={finImpRef} type="file" accept=".csv" style={{ display: 'none' }}
          onChange={e => { const f = e.target.files?.[0]; if (f) void onFinImport(f); e.target.value = '' }} />
        {finError ? <DshBanner tone="r">{finError}</DshBanner> : null}
        {finImport ? <DshBanner tone={finImport.failed ? 'w' : 'b'}>{`${zh ? '导入完成' : 'Import'}：${zh ? '成功' : 'ok'} ${finImport.success}/${finImport.total}`}</DshBanner> : null}
        <DshSegmented value={tab} onChange={v => { setTab(v); setPage(1) }}
          options={[{ value: 'all', label: t.finance.tabs.all }, { value: '1', label: t.finance.tabs.receipt }, { value: '2', label: t.finance.tabs.payment }, { value: '3', label: t.finance.tabs.transfer }, { value: 'open', label: t.finance.tabs.open }]} />
      </div>

      {tab === 'open' ? (
        <DshDataTable caption="待核销" loading={loading} rowKey={r => `${r.type}-${r.id}`} rows={openRows}
          columns={[
            { key: 'type', title: '类型', render: r => <DshStatusTag tone={r.type === 1 ? 'b' : 'a'}>{r.type === 1 ? '应收' : '应付'}</DshStatusTag> },
            { key: 'billNo', title: t.bill.billNoDate, render: r => <span className="mono">{r.billNo}<br /><small className="faint">{r.billDate}</small></span> },
            { key: 'partnerName', title: t.bill.partner },
            { key: 'totalAmount', title: '单据金额', num: true, render: r => <span className="num">{r.totalAmount}</span> },
            { key: 'settled', title: '已核销', num: true, render: r => <span className="num">{r.settled}</span> },
            { key: 'remaining', title: '未结金额', num: true, render: r => <span className="num" style={{ color: Number(r.remaining) > 0 ? 'var(--fde-color-danger)' : 'var(--fde-color-success)' }}>{r.remaining}</span> }
          ]} />
      ) : (
        <>
          <DshDataTable caption={t.finance.title} loading={loading} rowKey={r => String(r.id)} rows={data.items}
            onRowClick={r => setDetailId(r.id)}
            columns={[
              { key: 'billNo', title: t.bill.billNoDate, render: r => <span className="mono">{r.billNo}<br /><small className="faint">{r.billDate}</small></span> },
              { key: 'type', title: t.bill.type, render: r => typeLabel(r.type) },
              { key: 'partnerName', title: t.bill.partner, render: r => r.partnerName ?? '—' },
              { key: 'accountName', title: '账户' },
              { key: 'totalAmount', title: t.finance.total, num: true },
              { key: 'actualAmount', title: t.finance.actual, num: true },
              { key: 'state', title: t.bill.state, render: r => { const s = STATE[r.state]; return <DshStatusTag tone={s.tone}>{t.bill.states[s.label as keyof typeof t.bill.states]}</DshStatusTag> } }
            ]} />
          <DshPagination total={data.total} page={page} pages={Math.max(1, Math.ceil(data.total / pageSize))} onPage={setPage}
            labels={{ total: t.common.total, page: t.common.page, of: t.common.of, prev: t.common.prev, next: t.common.next }} />
        </>
      )}

      {creating ? <FinanceCreate onClose={() => { setCreating(false); void load() }} /> : null}
      {editingId ? <FinanceCreate editId={editingId} onClose={() => setEditingId(null)} onSaved={eid => { setEditingId(null); setDetailId(eid); void load() }} /> : null}
      {detailId ? <FinanceDetail id={detailId} onClose={() => { setDetailId(null); void load() }} onEdit={fid => { setDetailId(null); setEditingId(fid) }} /> : null}
    </DshPage>
  )
}

function FinanceCreate({ editId, onClose, onSaved }: { editId?: number; onClose: () => void; onSaved?: (id: number) => void }) {
  const { t } = useI18n()
  const [type, setType] = useState(1)
  const [form, setForm] = useState({ partnerId: 0, accountId: 0, toAccountId: 0, totalAmount: '', discountAmount: '0', remark: '' })
  const [partners, setPartners] = useState<{ id: number; name: string; type: number }[]>([])
  const [accounts, setAccounts] = useState<{ id: number; name: string }[]>([])
  const [allocs, setAllocs] = useState<OpenBill[]>([])
  const [allocAmt, setAllocAmt] = useState<Record<number, string>>({})
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const billAllocsRef = useRef<{ sourceBillId: number; sourceBillNo: string | null; amount: string }[]>([])

  const isTransfer = type === 3
  const actual = Math.max(0, Number(form.totalAmount || 0) - Number(form.discountAmount || 0))

  useEffect(() => {
    void (async () => {
      const [p, a, bill] = await Promise.all([
        http.get<{ items: { id: number; name: string; type: number }[] }>('/partners?size=200'),
        http.get<{ items: { id: number; name: string }[] }>('/accounts'),
        editId ? http.get<FinDetail>(`/finance-bills/${editId}`) : Promise.resolve(null)
      ])
      setPartners(asList(p))
      setAccounts(asList(a))
      if (bill) {
        setType(bill.type)
        setForm({ partnerId: bill.partnerId ?? 0, accountId: bill.accountId ?? 0, toAccountId: bill.toAccountId ?? 0, totalAmount: String(bill.totalAmount ?? ''), discountAmount: String(bill.discountAmount ?? '0'), remark: bill.remark ?? '' })
        billAllocsRef.current = bill.allocations ?? []
      } else {
        setForm(f => ({ ...f, accountId: asList(a)[0]?.id ?? 0 }))
      }
    })()
  }, [])

  useEffect(() => {
    if (editId) return
    setAllocs([]); setAllocAmt({})
    if (isTransfer || !form.partnerId) return
    void http.get<OpenBill[]>(`/finance-bills/open-bills${qs({ type, partnerId: form.partnerId })}`)
      .then(setAllocs).catch(() => {})
  }, [editId, isTransfer, type, form.partnerId])

  async function submit() {
    setBusy(true); setError('')
    try {
      const payload = {
        type, partnerId: isTransfer ? null : form.partnerId || null,
        accountId: form.accountId, toAccountId: isTransfer ? form.toAccountId || null : null,
        totalAmount: form.totalAmount || '0', discountAmount: form.discountAmount || '0',
        remark: form.remark || null,
        allocations: editId
          ? billAllocsRef.current.map(a => ({ sourceBillId: a.sourceBillId, amount: a.amount }))
          : allocs
            .map(b => ({ sourceBillId: b.id, amount: Number(allocAmt[b.id] || 0) })).filter(a => a.amount !== 0)
            .filter(x => x.amount > 0)
            .map(a => ({ sourceBillId: a.sourceBillId, amount: String(a.amount) }))
      }
      if (editId) {
        await http.putVoid(`/finance-bills/${editId}`, payload)
        onSaved?.(editId)
        return
      }
      await http.post('/finance-bills', payload)
      onClose()
    } catch (e) { setError(e instanceof ApiError ? e.message : '保存失败') } finally { setBusy(false) }
  }

  const partnerType = type === 1 ? 2 : 1

  return (
    <DshDialog open fill title={editId ? t.common.edit + ' ' + t.finance.title : t.finance.newDoc} subtitle={editId ? '草稿' : '收款 / 付款 / 账户转账'} onClose={onClose}
      footer={<><DshButton onClick={onClose}>{t.common.close}</DshButton><DshButton variant="primary" disabled={busy} onClick={() => void submit()}>{editId ? t.common.save : t.finance.saveApprove}</DshButton></>}>
      {error ? <DshBanner tone="r">{error}</DshBanner> : null}
      {editId ? (
        <div className="dsh-filters" style={{ marginBottom: 12 }}>
          <DshStatusTag tone="n">{type === 1 ? '收款' : type === 2 ? '付款' : '转账'} · 类型不可修改</DshStatusTag>
        </div>
      ) : (
        <div className="dsh-filters" style={{ marginBottom: 12 }}>
          <DshSegmented value={String(type)} onChange={v => setType(Number(v))}
            options={[{ value: '1', label: t.finance.tabs.receipt }, { value: '2', label: t.finance.tabs.payment }, { value: '3', label: t.finance.tabs.transfer }]} />
        </div>
      )}
      <div className="dsh-grid">
        {!isTransfer ? <DshField label={type === 1 ? t.finance.partner : '供应商'} required>
          <DshSelect value={String(form.partnerId)} onChange={v => setForm(f => ({ ...f, partnerId: Number(v) }))}
            options={[{ value: '0', label: '—' }, ...partners.filter(p => p.type === 3 || p.type === partnerType).map(p => ({ value: String(p.id), label: p.name }))]} />
        </DshField> : null}
        <DshField label={isTransfer ? '转出账户' : t.finance.account} required>
          <DshSelect value={String(form.accountId)} onChange={v => setForm(f => ({ ...f, accountId: Number(v) }))}
            options={[{ value: '0', label: '—' }, ...accounts.map(a => ({ value: String(a.id), label: a.name }))]} />
        </DshField>
        {isTransfer ? <DshField label="转入账户" required>
          <DshSelect value={String(form.toAccountId)} onChange={v => setForm(f => ({ ...f, toAccountId: Number(v) }))}
            options={[{ value: '0', label: '—' }, ...accounts.filter(a => a.id !== form.accountId).map(a => ({ value: String(a.id), label: a.name }))]} />
        </DshField> : null}
        <DshField label={isTransfer ? '转账金额' : t.finance.total} required><DshInput value={form.totalAmount} onChange={v => setForm(f => ({ ...f, totalAmount: v }))} /></DshField>
        {!isTransfer ? <DshField label={t.finance.discount}><DshInput value={form.discountAmount} onChange={v => setForm(f => ({ ...f, discountAmount: v }))} /></DshField> : null}
        {!isTransfer ? <DshField label={t.finance.actual}><span className="num" style={{ fontSize: 16 }}>{actual.toFixed(2)}</span></DshField> : null}
        <DshField label={t.bill.remark}><DshInput value={form.remark} onChange={v => setForm(f => ({ ...f, remark: v }))} /></DshField>
      </div>
      {editId ? (
        billAllocsRef.current.length > 0 ? (
          <>
            <div style={{ fontSize: 13, color: 'var(--fde-color-text-2)', margin: '4px 0 6px' }}>{t.finance.alloc}（草稿核销随单保留）</div>
            <table className="dsh-tbl">
              <thead><tr><th>源单号</th><th className="num">本次核销</th></tr></thead>
              <tbody>
                {billAllocsRef.current.map(a => (
                  <tr key={a.sourceBillId}>
                    <td className="mono">{a.sourceBillNo ?? a.sourceBillId}</td>
                    <td className="num">{a.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        ) : null
      ) : !isTransfer ? (
        <>
          <div style={{ fontSize: 13, color: 'var(--fde-color-text-2)', margin: '4px 0 6px' }}>{t.finance.alloc}</div>
          <table className="dsh-tbl">
            <thead><tr><th>源单号 / 日期</th><th className="num">单据金额</th><th className="num">已核销</th><th className="num">未结金额</th><th className="num">本次核销</th></tr></thead>
            <tbody>
              {allocs.map(b => (
                <tr key={b.id}>
                  <td className="mono">{b.billNo} · {b.billDate}</td>
                  <td className="num">{b.totalAmount}</td>
                  <td className="num">{b.settled}</td>
                  <td className="num">{b.remaining}</td>
                  <td><DshInput value={allocAmt[b.id] ?? ''} placeholder={Number(b.totalAmount) < 0 ? '冲抵负数' : ''} onChange={v => setAllocAmt(m => ({ ...m, [b.id]: v }))} /></td>
                </tr>
              ))}
              {allocs.length === 0 ? <tr><td colSpan={5} style={{ color: 'var(--fde-color-text-3)' }}>—</td></tr> : null}
            </tbody>
          </table>
        </>
      ) : null}
    </DshDialog>
  )
}

function FinanceDetail({ id, onClose, onEdit }: { id: number; onClose: () => void; onEdit?: (id: number) => void }) {
  const { t, lang } = useI18n()
  const zh = lang === 'zh-CN'
  const [bill, setBill] = useState<FinDetail | null>(null)
  const [error, setError] = useState('')
  const [confirming, setConfirming] = useState<string | null>(null)
  const [delHint, setDelHint] = useState('')
  const [print3Open, setPrint3Open] = useState(false)

  useEffect(() => {
    if (!print3Open) return
    const done = () => setPrint3Open(false)
    window.addEventListener('afterprint', done, { once: true })
    printSheet()
    return () => window.removeEventListener('afterprint', done)
  }, [print3Open])

  const load = useCallback(async () => {
    try { setBill(await http.get<FinDetail>(`/finance-bills/${id}`)) }
    catch (e) { setError(e instanceof ApiError ? e.message : '加载失败') }
  }, [id])
  useEffect(() => { void load() }, [load])

  async function act(action: string) {
    if ((action === 'reverse' || action === 'void') && confirming !== action) { setConfirming(action); return }
    setBusyAction(true); setError('')
    setDelHint('')
    try {
      await http.postVoid(`/finance-bills/${id}/${action}`)
      setConfirming(null)
      await load()
    } catch (e) { setError(e instanceof ApiError ? e.message : '操作失败'); setConfirming(null) } finally { setBusyAction(false) }
  }
  const [busyAction, setBusyAction] = useState(false)

  if (!bill) return <DshDrawer open title="…" onClose={onClose}><div className="dsh-loading">…</div></DshDrawer>
  const s = STATE[bill.state]

  return (
    <DshDrawer open title={bill.billNo} subtitle={`${bill.billDate}`} onClose={onClose}
      footer={<>
        <DshButton onClick={onClose}>{t.common.close}</DshButton>
        {bill.state === 0 ? <DshButton onClick={() => { onEdit?.(bill.id); onClose() }}>{zh ? '编辑' : 'Edit'}</DshButton> : null}
        {bill.state === 0 ? <DshButton onClick={() => void act('submit')}>{t.bill.submit}</DshButton> : null}
        {bill.state === 0 ? <DshButton variant={confirming === 'void' ? 'danger' : 'ghost'} onClick={() => void act('void')}>{confirming === 'void' ? t.bill.confirmVoid : t.bill.voidDoc}</DshButton> : null}
        {bill.state === 1 ? <DshButton onClick={() => void act('approve')}>{t.bill.approve}</DshButton> : null}
        {bill.state === 1 ? <DshButton variant={confirming === 'void' ? 'danger' : 'ghost'} onClick={() => void act('void')}>{confirming === 'void' ? t.bill.confirmVoid : t.bill.voidDoc}</DshButton> : null}
        {bill.state === 2 ? <DshButton variant="primary" onClick={() => void act('execute')}>{t.finance.exec}</DshButton> : null}
        {bill.state === 2 ? <DshButton onClick={() => void act('unapprove')}>{zh ? '反审核' : 'Un-approve'}</DshButton> : null}
        {bill.state === 3 ? <DshButton variant={confirming === 'reverse' ? 'danger' : 'ghost'} onClick={() => void act('reverse')}>{confirming === 'reverse' ? t.finance.reversed + ' — 确认' : t.bill.reverse}</DshButton> : null}
        {bill.state === 3 ? <DshButton onClick={() => setPrint3Open(true)}>{t.bill.print3}</DshButton> : null}
        <DshButton variant="danger" onClick={() => setDelHint(
          bill.state === 0 || bill.state === 1
            ? (zh ? '财务单据不可直接删除：草稿 / 已提交请使用「作废」保留留痕，草稿修改请用「编辑」。' : 'Finance bills cannot be deleted; use Void.')
            : bill.state === 2
              ? (zh ? '财务单据不可删除：已审核单据请先「反审核」。' : 'Un-approve first.')
              : bill.state === 3
                ? (zh ? '财务单据不可删除：已执行单据请先「冲回」。' : 'Reverse first.')
                : (zh ? '该单据已作废。' : 'Already voided.')
        )}>{zh ? '删除' : 'Delete'}</DshButton>
      </>}>
      {error ? <DshBanner tone="r">{error}</DshBanner> : null}
      {delHint ? <DshBanner tone="w">{delHint}</DshBanner> : null}
      <div className="dsh-grid">
        <DshField label={t.bill.type}><span>{bill.type === 1 ? '收款' : bill.type === 2 ? '付款' : '转账'}</span></DshField>
        <DshField label={t.bill.state}><DshStatusTag tone={s.tone}>{t.bill.states[s.label as keyof typeof t.bill.states]}</DshStatusTag></DshField>
        <DshField label={t.bill.partner}><span>{bill.partnerName ?? '—'}</span></DshField>
        <DshField label="账户"><span>{bill.accountName}</span></DshField>
        <DshField label={t.finance.total}><span className="num">{bill.totalAmount}</span></DshField>
        <DshField label={t.finance.actual}><span className="num">{bill.actualAmount}</span></DshField>
      </div>
      {bill.allocations.length > 0 ? (
        <table className="dsh-tbl">
          <thead><tr><th>源单号</th><th className="num">本次核销</th></tr></thead>
          <tbody>{bill.allocations.map(a => <tr key={a.sourceBillId}><td className="mono">{a.sourceBillNo ?? a.sourceBillId}</td><td className="num">{a.amount}</td></tr>)}</tbody>
        </table>
      ) : null}
      <div style={{ marginTop: 8, display: 'flex', gap: 18, fontSize: 13, color: 'var(--fde-color-text-3)' }}>
        <span className="mono">{t.bill.executedAt}：{fmtDateTime(bill.executedAt)}</span>
        {bill.remark ? <span>{t.bill.remark}：{bill.remark}</span> : null}
      </div>
      {print3Open && bill ? (
        <div className="print-sheet">
          {['存根联', '客户联', '财务联'].map(copy => (
            <div className="print-copy" key={copy}>
              <div className="pc-head"><b>M10 ERP · {bill.type === 1 ? '收款单' : bill.type === 2 ? '付款单' : '转账单'}</b><span className="copy-tag">{copy}</span></div>
              <div className="pc-grid">
                <div><span className="lab">单号：</span><span className="val">{bill.billNo}</span></div>
                <div><span className="lab">日期：</span><span className="val">{bill.billDate}</span></div>
                <div><span className="lab">{bill.type === 3 ? '转出账户' : '账户'}：</span><span className="val">{bill.accountName}</span></div>
                {bill.type === 3 ? <div><span className="lab">转入账户：</span><span className="val">{bill.toAccountName ?? '—'}</span></div> : null}
                <div><span className="lab">往来单位：</span><span className="val">{bill.partnerName ?? '—'}</span></div>
                <div><span className="lab">备注：</span><span className="val">{bill.remark ?? '—'}</span></div>
              </div>
              <table>
                <thead><tr><th>摘要</th><th>金额</th></tr></thead>
                <tbody>
                  {bill.allocations.map(a => (
                    <tr key={a.sourceBillId}>
                      <td>核销 {a.sourceBillNo}</td>
                      <td className="num">{a.amount}</td>
                    </tr>
                  ))}
                  {bill.allocations.length === 0 ? <tr><td>—</td><td className="num">—</td></tr> : null}
                </tbody>
                <tfoot><tr><td>合计</td><td className="num">{bill.totalAmount}</td></tr></tfoot>
              </table>
              <div className="pc-sign"><span>制单人：__________</span><span>出纳：__________</span><span>审批：__________</span></div>
            </div>
          ))}
        </div>
      ) : null}
    </DshDrawer>
  )
}
