// 插件面板入口：宿主 __ModuleLoader__.load({ factory(require) }) 得到本模块
// React / react-dom 由宿主 require 提供（vite lib 构建时置为 external）
import React from 'react'
import { createRoot } from 'react-dom'
import { App } from './App'
import { SessionProvider } from './session'
import './fde.css'

export const PANEL_ID = 'dsh-plugin-m10-erp'
export const NS = 'dsh-plugin-m10-erp'

const locale = {
  zh: { panel: { title: 'M10 ERP' }, sidebar: { title: 'M10 ERP' } },
  en: { panel: { title: 'M10 ERP' }, sidebar: { title: 'M10 ERP' } }
}

function Root() {
  return React.createElement(
    'div',
    { className: 'fde-root', style: { height: '100%', width: '100%', overflow: 'auto' } },
    React.createElement(SessionProvider, null, React.createElement(App))
  )
}

// M10 品牌 Logo（黑底圆角方块 + 白字）
function M10Logo(size) {
  return React.createElement('div', {
    key: 'logo',
    style: {
      width: size, height: size, borderRadius: 6,
      background: '#0f1115', color: '#fff',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.32, fontWeight: 700, letterSpacing: '0.02em',
      flexShrink: 0, userSelect: 'none'
    }
  }, 'M10')
}

// 侧栏面板行条目：M10 Logo + 文字
function BrandEntry() {
  return React.createElement('div', {
    style: { display: 'flex', alignItems: 'center', gap: 10, padding: '2px 0', width: '100%' }
  }, [
    M10Logo(16),
    React.createElement('span', {
      style: { fontSize: 14, fontWeight: 600, color: 'rgba(23,26,29,.94)', whiteSpace: 'nowrap' }
    }, 'M10 ERP')
  ])
}

export const inject = ['slots', 'locale']

export async function apply(ctx) {
  ;(globalThis as any).__DSH_API_BASE__ = '/api/m10-erp'

  try {
    ctx?.slots?.inject?.('main', () => {
      ctx.slots.register({ name: 'main', key: NS, locale: NS }, () =>
        React.createElement(
          'div',
          { style: { height: '100%', width: '100%', display: 'flex' } },
          React.createElement(Root)
        )
      )
      return () => {}
    })
  } catch (e) { console.error('dsh-erp: inject main failed', e) }
  try {
    ctx?.slots?.inject?.('sidebar.panellist', () => {
      ctx.slots.register({
        name: 'sidebar.panellist',
        id: NS,
        order: 20,
        label: () => '',
        locale: NS
      }, () => React.createElement(BrandEntry))
      return () => {}
    })
  } catch (e) { console.error('dsh-erp: inject sidebar failed', e) }
}
