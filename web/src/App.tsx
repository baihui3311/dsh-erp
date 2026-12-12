import React, { useEffect, useState } from 'react'
import { BrowserRouter, HashRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { LockScreen } from './views/LockScreen'
import { Workbench } from './views/Workbench'
import { AiBoard } from './views/AiBoard'
import { Bills } from './views/Bills'
import { FinanceBills } from './views/Finance'
import { Stock } from './views/Stock'
import { SettingsView, PeriodsView, AuditView } from './views/System'
import { MasterPage, DictsView } from './views/Masters'
import { OpeningWizard } from './views/Opening'
import { ReportsView } from './views/Reports'
import { useSession } from './session'
import { useI18n, type Zh } from './i18n'
import { systemTzId, tzOffsetLabel, useDisplayTimeZone } from './tz'

type NavItem = { group: string | null; label: string; path: string; key: string }

type GroupKind = 'base' | 'biz' | 'reports' | 'system'

/// 分类图标：基础资料=库、业务=单据、报表=柱图、系统=设置
function GrpIcon({ kind }: { kind: GroupKind }) {
  return (
    <svg className="ic" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor"
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {kind === 'base' && <><ellipse cx="8" cy="3.8" rx="5.2" ry="2" /><path d="M2.8 3.8v8.4c0 1.1 2.3 2 5.2 2s5.2-.9 5.2-2V3.8" /><path d="M2.8 8c0 1.1 2.3 2 5.2 2s5.2-.9 5.2-2" /></>}
      {kind === 'biz' && <><path d="M4.2 1.8h5l3.6 3.6v8.8H4.2z" /><path d="M9.2 1.8v3.6h3.6" /><path d="M6.2 8.4h4.2M6.2 11h2.8" /></>}
      {kind === 'reports' && <><path d="M2.5 13.5h11" /><path d="M4.8 13.5V8.2M8 13.5V4.5M11.2 13.5V6.5" /></>}
      {kind === 'system' && <><path d="M2.5 4.6h11M2.5 8h11M2.5 11.4h11" /><circle cx="6" cy="4.6" r="1.6" fill="var(--fde-color-surface)" /><circle cx="10.2" cy="8" r="1.6" fill="var(--fde-color-surface)" /><circle cx="5.4" cy="11.4" r="1.6" fill="var(--fde-color-surface)" /></>}
    </svg>
  )
}

const NAV_OPEN_KEY = 'jxc.nav.open'

/// 分类默认收缩，仅记住用户手动展开过的分组
function loadOpenGroups(): Record<string, boolean> {
  try { return JSON.parse(localStorage.getItem(NAV_OPEN_KEY) ?? '{}') as Record<string, boolean> } catch { return {} }
}

function navItems(t: import('./i18n').Zh): NavItem[] {
  return [
    { group: null, label: t.nav.ai, path: '/ai', key: 'aib' },
    { group: null, label: t.nav.workbench, path: '/', key: 'workbench' },
    { group: t.nav.base, label: t.nav.materials, path: '/master/materials', key: 'materials' },
    { group: t.nav.base, label: t.nav.partners, path: '/master/partners', key: 'partners' },
    { group: t.nav.base, label: t.nav.warehouses, path: '/master/warehouses', key: 'warehouses' },
    { group: t.nav.base, label: t.nav.accounts, path: '/master/accounts', key: 'accounts' },
    { group: t.nav.base, label: t.nav.uoms, path: '/master/uoms', key: 'uoms' },
    { group: t.nav.base, label: t.nav.dicts, path: '/master/dicts', key: 'dicts' },
    { group: t.nav.base, label: t.nav.handlers, path: '/master/handlers', key: 'handlers' },
    { group: t.nav.base, label: t.nav.opening, path: '/master/opening', key: 'opening' },
    { group: t.nav.biz, label: t.nav.bills, path: '/bills', key: 'bills' },
    { group: t.nav.biz, label: t.nav.po, path: '/bills?type=9', key: 'po' },
    { group: t.nav.biz, label: t.nav.pi, path: '/bills?type=1', key: 'pi' },
    { group: t.nav.biz, label: t.nav.pr, path: '/bills?type=5', key: 'pr' },
    { group: t.nav.biz, label: t.nav.so, path: '/bills?type=2', key: 'so' },
    { group: t.nav.biz, label: t.nav.sr, path: '/bills?type=6', key: 'sr' },
    { group: t.nav.biz, label: t.nav.transfer, path: '/bills?type=3', key: 'transfer' },
    { group: t.nav.biz, label: t.nav.stocktake, path: '/bills?type=4', key: 'stocktake' },
    { group: t.nav.biz, label: t.nav.finance, path: '/bills/finance', key: 'finance' },
    { group: t.nav.biz, label: t.nav.stock, path: '/stock', key: 'stock' },
    { group: t.nav.reports, label: t.report.r11, path: '/reports/dashboard', key: 'r11' },
    { group: t.nav.reports, label: t.report.r02, path: '/reports/summary', key: 'r02' },
    { group: t.nav.reports, label: t.report.r05, path: '/reports/io', key: 'r05' },
    { group: t.nav.reports, label: t.report.r12, path: '/reports/batch-summary', key: 'r12' },
    { group: t.nav.reports, label: t.report.r14, path: '/reports/batch-io', key: 'r14' },
    { group: t.nav.reports, label: t.report.r13, path: '/reports/batch-status', key: 'r13' },
    { group: t.nav.reports, label: t.report.r06, path: '/reports/purchase', key: 'r06' },
    { group: t.nav.reports, label: t.report.r07, path: '/reports/sales', key: 'r07' },
    { group: t.nav.reports, label: t.report.r09, path: '/reports/margin', key: 'r09' },
    { group: t.nav.reports, label: t.report.r08, path: '/reports/ar-ap', key: 'r08' },
    { group: t.nav.reports, label: t.report.r10, path: '/reports/turnover', key: 'r10' },
    { group: t.nav.reports, label: t.report.r03, path: '/reports/status', key: 'r03' },
    { group: t.nav.reports, label: t.report.r04, path: '/reports/aging', key: 'r04' },
    { group: t.nav.system, label: t.nav.settings, path: '/system/settings', key: 'settings' },
    { group: t.nav.system, label: t.nav.periods, path: '/system/periods', key: 'periods' },
    { group: t.nav.system, label: t.nav.audit, path: '/system/audit', key: 'audit' }
  ]
}

function isActive(pathname: string, search: string, itemPath: string): boolean {
  const [base, query] = itemPath.split('?')
  if (pathname !== base) return false
  const wanted = new URLSearchParams(query ?? '').get('type')
  const current = new URLSearchParams(search).get('type')
  if (wanted) return current === wanted
  return !current
}

/// 图标栏：AI 工作台
function AiRailIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <rect x="2" y="2" width="5" height="5" rx="1.2" /><rect x="9" y="2" width="5" height="5" rx="1.2" />
      <rect x="2" y="9" width="5" height="5" rx="1.2" /><path d="M11.5 9.5v5M9 12h5" strokeLinecap="round" />
    </svg>
  )
}

