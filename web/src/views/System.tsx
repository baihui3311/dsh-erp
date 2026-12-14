import React, { useCallback, useEffect, useState } from 'react'
import { ApiError, http, qs } from '../api'
import { useSession } from '../session'
import { useI18n } from '../i18n'
import { useLang, useSetLang } from '../i18n'
import { currentPeriod, fmtDateTime } from '../tz'
import {
  DshBanner, DshButton, DshDataTable, DshDialog, DshField, DshInput,
  DshPage, DshPagination, DshSelect, DshStatusTag
} from '../dsh'

export function SettingsView() {
  const [backups, setBackups] = useState<{ name: string; sizeBytes: number; createdAt: string }[]>([])
  const [busyBk, setBusyBk] = useState(false)
  const [bkError, setBkError] = useState('')
  const lastBackup = backups[0]?.createdAt
  const { t } = useI18n()
  const { settings, saveSettings } = useSession()
  const lang = useLang()
  const setLang = useSetLang()
  const [timezones, setTimezones] = useState<{ id: string; ianaId: string; displayName: string; baseUtcOffset: string; isSystem: boolean }[]>([])
  const [note, setNote] = useState('')

  useEffect(() => {
    void http.get<{ id: string; ianaId: string; displayName: string; baseUtcOffset: string; isSystem: boolean }[]>('/system/timezones')
      .then(setTimezones)
      .catch(() => {})
    void http.get<{ name: string; sizeBytes: number; createdAt: string }[]>('/system/backups')
      .then(setBackups)
      .catch(() => {})
  }, [])

  async function doBackup() {
    setBusyBk(true); setBkError('')
    try {
      await http.post('/system/backups')
      setBackups(await http.get('/system/backups'))
      setNote(lang === 'zh-CN' ? '备份完成' : 'Backup completed')
    } catch (e) { setBkError(e instanceof ApiError ? e.message : '备份失败') } finally { setBusyBk(false) }
  }

  return (
    <DshPage title={t.sys.settings} sub={`${t.sys.language} · ${t.sys.tz} · ${t.sys.data}`}>
      {note ? <DshBanner tone="b">{note}</DshBanner> : null}

      <div className="dsh-card" style={{ marginBottom: 12 }}>
        <div className="dsh-card-h"><h3>{t.sys.language}</h3></div>
        <div className="dsh-card-b">
          <div className="dsh-set-row" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ width: 180, color: 'var(--fde-color-text-2)' }}>{t.sys.language}</span>
            <DshSelect value={lang} width={180} onChange={v => { setLang(v as never); void saveSettings({ language: v as never }) }}
              options={[{ value: 'zh-CN', label: '中文（简体）' }, { value: 'en-US', label: 'English' }]} />
          </div>
        </div>
      </div>

      <div className="dsh-card" style={{ marginBottom: 12 }}>
        <div className="dsh-card-h"><h3>{t.sys.tz}</h3></div>
        <div className="dsh-card-b">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
            <span style={{ width: 180, color: 'var(--fde-color-text-2)' }}>{t.sys.tz}</span>
            <DshSelect value={settings.displayTimeZone} width={420}
              onChange={v => { const z = timezones.find(x => x.id === v); void saveSettings({ displayTimeZone: v }); setNote(lang === 'zh-CN' ? `显示时区已切换为 ${z?.displayName ?? v}，单据时间已按该时区呈现` : `Display time zone switched to ${z?.displayName ?? v}; bill timestamps now render in this zone`) }}
              options={timezones.map(tz => ({ value: tz.id, label: tz.displayName + (tz.isSystem ? (lang === 'zh-CN' ? ' · 本机' : ' · This PC') : '') }))} />
          </div>
          <div style={{ display: 'flex', gap: 18, fontSize: 13, color: 'var(--fde-color-text-2)', marginBottom: 6 }} className="mono">
            <span>{t.sys.tzNow}：{fmtDateTime(new Date().toISOString())}</span>
            <span>{settings.utcOffset ?? '—'}</span>
            <span>{settings.ianaTimeZone ?? '—'}</span>
          </div>
          <div style={{ fontSize: 13, color: 'var(--fde-color-text-3)' }}>{t.sys.tzNote}</div>
        </div>
      </div>

      <div className="dsh-card" style={{ marginBottom: 12 }}>
        <div className="dsh-card-h"><h3>{t.sys.data}</h3>
          <div className="x"><DshButton variant="primary" disabled={busyBk} onClick={() => void doBackup()}>{t.sys.backup}</DshButton></div>
        </div>
        <div className="dsh-card-b">
          <div style={{ fontSize: 14, color: 'var(--fde-color-text-2)', marginBottom: 8 }}>{t.sys.dbfile}：…\jxc.db（SQLite · WAL）</div>
          <div style={{ fontSize: 13, color: 'var(--fde-color-text-3)', marginBottom: 6 }}>{t.sys.lastBackup}：{lastBackup ? fmtDateTime(lastBackup) : '—'}</div>
          {bkError ? <DshBanner tone="r">{bkError}</DshBanner> : null}
          <table className="dsh-tbl">
            <thead><tr><th>{lang === 'zh-CN' ? '备份文件' : 'File'}</th><th className="num">{lang === 'zh-CN' ? '大小' : 'Size'}</th><th>{t.sys.time}</th></tr></thead>
            <tbody>
              {backups.map(b => (
                <tr key={b.name}>
                  <td className="mono">{b.name}</td>
                  <td className="num">{(b.sizeBytes / 1024).toFixed(0)} KB</td>
                  <td className="mono">{fmtDateTime(b.createdAt)}</td>
                </tr>
              ))}
              {backups.length === 0 ? <tr><td colSpan={3} style={{ color: 'var(--fde-color-text-3)' }}>—</td></tr> : null}
            </tbody>
          </table>
        </div>
      </div>
    </DshPage>
  )
}

