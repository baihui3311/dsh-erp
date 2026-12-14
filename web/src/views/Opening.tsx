import React, { useEffect, useMemo, useState } from 'react'
import { ApiError, asList, http, qs } from '../api'
import { useI18n } from '../i18n'
import {
  DshBanner, DshButton, DshDataTable, DshDialog, DshField, DshInput, DshPage,
  DshSectionCard, DshSelect, DshStatusTag
} from '../dsh'
import { printSheet, printList } from '../print'

type AccountRow = { id: number; code: string; name: string; category: number; openingBalance: string; isDefault: boolean; rowVersion: number | null }

export function OpeningWizard() {
  const { t, lang } = useI18n()
  const zh = lang === 'zh-CN'
  const [step, setStep] = useState(1)
  const [materials, setMaterials] = useState<{ id: number; name: string; code: string }[]>([])
  const [warehouses, setWarehouses] = useState<{ id: number; name: string }[]>([])
  const [partners, setPartners] = useState<{ id: number; name: string }[]>([])
  const [accounts, setAccounts] = useState<AccountRow[]>([])
  const [stocks, setStocks] = useState<{ materialId: number; warehouseId: number; qty: string; amount: string; batchNo: string; date: string }[]>([])
  const [partnersOpen, setPartnersOpen] = useState<{ partnerId: number; receivable: string; payable: string; date: string }[]>([])
  const [confirmed, setConfirmed] = useState(false)
  const [accLoadErr, setAccLoadErr] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)

  useEffect(() => {
    void (async () => {
      try {
        const [m, w, p, o] = await Promise.all([
          http.get<{ items: { id: number; name: string; code: string }[] }>('/materials?size=200'),
          http.get<{ id: number; name: string }[]>('/warehouses'),
          http.get<{ items: { id: number; name: string }[] }>('/partners?size=200'),
          http.get<Record<string, unknown>>('/opening')
        ])
        setMaterials(asList(m))
        setWarehouses(asList(w))
        setPartners(asList(p))
        const od = o as { stocks?: { materialId: number; warehouseId: number; qty: string; amount: string; batchNo?: string | null; date?: string | null }[]; partners?: { partnerId: number; receivable: string; payable: string; date?: string | null }[]; confirmedAt?: string | null; openingDate?: string | null }
        setStocks((od.stocks ?? []).map(r => ({ ...r, batchNo: r.batchNo ?? '', date: r.date ?? '' })))
        setPartnersOpen((od.partners ?? []).map(r => ({ ...r, date: r.date ?? '' })))
        setConfirmed(!!od.confirmedAt)
        setOpenDate(od.openingDate ?? '')
      } catch (e) { setError(e instanceof ApiError ? (e as Error).message : '加载失败') }
      // 账户期初单独加载：与后端试算同口径（仅启用账户）。无 fin.view 权限时不拖垮整页，降级提示
      try { await reloadAccounts() } catch { setAccLoadErr(true) }
    })()
  }, [])

  // 行数据变动后，旧的报错/保存提示即告过时（典型：确认 422 后修正数据，红条残留不去）
  useEffect(() => { setError(''); setNote('') }, [stocks, partnersOpen])

  const origOpening = React.useRef<Record<number, string>>({})

  async function reloadAccounts() {
    const a = await http.get<{ items: { id: number; code: string; name: string; category: number; openingBalance: number; isDefault: boolean; rowVersion: number }[] }>('/accounts?active=true')
    const rows = asList(a).map(x => ({ id: x.id, code: String(x.code ?? ''), name: String(x.name ?? ''), category: Number(x.category ?? 1), openingBalance: String(x.openingBalance ?? '0'), isDefault: !!x.isDefault, rowVersion: x.rowVersion ?? null }))
    setAccounts(rows)
    origOpening.current = Object.fromEntries(rows.map(r => [r.id, r.openingBalance]))
    setAccLoadErr(false)
  }

  function onOpeningChange(id: number, v: string) {
    setAccounts(l => l.map(x => x.id === id ? { ...x, openingBalance: v } : x))
  }

  async function saveOpeningBalance(a: AccountRow) {
    if (Number(a.openingBalance || 0) === Number(origOpening.current[a.id] ?? '')) return
    setError(''); setNote('')
    try {
      await http.put(`/accounts/${a.id}`, { code: a.code, name: a.name, category: a.category, openingBalance: Number(a.openingBalance || 0), isDefault: a.isDefault, rowVersion: a.rowVersion })
      await reloadAccounts()
      setNote(zh ? `账户「${a.name}」期初余额已更新` : `Opening balance of ${a.name} updated`)
    } catch (e) {
      setError(e instanceof ApiError ? e.message : '保存失败')
      await reloadAccounts().catch(() => {})
    }
  }

  async function removeAccount(a: AccountRow) {
    setError(''); setNote('')
    try {
      await http.del(`/accounts/${a.id}`)
      await reloadAccounts()
      setNote(zh ? `账户「${a.name}」已删除` : `Account ${a.name} removed`)
    } catch (e) { setError(e instanceof ApiError ? e.message : '删除失败') }
  }

  const [accAddOpen, setAccAddOpen] = useState(false)
  const [accForm, setAccForm] = useState({ code: '', name: '', category: '1', openingBalance: '0' })

  async function createAccount() {
    setBusy(true); setError('')
    try {
      await http.post('/accounts', { code: accForm.code, name: accForm.name, category: Number(accForm.category || 1), openingBalance: Number(accForm.openingBalance || 0) })
      setAccAddOpen(false)
      setAccForm({ code: '', name: '', category: '1', openingBalance: '0' })
      await reloadAccounts()
      setNote(zh ? '账户已新增' : 'Account created')
    } catch (e) { setError(e instanceof ApiError ? e.message : '新增失败') } finally { setBusy(false) }
  }

  const stockTotal = stocks.reduce((s, x) => s + Number(x.amount || 0), 0)
  const partnerNet = partnersOpen.reduce((s, x) => s + Number(x.receivable || 0) - Number(x.payable || 0), 0)
  const accountTotal = accounts.reduce((s, x) => s + Number(x.openingBalance || 0), 0)
  const balanced = Math.abs(stockTotal + partnerNet - accountTotal) <= 0.01

  async function saveDraft() {
    setBusy(true); setError('')
    try {
      await http.putVoid('/opening/stocks', stocks)
      await http.putVoid('/opening/partners', partnersOpen)
      setNote(zh ? '草稿已保存' : 'Draft saved')
    } catch (e) { setError(e instanceof ApiError ? e.message : '保存失败') } finally { setBusy(false) }
  }
  const [note, setNote] = useState('')
  const [openDate, setOpenDate] = useState('')

  async function changeDate(v: string) {
    setOpenDate(v)
    if (!v) return
    try {
      await http.putVoid('/opening/date', { date: v })
      setNote(zh ? `期初日期已设为 ${v}，区间报表与账龄按此日期归属` : `Opening date set to ${v}`)
      setError('')
    } catch (e) { setError(e instanceof ApiError ? e.message : '保存失败') }
  }

  const stockImpRef = React.useRef<HTMLInputElement>(null)
  const prtImpRef = React.useRef<HTMLInputElement>(null)
  const [impMsg, setImpMsg] = useState('')

  function dlTemplate(kind: 'stock' | 'partner') {
    const bom = String.fromCharCode(65279)
    const rows = kind === 'stock'
      ? ['仓库编码,物料编码,批次号,日期,数量,金额', 'WH-01,M-00001,B2601-01,2026-11-01,100,6000']
      : ['往来单位编码,日期,应收,应付', 'C-00001,2026-11-01,1200,0']
    const csv = bom + rows.join(String.fromCharCode(10))
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    a.download = kind === 'stock' ? '商品期初-导入模板.csv' : '往来期初-导入模板.csv'
    a.click()
    URL.revokeObjectURL(a.href)
  }

  async function importOpening(kind: 'stocks' | 'partners', file: File) {
    setBusy(true)
    try {
      const res = await http.upload<{ total: number; success: number; failed: number; errors: { line: number; message: string }[] | null }>(`/opening/${kind === 'stocks' ? 'import-stocks' : 'import-partners'}`, file)
      setImpMsg(`${zh ? '导入完成' : 'Import'}：${zh ? '成功' : 'ok'} ${res.success}/${res.total}${res.failed && res.errors ? ' · ' + (zh ? '首条错误' : 'err') + ` 第${res.errors[0].line}行 ${res.errors[0].message}` : ''}`)
      setError('')
      const [, o] = await Promise.all([http.get<Record<string, unknown>>('/opening'), Promise.resolve(0)])
      const od = o as { stocks?: { materialId: number; warehouseId: number; qty: string; amount: string; batchNo?: string | null; date?: string | null }[]; partners?: { partnerId: number; receivable: string; payable: string; date?: string | null }[] }
      setStocks((od.stocks ?? []).map(r => ({ ...r, batchNo: r.batchNo ?? '', date: r.date ?? '' })))
      setPartnersOpen((od.partners ?? []).map(r => ({ ...r, date: r.date ?? '' })))
    } catch (e) {
      setImpMsg('')
      setError(e instanceof ApiError ? e.message : '导入失败')
    } finally { setBusy(false) }
  }

  async function doConfirm() {
    setBusy(true); setError('')
    try {
      await http.putVoid('/opening/stocks', stocks)
      await http.putVoid('/opening/partners', partnersOpen)
      await http.postVoid('/opening/confirm', { openingDate: openDate || null })
      setConfirmed(true)
    } catch (err) { setError(err instanceof ApiError ? err.message : '确认失败') } finally { setBusy(false); setConfirmOpen(false) }
  }

  const matOpts = [{ value: '0', label: '—' }, ...materials.map(m => ({ value: String(m.id), label: `${m.code} ${m.name}` }))]
  const whOpts = [{ value: '0', label: '—' }, ...warehouses.map(w => ({ value: String(w.id), label: w.name }))]
  const pOpts = [{ value: '0', label: '—' }, ...partners.map(p => ({ value: String(p.id), label: p.name }))]

  return (
    <DshPage title={t.open.title} sub={t.open.sub} actions={<DshButton onClick={() => printList()}>{t.common.print}</DshButton>}>
      {confirmed ? <DshBanner tone="b">{zh ? '期初已确认建账，不可撤销或修改。' : 'Opening confirmed and locked.'}</DshBanner> : null}
      {error ? <DshBanner tone="r">{error}</DshBanner> : null}
      {note ? <DshBanner tone="b">{note}</DshBanner> : null}
      {impMsg ? <DshBanner tone={impMsg.includes('失败') || impMsg.includes('err') ? 'w' : 'b'}>{impMsg}</DshBanner> : null}

      <div className="dsh-filters">
        {!confirmed ? <>
          <DshButton onClick={() => stockImpRef.current?.click()}>{zh ? '导入商品期初' : 'Import stock opening'}</DshButton>
          <DshButton onClick={() => prtImpRef.current?.click()}>{zh ? '导入往来期初' : 'Import partner opening'}</DshButton>
          <DshButton onClick={() => dlTemplate('stock')}>{zh ? '商品模板' : 'Stock template'}</DshButton>
          <DshButton onClick={() => dlTemplate('partner')}>{zh ? '往来模板' : 'Partner template'}</DshButton>
          <input ref={stockImpRef} type="file" accept=".csv" style={{ display: 'none' }}
            onChange={e => { const f = e.target.files?.[0]; if (f) void importOpening('stocks', f); e.target.value = '' }} />
          <input ref={prtImpRef} type="file" accept=".csv" style={{ display: 'none' }}
            onChange={e => { const f = e.target.files?.[0]; if (f) void importOpening('partners', f); e.target.value = '' }} />
        </> : null}
        {[t.open.step1, t.open.step2, t.open.step3, t.open.step4].map((label, i) => (
          <DshStatusTag key={label} tone={confirmed || step === i + 1 ? 'b' : 'g'}>{label}</DshStatusTag>
        ))}
      </div>

      {step === 1 || confirmed ? (
        <DshSectionCard title={t.open.step1} extra={confirmed ? null : <DshButton variant="text" onClick={() => setStocks(s => [...s, { materialId: 0, warehouseId: warehouses[0]?.id ?? 0, qty: '0', amount: '0', batchNo: '', date: '' }])}>+ {zh ? '新增一行' : 'Add'}</DshButton>}>
          <table className="dsh-tbl">
            <thead><tr><th>{zh ? '商品' : 'Material'}</th><th>{t.report.warehouse}</th><th>{t.open.batch}</th><th>{t.open.date}</th><th className="num">{zh ? '期初数量' : 'Qty'}</th><th className="num">{zh ? '期初金额' : 'Amount'}</th><th /></tr></thead>
            <tbody>
              {stocks.map((r, i) => (
                <tr key={i}>
                  <td><DshSelect value={String(r.materialId)} onChange={v => setRow(stocks, setStocks, i, { materialId: Number(v) })} options={matOpts} /></td>
                  <td><DshSelect value={String(r.warehouseId)} onChange={v => setRow(stocks, setStocks, i, { warehouseId: Number(v) })} options={whOpts} /></td>
                  <td><DshInput value={r.batchNo} placeholder={zh ? '批次号' : 'Batch'} onChange={v => setRow(stocks, setStocks, i, { batchNo: v })} /></td>
                  <td><DshInput type="date" value={r.date} onChange={v => setRow(stocks, setStocks, i, { date: v })} /></td>
                  <td><DshInput value={r.qty} onChange={v => setRow(stocks, setStocks, i, { qty: v })} /></td>
                  <td><DshInput value={r.amount} onChange={v => setRow(stocks, setStocks, i, { amount: v })} /></td>
                  <td>{confirmed ? null : <span className="dsh-btn tx red" onClick={() => setStocks(s => s.filter((_, j) => j !== i))}>✕</span>}</td>
                </tr>
              ))}
              {stocks.length === 0 ? <tr><td colSpan={7} style={{ color: 'var(--fde-color-text-3)' }}>{zh ? '尚未录入商品期初' : 'No rows'}</td></tr> : null}
            </tbody>
          </table>
        </DshSectionCard>
      ) : null}

      {step === 2 || confirmed ? (
        <DshSectionCard title={t.open.step2} extra={confirmed ? null : <DshButton variant="text" onClick={() => setPartnersOpen(s => [...s, { partnerId: 0, receivable: '0', payable: '0', date: '' }])}>+ {zh ? '新增一行' : 'Add'}</DshButton>}>
          <table className="dsh-tbl">
            <thead><tr><th>{zh ? '往来单位' : 'Partner'}</th><th>{t.open.date}</th><th className="num">{zh ? '期初应收' : 'AR'}</th><th className="num">{zh ? '期初应付' : 'AP'}</th><th /></tr></thead>
            <tbody>
              {partnersOpen.map((r, i) => (
                <tr key={i}>
                  <td><DshSelect value={String(r.partnerId)} onChange={v => setRow(partnersOpen, setPartnersOpen, i, { partnerId: Number(v) })} options={pOpts} /></td>
                  <td><DshInput type="date" value={r.date} onChange={v => setRow(partnersOpen, setPartnersOpen, i, { date: v })} /></td>
                  <td><DshInput value={r.receivable} onChange={v => setRow(partnersOpen, setPartnersOpen, i, { receivable: v })} /></td>
                  <td><DshInput value={r.payable} onChange={v => setRow(partnersOpen, setPartnersOpen, i, { payable: v })} /></td>
                  <td>{confirmed ? null : <span className="dsh-btn tx red" onClick={() => setPartnersOpen(s => s.filter((_, j) => j !== i))}>✕</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </DshSectionCard>
      ) : null}

      {step === 3 || confirmed ? (
        <DshSectionCard title={t.open.step3} extra={confirmed ? null : <DshButton variant="text" onClick={() => { setAccForm({ code: '', name: '', category: '1', openingBalance: '0' }); setAccAddOpen(true) }}>+ {zh ? '新增账户' : 'Add account'}</DshButton>}>
          <table className="dsh-tbl">
            <thead><tr><th>{zh ? '编码' : 'Code'}</th><th>{zh ? '账户' : 'Account'}</th><th className="num">{zh ? '期初余额' : 'Opening'}</th><th /></tr></thead>
            <tbody>
              {accounts.map(a => (
                <tr key={a.id}>
                  <td className="mono">{a.code}</td>
                  <td>{a.name}</td>
                  <td>{confirmed
                    ? <span className="num">{a.openingBalance}</span>
                    : <DshInput value={a.openingBalance} onChange={v => onOpeningChange(a.id, v)} onBlur={() => void saveOpeningBalance(a)} />}</td>
                  <td>{confirmed ? null : <span className="dsh-btn tx red" onClick={() => void removeAccount(a)}>✕</span>}</td>
                </tr>
              ))}
              {accounts.length === 0 ? <tr><td colSpan={4} style={{ color: 'var(--fde-color-text-3)' }}>{zh ? '暂无账户，点击右上角「新增账户」' : 'No accounts — use "Add account"'}</td></tr> : null}
            </tbody>
          </table>
        </DshSectionCard>
      ) : null}

      {step === 4 || confirmed ? (
        <DshSectionCard title={t.open.step4}>
          <DshBanner tone={balanced ? 'b' : 'w'}>
            {zh ? '试算' : 'Trial'}：{zh ? '库存' : 'Stock'} {stockTotal.toFixed(2)} + {zh ? '往来净' : 'Partner net'} {partnerNet.toFixed(2)} {balanced ? '＝' : '≠'} {zh ? '账户' : 'Accounts'} {accountTotal.toFixed(2)} {balanced ? '✓ ' + t.open.balanced : ''}
          </DshBanner>
          <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end', flexWrap: 'wrap' }}>
            <DshField label={zh ? '库存' : 'Stock'}><span className="num">{stockTotal.toFixed(2)}</span></DshField>
            <DshField label={zh ? '往来净' : 'Partner net'}><span className="num">{partnerNet.toFixed(2)}</span></DshField>
            <DshField label={zh ? '账户' : 'Accounts'}><span className="num">{accountTotal.toFixed(2)}</span></DshField>
            <DshField label={t.open.date}>
              <DshInput type="date" value={openDate} onChange={v => void changeDate(v)} />
            </DshField>
          </div>
          <div style={{ fontSize: 12, color: 'var(--fde-color-text-3)', marginTop: 6 }}>{t.open.dateNote}</div>
          {accLoadErr ? <div style={{ fontSize: 12, color: 'var(--fde-color-warning, #d46b08)', marginTop: 6 }}>
            {zh ? '账户期初读取失败（可能无查看权限），账户合计暂按 0 计；确认建账以服务端试算为准' : 'Failed to load account openings; counted as 0. Server-side trial is authoritative.'}
          </div> : null}
        </DshSectionCard>
      ) : null}

      <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
        <DshButton disabled={step === 1} onClick={() => setStep(s => Math.max(1, s - 1))}>{t.open.prev}</DshButton>
        {confirmed ? null : <DshButton disabled={step === 4} onClick={() => setStep(s => Math.min(4, s + 1))}>{t.open.next}</DshButton>}
        <span style={{ flex: 1 }} />
        {!confirmed ? <>
          <DshButton disabled={busy} onClick={() => void saveDraft()}>{t.open.saveDraft}</DshButton>
          <DshButton variant="primary" disabled={busy || (step !== 4 || !balanced)} onClick={() => setConfirmOpen(true)}>{t.open.confirm}</DshButton>
        </> : <DshButton variant="primary" disabled>{zh ? '已建账' : 'Confirmed'}</DshButton>}
      </div>

      <DshDialog open={confirmOpen} title={t.open.confirm} onClose={() => setConfirmOpen(false)}
        footer={<><DshButton onClick={() => setConfirmOpen(false)}>{t.common.cancel}</DshButton>
          <DshButton variant="danger" disabled={busy} onClick={() => void doConfirm()}>{t.open.confirm}</DshButton></>}>
        <DshBanner tone="w">{t.open.warn}</DshBanner>
      </DshDialog>

      <DshDialog open={accAddOpen} title={zh ? '新增账户' : 'Add account'} onClose={() => setAccAddOpen(false)}
        footer={<><DshButton onClick={() => setAccAddOpen(false)}>{t.common.cancel}</DshButton>
          <DshButton variant="primary" disabled={busy || !accForm.name.trim()} onClick={() => void createAccount()}>{t.common.confirm}</DshButton></>}>
        <DshField label={zh ? '编码（留空自动生成）' : 'Code (auto if blank)'}><DshInput value={accForm.code} onChange={v => setAccForm(f => ({ ...f, code: v }))} /></DshField>
        <DshField label={zh ? '账户名称' : 'Account name'}><DshInput value={accForm.name} onChange={v => setAccForm(f => ({ ...f, name: v }))} /></DshField>
        <DshField label={zh ? '类别' : 'Category'}>
          <DshSelect value={accForm.category} onChange={v => setAccForm(f => ({ ...f, category: v }))}
            options={[{ value: '1', label: zh ? '银行' : 'Bank' }, { value: '2', label: zh ? '现金' : 'Cash' }, { value: '3', label: zh ? '第三方支付' : '3rd party' }]} />
        </DshField>
        <DshField label={zh ? '期初余额' : 'Opening balance'}><DshInput type="number" value={accForm.openingBalance} onChange={v => setAccForm(f => ({ ...f, openingBalance: v }))} /></DshField>
      </DshDialog>
    </DshPage>
  )
}

function setRow<T>(rows: T[], set: (v: T[]) => void, i: number, patch: Partial<T>) {
  set(rows.map((r, j) => j === i ? { ...r, ...patch } : r))
}

export function ReportsView() {
  return <div className="dsh-empty">报表 — 实现中</div>
}
void qs
void useMemo

// DshDialog 追加在组件末尾（C1 改造）
