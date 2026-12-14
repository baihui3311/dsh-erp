import React, { useEffect, useRef, useState } from 'react'

type Tone = 'g' | 'b' | 'n' | 'a' | 'r'

export function DshButton({ variant = 'ghost', disabled, onClick, children, title }: {
  variant?: 'primary' | 'ghost' | 'danger' | 'text'; disabled?: boolean; onClick?: () => void; title?: string; children: React.ReactNode
}) {
  const cls = variant === 'primary' ? 'pri' : variant === 'danger' ? 'dg' : variant === 'text' ? 'tx' : ''
  return <button className={`dsh-btn ${cls}`} disabled={disabled} title={title} onClick={onClick}>{children}</button>
}

export function DshInput({ value, onChange, placeholder, type = 'text', width, onEnter, onBlur, disabled }: {
  value: string; onChange: (v: string) => void; placeholder?: string; type?: string; width?: number; onEnter?: () => void; onBlur?: () => void; disabled?: boolean
}) {
  return (
    <input
      className="dsh-input" type={type} value={value} placeholder={placeholder} disabled={disabled}
      style={width ? { width } : undefined}
      onChange={e => onChange(e.target.value)}
      onKeyDown={e => { if (e.key === 'Enter') onEnter?.() }}
      onBlur={onBlur}
    />
  )
}

