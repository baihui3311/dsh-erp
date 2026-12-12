import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { ApiError, asList, http, qs } from '../api'
import { useI18n } from '../i18n'
import {
  DshBanner, DshButton, DshDataTable, DshDialog, DshField, DshInput,
  DshPage, DshPagination, DshSelect, DshStatusTag
} from '../dsh'
import { printSheet, printList } from '../print'

type Row = Record<string, unknown>
type ImportResult = { total: number; success: number; failed: number; errors: { line: number; message: string }[] | null }
type FieldDef = { key: string; label: string; type?: 'text' | 'number' | 'select' | 'check'; required?: boolean; options?: { value: string; label: string }[]; inList?: boolean; num?: boolean; hint?: string; render?: (r: Row) => React.ReactNode }
type KindConfig = {
  title: string
  listPath: string
  detailPath?: (id: number) => string
  createPath: string
  updatePath?: (id: number) => string
  deletePath?: (id: number) => string
  activeFilter?: boolean
  approvePath?: (id: number) => string
  unapprovePath?: (id: number) => string
  exportPath?: string
  importPath?: string
  templateCsv?: string
  paged?: boolean
  columns: { key: string; label: string; num?: boolean; render?: (r: Row) => React.ReactNode }[]
  form: FieldDef[]
  toPayload: (v: Record<string, string>, row?: Row) => Record<string, unknown>
  fromRow?: (row: Row) => Record<string, string>
  newRow: () => Record<string, string>
  rowVersionKey?: string
}

const TAG = (v: unknown, on: string, off: string) =>
  <DshStatusTag tone={v ? 'n' : 'g'}>{v ? on : off}</DshStatusTag>

/// 编号可手工录入；留空则由服务端流水号按「前缀-年月-序号」生成
const codeField = (zh: boolean, prefix: string, max: number): FieldDef => ({
  key: 'code', label: zh ? '编号' : 'Code', type: 'text',
  hint: zh ? `留空自动生成 ${prefix}-YYYYMM-0001 · 不超过 ${max} 位` : `Blank = auto ${prefix}-YYYYMM-0001 · max ${max}`
})
const codeValue = (v: Record<string, string>) => (v.code ?? '').trim() || null