export function PeriodsView() {
  const { t } = useI18n()
  const [rows, setRows] = useState<{ period: string; isClosed: boolean; closedAt: string | null }[]>([])
  const [loading, setLoading] = useState(true)
  const [pending, setPending] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    try { setRows(await http.get('/stock/periods')) } finally { setLoading(false) }
  }, [])
  useEffect(() => { void load() }, [load])

  async function doClose(period: string) {
    setBusy(true)
    try { await http.postVoid(`/stock/periods/${period}/close`); setPending(null); await load() } finally { setBusy(false) }
  }
  async function doReopen(period: string) {
    setBusy(true)
    try { await http.postVoid(`/stock/periods/${period}/reopen`); await load() } finally { setBusy(false) }
  }

  const current = currentPeriod()

  return (
    <DshPage title={t.sys.periods} sub={t.sys.periodClosedNote}>
      <table className="dsh-tbl">
        <thead><tr><th>期间</th><th>{t.common.status}</th><th>结账时间</th><th>操作</th></tr></thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.period}>
              <td className="mono">{r.period.slice(0, 4)}-{r.period.slice(4)}</td>
              <td>
                <DshStatusTag tone={r.isClosed ? 'b' : 'g'}>{r.isClosed ? t.sys.closed : t.sys.open}</DshStatusTag>
                {r.period === current ? <span className="dsh-tag b" style={{ marginLeft: 6 }}><i />{t.sys.current}</span> : null}
              </td>
              <td className="mono muted">{r.isClosed && r.closedAt ? fmtDateTime(r.closedAt) : '—'}</td>
              <td>{r.isClosed
                ? <DshButton disabled={busy} onClick={() => void doReopen(r.period)}>{t.sys.reopenPeriod}</DshButton>
                : <DshButton variant="danger" disabled={busy} onClick={() => setPending(r.period)}>{t.sys.closePeriod}</DshButton>}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 && !loading ? <div className="dsh-empty">—</div> : null}

      <DshDialog open={!!pending} title={`${t.sys.closePeriod} ${pending?.slice(0, 4)}-${pending?.slice(4)}`} onClose={() => setPending(null)}
        footer={<><DshButton onClick={() => setPending(null)}>{t.common.cancel}</DshButton><DshButton variant="danger" disabled={busy} onClick={() => pending && void doClose(pending)}>{t.common.confirm}</DshButton></>}>
        <DshBanner tone="w">结账后该期间单据禁止审核 / 执行 / 冲回；须按月顺序结账，不能晚于当前期间；反结账须从最近的已结期间开始。</DshBanner>
      </DshDialog>
    </DshPage>
  )
}

export function AuditView() {
  const { t } = useI18n()
  const [action, setAction] = useState('')
  const [keyword, setKeyword] = useState('')
  const [page, setPage] = useState(1)
  const [data, setData] = useState<{ total: number; items: { id: number; createdAt: string; userName: string | null; action: string; target: string; detail: string | null }[] }>({ total: 0, items: [] })
  const [loading, setLoading] = useState(true)
  const pageSize = 50

  const load = useCallback(async () => {
    setLoading(true)
    try { setData(await http.get(`/system/audit-logs${qs({ action, keyword, page, size: pageSize })}`)) } finally { setLoading(false) }
  }, [action, keyword, page])
  useEffect(() => { void load() }, [load])

  const tone = (a: string) => /delete|void|reverse/.test(a) ? 'r' : /create/.test(a) ? 'n' : /approve|execute|login/.test(a) ? 'b' : 'g'

  return (
    <DshPage title={t.sys.audit} sub={t.sys.readonly}
      actions={<DshButton onClick={() => void load()}>{t.common.refresh}</DshButton>}>
      <div className="dsh-filters">
        <DshInput value={action} placeholder="操作前缀，如 bill." onChange={setAction} onEnter={() => { setPage(1); void load() }} />
        <DshInput value={keyword} placeholder="对象 / 说明关键字" onChange={setKeyword} onEnter={() => { setPage(1); void load() }} />
        <DshButton onClick={() => { setPage(1); void load() }}>{t.common.query}</DshButton>
      </div>
      <DshDataTable caption={t.sys.audit} loading={loading} rowKey={r => String(r.id)} rows={data.items}
        columns={[
          { key: 'createdAt', title: t.sys.time, render: r => <span className="mono">{fmtDateTime(r.createdAt)}</span> },
          { key: 'userName', title: t.sys.operator, render: r => r.userName ?? '本机用户' },
          { key: 'action', title: t.sys.action, render: r => <DshStatusTag tone={tone(r.action) as 'r' | 'n' | 'b' | 'g'}>{r.action}</DshStatusTag> },
          { key: 'target', title: t.sys.target },
          { key: 'detail', title: t.sys.detail, render: r => r.detail ?? <span className="faint">—</span> }
        ]} />
      <DshPagination total={data.total} page={page} pages={Math.max(1, Math.ceil(data.total / pageSize))} onPage={setPage}
        labels={{ total: t.common.total, page: t.common.page, of: t.common.of, prev: t.common.prev, next: t.common.next }} />
    </DshPage>
  )
}