export function DshSelect({ value, onChange, options, width, disabled }: {
  value: string; onChange: (v: string) => void; options: { value: string; label: string }[]; width?: number; disabled?: boolean
}) {
  return (
    <select className="dsh-select" value={value} disabled={disabled} style={width ? { width } : undefined} onChange={e => onChange(e.target.value)}>
      {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  )
}

export function DshField({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return <div className="dsh-fld"><label className={required ? 'req' : ''}>{label}</label>{children}</div>
}

export function DshStatusTag({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return <span className={`dsh-tag ${tone}`}><i />{children}</span>
}

export function DshSegmented({ options, value, onChange }: {
  options: { value: string; label: string }[]; value: string; onChange: (v: string) => void
}) {
  return (
    <div className="dsh-seg">
      {options.map(o => <button key={o.value} className={o.value === value ? 'on' : ''} onClick={() => onChange(o.value)}>{o.label}</button>)}
    </div>
  )
}

export type Column<T> = { key: string; title: string; num?: boolean; render?: (row: T) => React.ReactNode }

export function DshDataTable<T>({ caption, columns, rows, loading, emptyText, rowKey, onRowClick, onRowDoubleClick, footer,
  selectable, selected, onSelect, onSelectAll, selectAllChecked }: {
  caption: string; columns: Column<T>[]; rows: T[]; loading?: boolean; emptyText?: string
  rowKey: (row: T, i: number) => string; onRowClick?: (row: T) => void; footer?: React.ReactNode
  selectable?: boolean; selected?: Set<string>; onSelect?: (key: string, checked: boolean) => void
  onSelectAll?: (checked: boolean) => void; selectAllChecked?: boolean
  onRowDoubleClick?: (row: T) => void
}) {
  if (loading) return <div className="dsh-loading">{emptyText ? '' : ''}<span>…</span></div>
  const chk = (checked: boolean, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void) => (
    <input type="checkbox" className="dsh-chk" checked={checked} onClick={e => e.stopPropagation()} onChange={onChange} />
  )
  return (
    <div className="dsh-tbl-wrap">
      <table className="dsh-tbl">
        <caption style={{ position: 'absolute', left: -9999 }}>{caption}</caption>
        <thead><tr>
          {selectable ? <th className="chk">{chk(!!selectAllChecked, () => onSelectAll?.(!selectAllChecked))}</th> : null}
          {columns.map(c => <th key={c.key} className={c.num ? 'num' : ''}>{c.title}</th>)}
        </tr></thead>
        <tbody>
          {rows.map((row, i) => {
            const key = rowKey(row, i)
            return (
              <tr key={key}
              className={[
                onRowClick ? 'click' : '',
                selectable && selected?.has(key) ? 'row-sel' : ''
              ].filter(Boolean).join(' ')}
              onClick={selectable && onSelect
                ? () => onSelect(key, !selected?.has(key))
                : onRowClick ? () => onRowClick(row) : undefined}
              onDoubleClick={onRowDoubleClick ? () => onRowDoubleClick(row) : undefined}>
                {selectable ? <td className="chk">{chk(!!selected?.has(key), e => onSelect?.(key, e.target.checked))}</td> : null}
                {columns.map(c => <td key={c.key} className={c.num ? 'num' : ''}>{c.render ? c.render(row) : (row as Record<string, unknown>)[c.key] as React.ReactNode}</td>)}
              </tr>
            )
          })}
        </tbody>
        {footer}
      </table>
      {rows.length === 0 && !loading ? <div className="dsh-empty">{emptyText ?? '—'}</div> : null}
    </div>
  )
}

export function DshPagination({ total, page, pages, onPage, labels }: {
  total: number; page: number; pages: number; onPage: (p: number) => void; labels: { total: string; page: string; of: string; prev: string; next: string }
}) {
  return (
    <div className="dsh-pg">
      <span>{labels.total} {total}</span>
      <span>{labels.page} <b>{page}</b> / {pages} {labels.of}</span>
      <span className={`lnk ${page > 1 ? '' : 'off'}`} onClick={() => page > 1 && onPage(page - 1)}>{labels.prev}</span>
      <span className={`lnk ${page < pages ? '' : 'off'}`} onClick={() => page < pages && onPage(page + 1)}>{labels.next}</span>
    </div>
  )
}

export function DshDialog({ open, title, subtitle, onClose, footer, children, wide, fill, x3 }: {
  open: boolean; title: string; subtitle?: string; onClose: () => void; footer?: React.ReactNode; children: React.ReactNode; wide?: boolean; fill?: boolean; x3?: boolean
}) {
  const [drag, setDrag] = useState({ x: 0, y: 0 })
  const dragRef = useRef<{ sx: number; sy: number; ox: number; oy: number } | null>(null)
  useEffect(() => { setDrag({ x: 0, y: 0 }) }, [open])
  const onHeadMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button')) return
    e.preventDefault()
    const s = { sx: e.clientX, sy: e.clientY, ox: drag.x, oy: drag.y }
    const move = (ev: MouseEvent) => setDrag({ x: s.ox + (ev.clientX - s.sx), y: s.oy + (ev.clientY - s.sy) })
    const up = () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseup', up)
    }
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseup', up)
  }
  if (!open) return null
  return (
    <div className="dsh-mask" onClick={onClose}>
      <div className={`dsh-dialog ${wide ? 'w' : ''} ${fill ? 'fill' : ''} ${x3 ? 'x3' : ''}`} style={{ transform: `translate(${drag.x}px, ${drag.y}px)` }} onClick={e => e.stopPropagation()}>
        <div className="dsh-dh" style={{ cursor: 'move', userSelect: 'none' }} onMouseDown={onHeadMouseDown}><b>{title}</b>{subtitle ? <small>{subtitle}</small> : null}<button className="x" onClick={onClose}>✕</button></div>
        <div className="dsh-dbody">{children}</div>
        {footer ? <div className="dsh-dfoot">{footer}</div> : null}
      </div>
    </div>
  )
}

export function DshDrawer({ open, title, subtitle, onClose, footer, children }: {
  open: boolean; title: string; subtitle?: string; onClose: () => void; footer?: React.ReactNode; children: React.ReactNode
}) {
  if (!open) return null
  return (
    <div className="dsh-mask right" onClick={onClose}>
      <div className="dsh-drawer" onClick={e => e.stopPropagation()}>
        <div className="dsh-dh"><b>{title}</b>{subtitle ? <small>{subtitle}</small> : null}<button className="x" onClick={onClose}>✕</button></div>
        <div className="dsh-dbody" style={{ padding: 16 }}>{children}</div>
        {footer ? <div className="dsh-dfoot">{footer}</div> : null}
      </div>
    </div>
  )
}

export function DshSectionCard({ title, extra, children }: { title: string; extra?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="dsh-card" style={{ marginBottom: 16 }}>
      <div className="dsh-card-h"><h3>{title}</h3>{extra ? <div className="x">{extra}</div> : null}</div>
      <div className="dsh-card-b">{children}</div>
    </div>
  )
}

export function DshPage({ title, sub, actions, children, compact }: {
  title: React.ReactNode; sub?: string; actions?: React.ReactNode; children: React.ReactNode; compact?: boolean
}) {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 12 }}>
        <h2 style={{ fontSize: 19, fontWeight: 600 }}>{title}</h2>
        {sub ? <span style={{ fontSize: 13, color: 'var(--fde-color-text-3)', marginLeft: 10 }}>{sub}</span> : null}
        <div className="no-print" style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>{actions}</div>
      </div>
      <div data-density={compact ? 'compact' : undefined}>{children}</div>
    </div>
  )
}

export function DshBanner({ tone = 'b', children }: { tone?: 'b' | 'w' | 'r'; children: React.ReactNode }) {
  return <div className={`dsh-banner ${tone}`}>{children}</div>
}

export function DshEmpty({ text }: { text: string }) {
  return <div className="dsh-empty">{text}</div>
}

export function DshKpis({ kpis }: { kpis: { label: string; value: React.ReactNode; tone?: string }[] }) {
  return (
    <div className="dsh-kpis">
      {kpis.map(k => (
        <div className="dsh-kpi" key={k.label}>
          <b className="num" style={k.tone === 'amber' ? { color: 'var(--fde-color-warning)' } : k.tone === 'blue' ? { color: 'var(--fde-color-primary)' } : undefined}>{k.value}</b>
          <span>{k.label}</span>
        </div>
      ))}
    </div>
  )
}

export function DshCard({ title, extra, children }: { title: string; extra?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="dsh-card">
      <div className="dsh-card-h"><h3>{title}</h3>{extra ? <div className="x">{extra}</div> : null}</div>
      {children}
    </div>
  )
}