/// 图标栏：工作台（主页）
function HomeRailIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M2.5 7.5 8 2.5l5.5 5" /><path d="M4.2 7v6.3h7.6V7" />
    </svg>
  )
}

const MENU_OPEN_KEY = 'jxc.menu.open'

function Shell({ children }: { children: React.ReactNode }) {
  const { lock, saveSettings, settings } = useSession()
  const { lang, setLang, t } = useI18n()
  const location = useLocation()
  const items = navItems(t)
  const groups: (string | null)[] = []
  for (const it of items) if (!groups.includes(it.group)) groups.push(it.group)
  const current = items.filter(x => x.path !== '/').find(x => isActive(location.pathname, location.search, x.path)) ?? items.find(x => x.path === '/') ?? items[0]
  const grpKind: Record<string, GroupKind> = {
    [t.nav.base]: 'base', [t.nav.biz]: 'biz', [t.nav.reports]: 'reports', [t.nav.system]: 'system'
  }
  const [open, setOpen] = useState<Record<string, boolean>>(loadOpenGroups)
  // 左侧菜单默认隐藏，仅 LOGO 切换
  const [menuOpen, setMenuOpen] = useState(() => { try { return localStorage.getItem(MENU_OPEN_KEY) === '1' } catch { return false } })
  const toggleMenu = () => setMenuOpen(o => { try { localStorage.setItem(MENU_OPEN_KEY, o ? '0' : '1') } catch { /* 忽略 */ } return !o })

  useEffect(() => {
    try { localStorage.setItem(NAV_OPEN_KEY, JSON.stringify(open)) } catch { /* 隐私模式下忽略 */ }
  }, [open])

  useEffect(() => {
    const g = current.group
    if (!g) return
    setOpen(prev => (prev[g] ? prev : { ...prev, [g]: true }))
  }, [current.group])

  return (
    <div className="shell">
      <aside className="rail">
        <button type="button" className="rail-logo" title={menuOpen ? (lang === 'zh-CN' ? '收起菜单' : 'Collapse menu') : (lang === 'zh-CN' ? '展开菜单' : 'Expand menu')} onClick={toggleMenu}>M10</button>
        <Link to="/ai" className={'rail-item' + (current.key === 'aib' ? ' on' : '')} title={t.nav.ai}
          onClick={() => { try { window.dispatchEvent(new CustomEvent('m10.ai.reset')) } catch { /* 忽略 */ } }}><AiRailIcon /></Link>
        <Link to="/" className={'rail-item' + (current.key === 'workbench' ? ' on' : '')} title={t.nav.workbench}><HomeRailIcon /></Link>
        <Link to="/master/materials" className={'rail-item' + (location.pathname.startsWith('/master') ? ' on' : '')} title={t.nav.base}><GrpIcon kind="base" /></Link>
        <Link to="/bills" className={'rail-item' + ((location.pathname.startsWith('/bills') || location.pathname.startsWith('/stock')) ? ' on' : '')} title={t.nav.biz}><GrpIcon kind="biz" /></Link>
        <Link to="/reports/dashboard" className={'rail-item' + (location.pathname.startsWith('/reports') ? ' on' : '')} title={t.nav.reports}><GrpIcon kind="reports" /></Link>
        <Link to="/system/settings" className={'rail-item' + (location.pathname.startsWith('/system') ? ' on' : '')} title={t.nav.system}><GrpIcon kind="system" /></Link>
        <div style={{ flex: 1 }} />
      </aside>
      {menuOpen ? <aside className="side">
        <div className="brand"><div className="mark">M10</div><div><b>M10 ERP</b><small>{lang === 'zh-CN' ? '进销存' : 'Inventory'}</small></div></div>
        {groups.map(g => {
          const inGroup = items.filter(x => x.group === g)
          if (g === null) return inGroup.map(it => (
            <Link key={it.key} to={it.path} className={isActive(location.pathname, location.search, it.path) ? 'on' : ''}
              onClick={it.key === 'aib' ? () => { try { window.dispatchEvent(new CustomEvent('m10.ai.reset')) } catch { /* 忽略 */ } } : undefined}>{it.label}</Link>
          ))
          const expanded = !!open[g]
          const activeHere = inGroup.some(it => isActive(location.pathname, location.search, it.path))
          return (
            <div key={g} className={'navgrp' + (expanded ? ' on' : '')}>
              <button type="button" className={'grp' + (activeHere && !expanded ? ' hit' : '')} aria-expanded={expanded}
                onClick={() => setOpen(prev => ({ ...prev, [g]: !prev[g] }))}>
                <GrpIcon kind={grpKind[g] ?? 'base'} />
                <span className="nm">{g}</span>
                <span className="cnt">{inGroup.length}</span>
                <svg className="chev" width="10" height="10" viewBox="0 0 10 10" aria-hidden><path d="M3 1.5 6.5 5 3 8.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              {expanded ? inGroup.map(it => (
                <Link key={it.key} to={it.path} className={isActive(location.pathname, location.search, it.path) ? 'on' : ''}>{it.label}</Link>
              )) : null}
            </div>
          )
        })}
        <div style={{ flex: 1 }} />
        <div className="side-foot">
          {settings.displayTimeZone || systemTzId()} · {tzOffsetLabel()}
        </div>
      </aside> : null}
      <div className="main">
        <div className="topbar">
          <h1>{current.label}</h1>
          <div className="tools">
            <button className="dsh-btn sm" style={{ border: 0 }} onClick={() => setLang(lang === 'zh-CN' ? 'en-US' : 'zh-CN')}>
              {lang === 'zh-CN' ? <>中 | <b>EN</b></> : <><b>中</b> | EN</>}
            </button>
            <button className="dsh-btn sm" onClick={() => { void saveSettings({}); lock() }}>{t.common.lock}</button>
            <Link to="/system/settings"><button className="dsh-btn sm">{t.common.settings}</button></Link>
          </div>
        </div>
        <div className="content">{children}</div>
      </div>
    </div>
  )
}