function useConfigs(lang: 'zh-CN' | 'en-US', uoms: { id: number; name: string }[], cats: { id: number; name: string }[]): Record<string, KindConfig> {
  const zh = lang === 'zh-CN'
  return useMemo(() => ({
    materials: {
      activeFilter: true,
      title: zh ? '物料' : 'Materials',
      listPath: '/materials', paged: true,
      detailPath: id => `/materials/${id}`,
      createPath: '/materials', updatePath: id => `/materials/${id}`,
      deletePath: id => `/materials/${id}`,
      exportPath: '/materials/export', importPath: '/materials/import',
      templateCsv: String.fromCharCode(65279) + ['编码,名称,规格,分类,基本单位,税率,安全库存,批次管理', 'M-DEMO,示例物料,,钢材,PCS,13,0,否'].join(String.fromCharCode(10)),
      approvePath: id => `/materials/${id}/approve`, unapprovePath: id => `/materials/${id}/unapprove`,
      rowVersionKey: 'rowVersion',
      columns: [
        { key: 'code', label: zh ? '编码' : 'Code' },
        { key: 'name', label: zh ? '名称' : 'Name' },
        { key: 'spec', label: zh ? '规格' : 'Spec' },
        { key: 'categoryName', label: zh ? '分类' : 'Category' },
        { key: 'unit', label: zh ? '基本单位' : 'Unit' },
        { key: 'taxRate', label: zh ? '税率%' : 'Tax%', num: true },
        { key: 'safetyStock', label: zh ? '安全库存' : 'Safety', num: true },
        { key: 'isBatchManaged', label: zh ? '批次' : 'Batch', render: (r: Row) => TAG(r.isBatchManaged, zh ? '按批次' : 'Batch', zh ? '不管理' : 'No') },
        { key: 'isActive', label: t0(zh), render: (r: Row) => TAG(r.isActive, zh ? '启用' : 'Active', zh ? '停用' : 'Inactive') }
      ],
      form: [
        codeField(zh, 'M', 32),
        { key: 'name', label: zh ? '物料名称' : 'Name', type: 'text', required: true },
        { key: 'spec', label: zh ? '规格' : 'Spec', type: 'text' },
        { key: 'baseUnitId', label: zh ? '基本单位' : 'Base unit', type: 'select', required: true, options: uoms.map(u => ({ value: String(u.id), label: u.name })) },
        { key: 'categoryId', label: zh ? '分类' : 'Category', type: 'select', options: [{ value: '', label: zh ? '未分类' : 'Uncategorized' }, ...cats.map(c => ({ value: String(c.id), label: c.name }))] },
        { key: 'taxRate', label: zh ? '税率%' : 'Tax %', type: 'number' },
        { key: 'safetyStock', label: zh ? '安全库存' : 'Safety stock', type: 'number' },
        { key: 'maxStock', label: zh ? '最高库存' : 'Max stock', type: 'number' },
        { key: 'isBatchManaged', label: zh ? '批次管理' : 'Batch managed', type: 'check' },
        { key: 'isActive', label: t0(zh), type: 'check' }
      ],
      toPayload: (v, row) => ({
        code: codeValue(v), name: v.name, spec: v.spec || null, baseUnitId: Number(v.baseUnitId),
        categoryId: v.categoryId ? Number(v.categoryId) : null, taxRate: Number(v.taxRate || 0),
        safetyStock: Number(v.safetyStock || 0), maxStock: Number(v.maxStock || 0),
        isBatchManaged: !!v.isBatchManaged, isActive: !!v.isActive, rowVersion: row?.rowVersion ?? null
      }),
      fromRow: r => ({
        code: String(r.code ?? ''),
        name: String(r.name ?? ''), spec: String(r.spec ?? ''), baseUnitId: String(r.baseUnitId ?? ''),
        categoryId: String(r.categoryId ?? ''), taxRate: String(r.taxRate ?? '0'), safetyStock: String(r.safetyStock ?? '0'),
        maxStock: String(r.maxStock ?? '0'), isBatchManaged: r.isBatchManaged ? '1' : '', isActive: r.isActive ? '1' : ''
      }),
      newRow: () => ({ code: '', name: '', spec: '', baseUnitId: uoms[0] ? String(uoms[0].id) : '', categoryId: '', taxRate: '13', safetyStock: '0', maxStock: '0', isBatchManaged: '', isActive: '1' })
    },
    partners: {
      activeFilter: true,
      title: zh ? '往来单位' : 'Partners',
      listPath: '/partners', paged: true,
      detailPath: id => `/partners/${id}`,
      createPath: '/partners', updatePath: id => `/partners/${id}`,
      deletePath: id => `/partners/${id}`,
      approvePath: id => `/partners/${id}/approve`, unapprovePath: id => `/partners/${id}/unapprove`,
      exportPath: '/partners/export', importPath: '/partners/import',
      templateCsv: String.fromCharCode(65279) + ['编码,名称,类型,税号,信用额度,地址,联系人,电话', 'P-DEMO,示例供应商,供应商,,5000,,联系人,13800000000'].join(String.fromCharCode(10)),
      rowVersionKey: 'rowVersion',
      columns: [
        { key: 'code', label: zh ? '编码' : 'Code' },
        { key: 'name', label: zh ? '名称' : 'Name' },
        { key: 'type', label: zh ? '类型' : 'Type', render: (r: Row) => <DshStatusTag tone={r.type === 1 ? 'a' : r.type === 2 ? 'b' : 'n'}>{r.type === 1 ? (zh ? '供应商' : 'Supplier') : r.type === 2 ? (zh ? '客户' : 'Customer') : (zh ? '供应商 / 客户' : 'Both')}</DshStatusTag> },
        { key: 'contact', label: zh ? '联系人' : 'Contact' },
        { key: 'creditLimit', label: zh ? '信用额度' : 'Credit', num: true },
        { key: 'isActive', label: t0(zh), render: (r: Row) => TAG(r.isActive, zh ? '启用' : 'Active', zh ? '停用' : 'Inactive') }
      ],
      form: [
        codeField(zh, 'P', 32),
        { key: 'name', label: zh ? '名称' : 'Name', type: 'text', required: true },
        { key: 'type', label: zh ? '类型' : 'Type', type: 'select', required: true, options: [{ value: '1', label: zh ? '供应商' : 'Supplier' }, { value: '2', label: zh ? '客户' : 'Customer' }, { value: '3', label: zh ? '供应商 / 客户' : 'Both' }] },
        { key: 'taxNo', label: zh ? '税号' : 'Tax no.', type: 'text' },
        { key: 'creditLimit', label: zh ? '信用额度' : 'Credit limit', type: 'number' },
        { key: 'address', label: zh ? '地址' : 'Address', type: 'text' },
        { key: 'contact', label: zh ? '默认联系人' : 'Contact', type: 'text' },
        { key: 'phone', label: zh ? '电话' : 'Phone', type: 'text' },
        { key: 'isActive', label: t0(zh), type: 'check' }
      ],
      toPayload: (v, row) => ({
        code: codeValue(v), name: v.name, type: Number(v.type || 1), taxNo: v.taxNo || null,
        creditLimit: Number(v.creditLimit || 0), address: v.address || null,
        contact: v.contact || null, phone: v.phone || null, isActive: !!v.isActive,
        contacts: null, rowVersion: row?.rowVersion ?? null
      }),
      fromRow: r => ({
        code: String(r.code ?? ''),
        name: String(r.name ?? ''), type: String(r.type ?? '1'), taxNo: String(r.taxNo ?? ''),
        creditLimit: String(r.creditLimit ?? '0'), address: String(r.address ?? ''),
        contact: String(r.contact ?? ''), phone: String(r.phone ?? ''), isActive: r.isActive ? '1' : ''
      }),
      newRow: () => ({ code: '', name: '', type: '1', taxNo: '', creditLimit: '0', address: '', contact: '', phone: '', isActive: '1' })
    },
    warehouses: {
      activeFilter: true,
      title: zh ? '仓库' : 'Warehouses',
      listPath: '/warehouses', paged: false,
      createPath: '/warehouses', updatePath: id => `/warehouses/${id}`,
      deletePath: id => `/warehouses/${id}`,
      approvePath: id => `/warehouses/${id}/approve`, unapprovePath: id => `/warehouses/${id}/unapprove`,
      exportPath: '/warehouses/export', importPath: '/warehouses/import',
      templateCsv: String.fromCharCode(65279) + ['编码,名称,允许负库存,启用库位,备注', 'WH-DEMO,示例仓库,否,否,'].join(String.fromCharCode(10)),
      rowVersionKey: 'rowVersion',
      columns: [
        { key: 'code', label: zh ? '编码' : 'Code' },
        { key: 'name', label: zh ? '名称' : 'Name' },
        { key: 'allowNegative', label: zh ? '允许负库存' : 'Neg.', render: (r: Row) => TAG(r.allowNegative, zh ? '允许' : 'Yes', zh ? '不允许' : 'No') },
        { key: 'isActive', label: t0(zh), render: (r: Row) => TAG(r.isActive, zh ? '启用' : 'Active', zh ? '停用' : 'Inactive') }
      ],
      form: [
        codeField(zh, 'WH', 16),
        { key: 'name', label: zh ? '仓库名称' : 'Name', type: 'text', required: true },
        { key: 'allowNegative', label: zh ? '允许负库存' : 'Allow negative', type: 'check' },
        { key: 'isActive', label: t0(zh), type: 'check' }
      ],
      toPayload: (v, row) => ({
        code: codeValue(v), name: v.name, allowNegative: !!v.allowNegative,
        isLocationEnabled: !!row?.isLocationEnabled, remark: null,
        isActive: !!v.isActive, rowVersion: row?.rowVersion ?? null
      }),
      fromRow: r => ({ code: String(r.code ?? ''), name: String(r.name ?? ''), allowNegative: r.allowNegative ? '1' : '', isActive: r.isActive ? '1' : '' }),
      newRow: () => ({ code: '', name: '', allowNegative: '', isActive: '1' })
    },
    accounts: {
      activeFilter: true,
      title: zh ? '账户档案' : 'Accounts',
      listPath: '/accounts', paged: false,
      createPath: '/accounts', updatePath: id => `/accounts/${id}`,
      deletePath: id => `/accounts/${id}`,
      approvePath: id => `/accounts/${id}/approve`, unapprovePath: id => `/accounts/${id}/unapprove`,
      exportPath: '/accounts/export', importPath: '/accounts/import',
      templateCsv: String.fromCharCode(65279) + ['编码,名称,类别,期初余额,默认', 'AC-DEMO,示例账户,银行,1000,是'].join(String.fromCharCode(10)),
      rowVersionKey: 'rowVersion',
      columns: [
        { key: 'code', label: zh ? '编码' : 'Code' },
        { key: 'name', label: zh ? '名称' : 'Name' },
        { key: 'openingBalance', label: zh ? '期初余额' : 'Opening', num: true },
        { key: 'currentBalance', label: zh ? '当前余额' : 'Current', num: true },
        { key: 'isDefault', label: zh ? '默认' : 'Default', render: (r: Row) => TAG(r.isDefault, zh ? '默认' : 'Default', '—') }
      ],
      form: [
        codeField(zh, 'AC', 32),
        { key: 'name', label: zh ? '账户名称' : 'Name', type: 'text', required: true },
        { key: 'category', label: zh ? '类别' : 'Category', type: 'select', required: true, options: [{ value: '1', label: zh ? '银行' : 'Bank' }, { value: '2', label: zh ? '现金' : 'Cash' }, { value: '3', label: zh ? '第三方' : '3rd party' }] },
        { key: 'openingBalance', label: zh ? '期初余额' : 'Opening balance', type: 'number' },
        { key: 'isDefault', label: zh ? '设为默认' : 'Default', type: 'check' }
      ],
      toPayload: (v, row) => ({
        code: codeValue(v), name: v.name, category: Number(v.category || 1),
        openingBalance: Number(v.openingBalance || 0), isDefault: !!v.isDefault,
        rowVersion: row?.rowVersion ?? null
      }),
      fromRow: r => ({
        code: String(r.code ?? ''),
        name: String(r.name ?? ''), category: String(r.category ?? '1'),
        openingBalance: String(r.openingBalance ?? '0'), isDefault: r.isDefault ? '1' : ''
      }),
      newRow: () => ({ code: '', name: '', category: '1', openingBalance: '0', isDefault: '' })
    },
    uoms: {
      activeFilter: true,
      title: zh ? '计量单位' : 'Units',
      listPath: '/uoms', paged: false,
      createPath: '/uoms', updatePath: id => `/uoms/${id}`,
      deletePath: id => `/uoms/${id}`,
      approvePath: id => `/uoms/${id}/approve`, unapprovePath: id => `/uoms/${id}/unapprove`,
      exportPath: '/uoms/export', importPath: '/uoms/import',
      templateCsv: String.fromCharCode(65279) + ['编码,名称,单位族', 'KG,千克,重量'].join(String.fromCharCode(10)),
      columns: [
        { key: 'code', label: zh ? '编码' : 'Code' },
        { key: 'name', label: zh ? '名称' : 'Name' },
        { key: 'unitFamily', label: zh ? '单位族' : 'Family' },
        { key: 'isActive', label: t0(zh), render: (r: Row) => TAG(r.isActive, zh ? '启用' : 'Active', zh ? '停用' : 'Inactive') }
      ],
      form: [
        { key: 'code', label: zh ? '编码' : 'Code', type: 'text', required: true, hint: zh ? '如 KG / M / L · 不超过 16 位' : 'e.g. KG / M / L · max 16' },
        { key: 'name', label: zh ? '名称' : 'Name', type: 'text', required: true },
        { key: 'unitFamily', label: zh ? '单位族' : 'Family', type: 'text', required: true },
        { key: 'isActive', label: t0(zh), type: 'check' }
      ],
      toPayload: v => ({ code: v.code, name: v.name, unitFamily: v.unitFamily, isActive: !!v.isActive }),
      fromRow: r => ({ code: String(r.code ?? ''), name: String(r.name ?? ''), unitFamily: String(r.unitFamily ?? ''), isActive: r.isActive ? '1' : '' }),
      newRow: () => ({ code: '', name: '', unitFamily: '', isActive: '1' })
    },
    handlers: {
      activeFilter: true,
      title: zh ? '经手人' : 'Handlers',
      listPath: '/staff', paged: true,
      createPath: '/staff', updatePath: id => `/staff/${id}`,
      deletePath: id => `/staff/${id}`,
      approvePath: id => `/staff/${id}/approve`, unapprovePath: id => `/staff/${id}/unapprove`,
      exportPath: '/staff/export', importPath: '/staff/import',
      templateCsv: String.fromCharCode(65279) + ['工号,姓名,电话', 'EMP-DEMO,示例经手人,'].join(String.fromCharCode(10)),
      rowVersionKey: undefined,
      columns: [
        { key: 'code', label: zh ? '工号' : 'No.' },
        { key: 'name', label: zh ? '姓名' : 'Name' },
        { key: 'phone', label: zh ? '电话' : 'Phone' },
        { key: 'isActive', label: zh ? '状态' : 'Status', render: (r: Row) => TAG(r.isActive, zh ? '在职' : 'Active', zh ? '离职' : 'Left') }
      ],
      form: [
        { ...codeField(zh, 'EMP', 32), label: zh ? '工号' : 'No.' },
        { key: 'name', label: zh ? '姓名' : 'Name', type: 'text', required: true },
        { key: 'phone', label: zh ? '电话' : 'Phone', type: 'text' },
        { key: 'isActive', label: t0(zh), type: 'check' }
      ],
      toPayload: (v, row) => ({
        code: codeValue(v), name: v.name, departmentId: null, positionTitle: null,
        phone: v.phone || null, isActive: v.isActive ? !!v.isActive : !!row?.isActive
      }),
      fromRow: r => ({ code: String(r.code ?? ''), name: String(r.name ?? ''), phone: String(r.phone ?? ''), isActive: r.isActive ? '1' : '' }),
      newRow: () => ({ code: '', name: '', phone: '', isActive: '1' })
    }
  }), [lang, uoms, cats])
}
function t0(zh: boolean) { return zh ? '状态' : 'Status' }