function routeTitle(pathname: string, t: Zh): string {
  const items = navItems(t)
  return (items.filter(x => x.path !== '/').find(x => pathname.startsWith(x.path)) ?? items[0]).label
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Workbench />} />
      <Route path="/ai" element={<AiBoard />} />
      <Route path="/bills" element={<Bills />} />
      <Route path="/bills/finance" element={<FinanceBills />} />
      <Route path="/stock" element={<Stock />} />
      <Route path="/master/materials" element={<MasterPage kind="materials" />} />
      <Route path="/master/partners" element={<MasterPage kind="partners" />} />
      <Route path="/master/warehouses" element={<MasterPage kind="warehouses" />} />
      <Route path="/master/accounts" element={<MasterPage kind="accounts" />} />
      <Route path="/master/uoms" element={<MasterPage kind="uoms" />} />
      <Route path="/master/dicts" element={<DictsView />} />
      <Route path="/master/handlers" element={<MasterPage kind="handlers" />} />
      <Route path="/master/opening" element={<OpeningWizard />} />
      <Route path="/reports/:report" element={<ReportsView />} />
      <Route path="/system/settings" element={<SettingsView />} />
      <Route path="/system/periods" element={<PeriodsView />} />
      <Route path="/system/audit" element={<AuditView />} />
      <Route path="*" element={<div className="dsh-empty">404</div>} />
    </Routes>
  )
}

class Boundary extends React.Component<{ children: React.ReactNode }, { msg: string | null }> {
  state = { msg: null as string | null }
  static getDerivedStateFromError(e: unknown) { return { msg: e instanceof Error ? (e.stack || e.message) : String(e) } }
  render() {
    const msg = this.state.msg
    return msg ? <pre id="boundary-err" style={{ padding: 16, fontSize: 13, whiteSpace: 'pre-wrap' }}>{msg.slice(0, 600)}</pre> : this.props.children
  }
}

export function App() {
  const { status } = useSession()
  useDisplayTimeZone()
  if (status === 'boot') return null
  if (status === 'locked') return <LockScreen />
  const Router = (globalThis as any).__DSH_PLUGIN__ ? HashRouter : BrowserRouter
  return (
    <Router>
      <Shell>
        <Boundary><AppRoutes /></Boundary>
      </Shell>
    </Router>
  )
}

export function Placeholder({ title }: { title: string }) {
  return <div className="dsh-empty">{title}</div>
}