export function MasterPage({ kind }: { kind: string }) {
  const { lang } = useI18n()
  const [uoms, setUoms] = useState<{ id: number; name: string }[]>([])
  const [cats, setCats] = useState<{ id: number; name: string }[]>([])
  useEffect(() => {
    void Promise.allSettled([
      http.get<{ items: { id: number; name: string }[] }>('/uoms').then(x => setUoms(asList(x))),
      http.get<{ id: number; name: string }[]>('/material-categories').then(x => setCats(asList(x)))
    ])
  }, [])
  const cfgMap = useConfigs(lang, uoms, cats)
  const cfg = cfgMap[kind]

  if (!cfg) return <div className="dsh-empty">404</div>
  return <MasterCrud key={kind} cfg={cfg} />
}

function MasterCrud({ cfg }: { cfg: KindConfig }) {
  const { t, lang } = useI18n()
  const [rows, setRows] = useState<Row[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [keyword, setKeyword] = useState('')
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<{ values: Record<string, string>; row?: Row; id?: number } | null>(null)
  const [deleting, setDeleting] = useState<{ row: Row; id: number; step: boolean } | null>(null)
  const [error, setError] = useState('')
  const [activeFilter, setActiveFilter] = useState('true')
  const [sel, setSel] = useState<Set<string>>(new Set())
  const pageSize = 15

  const load = useCallback(async () => {
    setLoading(true)
    try {
      if (cfg.paged) {
        const d = await http.get<{ total: number; items: Row[] } | Row[]>(`${cfg.listPath}${qs({ keyword, page, size: pageSize, active: cfg.activeFilter ? activeFilter : '' })}`)
        const list = asList(d)
        setRows(list); setTotal(Array.isArray(d) ? list.length : (d as { total: number }).total)
      } else {
        const d = await http.get<Row[]>(`${cfg.listPath}${qs({ keyword, active: cfg.activeFilter ? activeFilter : '' })}`)
        setRows(asList(d)); setTotal(asList(d).length)
      }
    } finally { setLoading(false) }
  }, [cfg, keyword, page, activeFilter])

  useEffect(() => { void load() }, [load])

  async function openEdit(row?: Row) {
    setError('')
    if (row && cfg.detailPath) {
      try {
        const d = await http.get<{ material?: Row; partner?: Row }>(cfg.detailPath(row.id as number))
        const entity = (d.material ?? d.partner ?? row) as Row
        setEditing({ values: cfg.fromRow ? cfg.fromRow(entity) : {}, row: { ...entity, id: row.id }, id: row.id as number })
        return
      } catch { /* 回退行编辑 */ }
    }
    setEditing({ values: row && cfg.fromRow ? cfg.fromRow(row) : cfg.newRow(), row, id: row?.id as number | undefined })
  }

  async function save() {
    if (!editing) return
    setError('')
    try {
      const payload = cfg.toPayload(editing.values, editing.row)
      if (editing.id && cfg.updatePath) await http.putVoid(cfg.updatePath(editing.id), payload)
      else await http.post(cfg.createPath, payload)
      setEditing(null)
      await load()
    } catch (e) {
      setError(e instanceof ApiError ? `${e.message}` : '保存失败 / Save failed')
    }
  }

  const fileRef = React.useRef<HTMLInputElement>(null)
  const [importResult, setImportResult] = useState<ImportResult | null>(null)

  function downloadTemplate() {
    if (!cfg.templateCsv) return
    const blob = new Blob(['﻿' + cfg.templateCsv], { type: 'text/csv;charset=utf-8' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `${cfg.title}-导入模板.csv`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  async function onImportFile(file: File) {
    if (!cfg.importPath) return
    setError('')
    try {
      const res = await http.upload<ImportResult>(cfg.importPath, file)
      setImportResult(res)
      await load()
    } catch (e) {
      setImportResult(null)
      setError(e instanceof ApiError ? e.message : '导入失败')
    }
  }

  async function toggleApproveById(id: number, approve: boolean) {
    if (!cfg.approvePath || !cfg.unapprovePath) return
    setError('')
    try {
      await http.postVoid(approve ? cfg.approvePath(id) : cfg.unapprovePath(id))
      await load()
    } catch (e) { setError(e instanceof ApiError ? e.message : '操作失败') }
  }

  async function toggleApprove(approve: boolean) {
    if (!editing?.id || !cfg.approvePath || !cfg.unapprovePath) return
    setError('')
    try {
      await http.postVoid(approve ? cfg.approvePath(editing.id) : cfg.unapprovePath(editing.id))
      setEditing(null)
      await load()
    } catch (e) { setError(e instanceof ApiError ? e.message : '操作失败') }
  }

  async function doDelete() {
    if (!deleting?.id || !cfg.deletePath) return
    try { await http.del(cfg.deletePath(deleting.id)); setDeleting(null); await load() }
    catch (e) { setError(e instanceof ApiError ? e.message : '删除失败'); setDeleting(null) }
  }


  return (
    <DshPage title={cfg.title} compact
      actions={<>
        {cfg.exportPath ? <DshButton onClick={() => void http.download(cfg.exportPath!, `${cfg.title}.xlsx`)}>{t.common.export}</DshButton> : null}
        {cfg.importPath ? <>
          <DshButton onClick={downloadTemplate}>{lang === 'zh-CN' ? '下载模板' : 'Template'}</DshButton>
          <DshButton onClick={() => fileRef.current?.click()}>{lang === 'zh-CN' ? '导入' : 'Import'}</DshButton>
          <input ref={fileRef} type="file" accept=".csv" style={{ display: 'none' }}
            onChange={e => { const f = e.target.files?.[0]; if (f) void onImportFile(f); e.target.value = '' }} />
        </> : null}
        <DshButton onClick={() => printList()}>{t.common.print}</DshButton>
        <DshButton variant="primary" onClick={() => void openEdit()}>{t.common.create}</DshButton>
        {sel.size === 1 ? <>
          <DshButton onClick={() => { const id = Number([...sel][0]); openEdit({ id }); setSel(new Set()) }}>{lang === 'zh-CN' ? '编辑' : 'Edit'}</DshButton>
          {cfg.approvePath ? <>
            <DshButton onClick={() => void toggleApproveById(Number([...sel][0]), true)}>{lang === 'zh-CN' ? '审核' : 'Approve'}</DshButton>
            <DshButton onClick={() => void toggleApproveById(Number([...sel][0]), false)}>{lang === 'zh-CN' ? '取消审核' : 'Un-approve'}</DshButton>
          </> : null}
          {cfg.deletePath ? <DshButton variant="danger" onClick={() => { const id = Number([...sel][0]); const row = rows.find(r => Number(r.id) === id) ?? {}; setDeleting({ row, id, step: false }) }}>{lang === 'zh-CN' ? '删除' : 'Delete'}</DshButton> : null}
        </> : null}
      </>}>
      {error ? <DshBanner tone="r">{error}</DshBanner> : null}
      {importResult ? <DshBanner tone={importResult.failed ? 'w' : 'b'}>
        {`${lang === 'zh-CN' ? '导入完成' : 'Import done'}：${lang === 'zh-CN' ? '成功' : 'success'} ${importResult.success} / ${importResult.total}${importResult.failed && importResult.errors ? ' · ' + (lang === 'zh-CN' ? '首条错误' : 'first error') + ` 第 ${importResult.errors[0].line} 行：${importResult.errors[0].message}` : ''}`}
      </DshBanner> : null}
      <div className="dsh-filters">
        <DshInput value={keyword} placeholder={t.bill.keyword} onChange={setKeyword} onEnter={() => { setPage(1); void load() }} />
        {cfg.activeFilter ? <span className="dsh-f">{t.common.status}
          <DshSelect value={activeFilter} width={110} onChange={v => { setActiveFilter(v); setPage(1) }}
            options={[{ value: '', label: t.common.all }, { value: 'true', label: t.common.enabled }, { value: 'false', label: t.common.disabled }]} /></span> : null}
        {sel.size > 0 ? <span className="dsh-f" style={{ color: 'var(--fde-color-primary)', fontWeight: 600 }}>{lang === 'zh-CN' ? `已选 ${sel.size} 项` : `${sel.size} selected`}
          <button onClick={() => setSel(new Set())} style={{ border: 0, background: 'none', cursor: 'pointer', color: 'var(--fde-color-text-3)', marginLeft: 6 }}>{lang === 'zh-CN' ? '清除' : 'clear'}</button></span> : null}
        <DshButton onClick={() => { setPage(1); void load() }}>{t.common.query}</DshButton>
      </div>
      <DshDataTable
        caption={cfg.title} loading={loading} rowKey={(r, i) => String(r.id ?? i)} rows={rows}
        selectable selected={sel}
        onSelect={(k, c) => setSel(prev => { const n = new Set(prev); if (c) n.add(k); else n.delete(k); return n })}
        onSelectAll={c => setSel(c ? new Set(rows.map(r => String(r.id))) : new Set())}
        selectAllChecked={rows.length > 0 && rows.every(r => sel.has(String(r.id)))}
        onRowDoubleClick={row => { void openEdit(row); setSel(new Set([String(row.id)])) }}
        columns={[...cfg.columns.map(c => ({
          key: c.key, title: c.label, num: c.num,
          render: c.render ? (r: Row) => c.render!(r) : undefined
        })), ...(cfg.approvePath ? [{
          key: 'isApproved', title: lang === 'zh-CN' ? '审核' : 'Approved',
          render: (r: Row) => TAG(r.isApproved, lang === 'zh-CN' ? '已审核' : 'Locked', lang === 'zh-CN' ? '未审核' : '—')
        }] : [])]}
        footer={undefined}
      />
      {cfg.paged ? (
        <DshPagination total={total} page={page} pages={Math.max(1, Math.ceil(total / pageSize))} onPage={setPage}
          labels={{ total: t.common.total, page: t.common.page, of: t.common.of, prev: t.common.prev, next: t.common.next }} />
      ) : (
        <div className="dsh-pg"><span>{t.common.total} {rows.length}</span></div>
      )}

      <DshDialog open={!!editing} title={`${editing?.id ? t.common.edit : t.common.create} · ${cfg.title}`} onClose={() => setEditing(null)} wide
        footer={<>
          <DshButton onClick={() => setEditing(null)}>{t.common.cancel}</DshButton>
          {cfg.approvePath && editing?.id ? (
            (editing.row as Row | undefined)?.isApproved
              ? <DshButton variant="primary" onClick={() => void toggleApprove(false)}>{lang === 'zh-CN' ? '取消审核' : 'Un-approve'}</DshButton>
              : <>
                <DshButton onClick={() => void toggleApprove(true)}>{lang === 'zh-CN' ? '审核' : 'Approve'}</DshButton>
                <DshButton variant="primary" onClick={() => void save()}>{t.common.save}</DshButton>
              </>
          ) : <DshButton variant="primary" onClick={() => void save()}>{t.common.save}</DshButton>}
        </>}>
        {error ? <DshBanner tone="r">{error}</DshBanner> : null}
        <div className="dsh-grid g2">
          {cfg.form.map(f => {
            const dis = !!(editing?.row && (editing.row as Row).isApproved)
            return (
            <DshField key={f.key} label={f.label} required={f.required}>
              {f.type === 'select'
                ? <DshSelect value={editing?.values[f.key] ?? ''} options={f.options ?? []} disabled={dis}
                    onChange={v => setEditing(e => e ? { ...e, values: { ...e.values, [f.key]: v } } : e)} />
                : f.type === 'check'
                  ? <DshStatusTag tone={editing?.values[f.key] ? 'n' : 'g'}>
                      <span onClick={() => { if (!dis) setEditing(e => e ? { ...e, values: { ...e.values, [f.key]: e.values[f.key] ? '' : '1' } } : e) }} style={{ cursor: dis ? 'not-allowed' : 'pointer' }}>
                        {editing?.values[f.key] ? '✓' : '○'}
                      </span>
                    </DshStatusTag>
                  : <DshInput type={f.type === 'number' ? 'number' : 'text'} value={editing?.values[f.key] ?? ''} placeholder={f.hint} disabled={dis}
                      onChange={v => setEditing(e => e ? { ...e, values: { ...e.values, [f.key]: v } } : e)} />}
            </DshField>
            )
          })}
        </div>
      </DshDialog>

      <DshDialog open={!!deleting} title={`${t.common.del} · ${cfg.title}`} onClose={() => setDeleting(null)}
        footer={<>
          <DshButton onClick={() => setDeleting(null)}>{t.common.cancel}</DshButton>
          <DshButton variant="danger" onClick={() => (deleting?.step ? void doDelete() : setDeleting(d => d ? { ...d, step: true } : d))}>
            {deleting?.step ? `${t.common.del}?` : t.common.del}
          </DshButton>
        </>}>
        <DshBanner tone="w">{lang === 'zh-CN' ? '删除为「停用留痕」：历史单据保留，列表状态选「全部」时可见。' : 'Delete deactivates the record; history is kept.'}</DshBanner>
        <div style={{ fontSize: 13, color: 'var(--fde-color-text-2)', marginTop: 6 }}>
          {lang === 'zh-CN'
            ? '已审核的记录需先「取消审核」才能删除；被库存或单据引用的记录会被系统拦截，并提示具体原因。'
            : 'Un-approve first; referenced records will be rejected with a reason.'}
        </div>
        {deleting?.row && (deleting.row.code || deleting.row.name) ? (
          <div style={{ fontSize: 13, marginTop: 6 }}>
            {lang === 'zh-CN' ? '本次删除：' : 'Deleting: '}
            <span className="mono">{String(deleting.row.code ?? '')}</span> {String(deleting.row.name ?? '')}
          </div>
        ) : null}
      </DshDialog>
    </DshPage>
  )
}

function DshKpisUnused() { return null }
void DshKpisUnused

type DictItem = { id: number; code: string; name: string; taxRate: string | null; sort: number; isActive: boolean }
type CatItem = { id: number; code: string; name: string; sort: number }
const CAT_TAB = '__cat'

export function DictsView() {
  const { t, lang } = useI18n()
  const zh = lang === 'zh-CN'
  const [dicts, setDicts] = useState<{ code: string; name: string; itemCount: number }[]>([])
  const [cats, setCats] = useState<CatItem[]>([])
  const [active, setActive] = useState(CAT_TAB)
  const [items, setItems] = useState<DictItem[]>([])
  const [editing, setEditing] = useState<{ id?: number; code: string; name: string; taxRate: string; sort: string; isEdit: boolean } | null>(null)
  const [loading, setLoading] = useState(true)
  const [showOffDict, setShowOffDict] = useState(false)
  const isCat = active === CAT_TAB

  const loadDicts = useCallback(async () => {
    setDicts(asList(await http.get<{ code: string; name: string; itemCount: number }[]>('/dicts')))
  }, [])

  const loadCats = useCallback(async () => {
    setCats(asList(await http.get<CatItem[]>('/material-categories')))
  }, [])

  const loadItems = useCallback(async () => {
    if (!active || isCat) return
    setLoading(true)
    try { setItems(asList(await http.get<DictItem[]>(`/dicts/${active}/items`)).filter(i => i.isActive || showOffDict)) } finally { setLoading(false) }
  }, [active, isCat, showOffDict])

  useEffect(() => { void loadDicts() }, [loadDicts])
  useEffect(() => { void loadCats() }, [loadCats])
  useEffect(() => { void loadItems() }, [loadItems])

  async function saveItem() {
    if (!editing || !active) return
    try {
      if (isCat) {
        const payload = { code: editing.code, name: editing.name, sort: Number(editing.sort || 0) }
        if (editing.isEdit) await http.putVoid(`/material-categories/${editing.id}`, payload)
        else await http.post('/material-categories', payload)
        setEditing(null)
        await loadCats()
        return
      }
      if (editing.isEdit) await http.putVoid(`/dicts/${active}/items/${editing.id}`, { code: editing.code, name: editing.name, taxRate: editing.taxRate || null, sort: Number(editing.sort || 0), isActive: true })
      else await http.post(`/dicts/${active}/items`, { code: editing.code, name: editing.name, taxRate: editing.taxRate || null, sort: Number(editing.sort || 0) })
      setEditing(null)
      await Promise.all([loadItems(), loadDicts()])
    } catch (e) { setError2(e instanceof ApiError ? e.message : '保存失败') }
  }
  const [error2, setError2] = useState('')

  async function delRecord(id: number) {
    if (!active) return
    if (!window.confirm(zh ? '确认删除该记录？删除为「停用留痕」：历史保留；已审核需先取消审核，被引用会被拦截并提示原因。' : 'Delete this record? Delete deactivates it; referenced records are rejected with a reason.')) return
    try {
      await http.del(isCat ? `/material-categories/${id}` : `/dicts/${active}/items/${id}`)
      await Promise.all([isCat ? loadCats() : loadItems(), loadDicts()])
    } catch (e) { setError2(e instanceof ApiError ? e.message : '删除失败') }
  }

  return (
    <DshPage title={zh ? '数据字典' : 'Dictionaries'} compact
      actions={<DshButton variant="primary" onClick={() => setEditing({ code: '', name: '', taxRate: '', sort: '0', isEdit: false })}>{t.common.create}</DshButton>}>
      <div className="dsh-filters">
        <div className="dsh-seg">
          {[{ code: CAT_TAB, name: zh ? '物料分类' : 'Categories', itemCount: cats.length }, ...dicts].map(d => (
            <button key={d.code} className={d.code === active ? 'on' : ''} onClick={() => setActive(d.code)}>{d.name} {d.itemCount}</button>
          ))}
        </div>
        <label style={{ marginLeft: 10, fontSize: 13, color: 'var(--fde-color-text-2)', display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer' }}>
          <input type="checkbox" checked={showOffDict} onChange={e => setShowOffDict(e.target.checked)} /> {zh ? '显示已停用' : 'Show inactive'}
        </label>
      </div>
      {error2 ? <DshBanner tone="r">{error2}</DshBanner> : null}
      <DshDataTable caption={isCat ? (zh ? '物料分类' : 'Categories') : active} loading={isCat ? false : loading} rowKey={r => String(r.id)} rows={isCat ? cats : items}
        columns={isCat ? [
          { key: 'code', title: zh ? '编码' : 'Code', render: (r: Row) => <span className="mono">{String(r.code)}</span> },
          { key: 'name', title: zh ? '名称' : 'Name' },
          { key: 'sort', title: zh ? '排序' : 'Order', num: true },
          { key: '__op', title: zh ? '操作' : 'Ops', render: (r: Row) => (
            <span style={{ display: 'inline-flex', gap: 6 }}>
              <button className="dsh-btn tx" onClick={() => setEditing({ id: Number(r.id), code: String(r.code ?? ''), name: String(r.name ?? ''), taxRate: '', sort: String(r.sort ?? '0'), isEdit: true })}>{zh ? '编辑' : 'Edit'}</button>
              <button className="dsh-btn tx" onClick={() => void delRecord(Number(r.id))}>{zh ? '删除' : 'Delete'}</button>
            </span>
          ) }
        ] : [
          { key: 'code', title: zh ? '编码' : 'Code', render: (r: Row) => <span className="mono">{String(r.code)}</span> },
          { key: 'name', title: zh ? '名称' : 'Name' },
          { key: 'taxRate', title: zh ? '默认税率%' : 'Tax %', num: true, render: (r: Row) => String(r.taxRate ?? '—') },
          { key: 'sort', title: zh ? '排序' : 'Order', num: true },
          { key: 'isActive', title: t.common.status, render: (r: Row) => TAG(r.isActive, zh ? '启用' : 'Active', zh ? '停用' : 'Inactive') },
          { key: '__op', title: zh ? '操作' : 'Ops', render: (r: Row) => (
            <span style={{ display: 'inline-flex', gap: 6 }}>
              <button className="dsh-btn tx" onClick={() => setEditing({ id: Number(r.id), code: String(r.code ?? ''), name: String(r.name ?? ''), taxRate: r.taxRate != null ? String(r.taxRate) : '', sort: String(r.sort ?? '0'), isEdit: true })}>{zh ? '编辑' : 'Edit'}</button>
              <button className="dsh-btn tx" onClick={() => void delRecord(Number(r.id))}>{zh ? '删除' : 'Delete'}</button>
            </span>
          ) }
        ]} />
      <DshDialog open={!!editing} title={`${editing?.isEdit ? t.common.edit : t.common.create} · ${isCat ? (zh ? '物料分类' : 'Categories') : active}`} onClose={() => setEditing(null)} wide
        footer={<><DshButton onClick={() => setEditing(null)}>{t.common.cancel}</DshButton><DshButton variant="primary" onClick={() => void saveItem()}>{t.common.save}</DshButton></>}>
        <div className="dsh-grid g2">
          <DshField label={zh ? '编码' : 'Code'} required><DshInput value={editing?.code ?? ''} onChange={v => setEditing(e => e ? { ...e, code: v } : e)} /></DshField>
          <DshField label={zh ? '名称' : 'Name'} required><DshInput value={editing?.name ?? ''} onChange={v => setEditing(e => e ? { ...e, name: v } : e)} /></DshField>
          {!isCat ? <DshField label={zh ? '默认税率%' : 'Tax %'}><DshInput value={editing?.taxRate ?? ''} onChange={v => setEditing(e => e ? { ...e, taxRate: v } : e)} /></DshField> : null}
          <DshField label={zh ? '排序' : 'Order'}><DshInput value={editing?.sort ?? '0'} onChange={v => setEditing(e => e ? { ...e, sort: v } : e)} /></DshField>
        </div>
      </DshDialog>
    </DshPage>
  )
}

export function BatchRuleView() {
  const { t, lang } = useI18n()
  const zh = lang === 'zh-CN'
  const [prefix, setPrefix] = useState('')
  const [dateFormat, setDateFormat] = useState('YYYYMMDD')
  const [seqDigits, setSeqDigits] = useState('4')
  const [sample, setSample] = useState('')
  const [msg, setMsg] = useState('')

  useEffect(() => {
    void (async () => {
      try {
        const d = await http.get<{ prefix: string; dateFormat: string; seqDigits: number; sample: string }>('/batch-rule')
        setPrefix(d.prefix ?? ''); setDateFormat(d.dateFormat ?? 'YYYYMMDD'); setSeqDigits(String(d.seqDigits ?? 4)); setSample(d.sample ?? '')
      } catch { /* 保留默认 */ }
    })()
  }, [])

  const digits = Math.max(2, Math.min(8, Number(seqDigits) || 4))
  const preview = prefix + (dateFormat === 'YYYYMMDD' ? '20261212' : dateFormat === 'YYYYMM' ? '202612' : '') + '1'.padStart(digits, '0')

  async function save() {
    setMsg('')
    try {
      const r = await http.put<{ sample: string }>('/batch-rule', { prefix, dateFormat, seqDigits: digits })
      setSample(r.sample ?? preview)
      setMsg(zh ? '批次规则已保存。单据录入时批次号留空即按此规则自动生成。' : 'Batch rule saved.')
    } catch (e) { setMsg(e instanceof ApiError ? e.message : '保存失败') }
  }

  return (
    <DshPage title={zh ? '批次规则' : 'Batch Rule'} compact
      actions={<DshButton variant="primary" onClick={() => void save()}>{t.common.save}</DshButton>}>
      {msg ? <DshBanner tone="g">{msg}</DshBanner> : null}
      <div className="ai-card" style={{ textAlign: 'left', maxWidth: 620 }}>
        <DshField label={zh ? '前缀（可选）' : 'Prefix'}>
          <DshInput value={prefix} placeholder={zh ? '如 BJ-' : 'e.g. BJ-'} onChange={v => setPrefix(v)} />
        </DshField>
        <DshField label={zh ? '日期格式' : 'Date Format'}>
          <DshSelect value={dateFormat} onChange={v => setDateFormat(v)}
            options={[
              { value: 'YYYYMMDD', label: zh ? '年月日（4位年 + 2位月 + 2位日）' : 'YYYYMMDD' },
              { value: 'YYYYMM', label: zh ? '年月（4位年 + 2位月）' : 'YYYYMM' },
              { value: 'NONE', label: zh ? '不含日期' : 'No date' }
            ]} />
        </DshField>
        <DshField label={zh ? '流水号位数（2-8）' : 'Sequence Digits (2-8)'}>
          <DshInput value={seqDigits} onChange={v => setSeqDigits(v.replace(/\D/g, ''))} />
        </DshField>
        <div style={{ fontSize: 13, color: 'var(--fde-color-text-2)', marginTop: 8 }}>
          {zh ? '示例：' : 'Sample: '}<span className="mono" style={{ fontSize: 15 }}>{preview}</span>
        </div>
        <div style={{ fontSize: 12.5, color: 'var(--fde-color-text-3)', marginTop: 8 }}>
          {zh ? '单据录入时，批次管理物料的批次号留空即按此规则自动生成；流水号按日期段独立递增。' : 'Empty batch numbers are auto-generated on bill entry.'}
        </div>
      </div>
    </DshPage>
  )
}
