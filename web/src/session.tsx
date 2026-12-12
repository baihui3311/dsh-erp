import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { http, qs, setLang as setApiLang, silentUnlock, onAuthExpired, setToken } from './api'
import { I18nProvider, useSetLang, type Lang } from './i18n'
import { setDisplayTimeZone, setFmtLang } from './tz'

export type AppSettings = {
  language: Lang
  displayTimeZone: string
  autoLockMinutes: number
  onboarded: boolean
  ianaTimeZone?: string
  utcOffset?: string
  localTime?: string
}

type SessionState = {
  status: 'boot' | 'locked' | 'ready'
  settings: AppSettings
  unlock: (passcode: string) => Promise<boolean>
  lock: () => void
  saveSettings: (patch: Partial<AppSettings>) => Promise<void>
}

const Ctx = createContext<SessionState>({ status: 'boot', settings: { language: 'zh-CN', displayTimeZone: '', autoLockMinutes: 15, onboarded: true }, unlock: async () => false, lock: () => {}, saveSettings: async () => {} })

function applyDisplay(s: AppSettings) {
  setDisplayTimeZone(s.ianaTimeZone || s.displayTimeZone || null)
  setFmtLang(s.language)
}

async function loadSettings(): Promise<AppSettings> {
  try {
    const s = await http.get<AppSettings>('/system/settings')
    return {
      language: s.language as Lang, displayTimeZone: s.displayTimeZone, autoLockMinutes: s.autoLockMinutes,
      onboarded: (s as { onboarded?: boolean }).onboarded ?? true,
      ianaTimeZone: (s as { ianaTimeZone?: string }).ianaTimeZone, utcOffset: (s as { utcOffset?: string }).utcOffset,
      localTime: (s as { localTime?: string }).localTime
    }
  } catch {
    return { language: (localStorage.getItem('jxc.lang') as Lang) || 'zh-CN', displayTimeZone: '', autoLockMinutes: 15, onboarded: true }
  }
}

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<SessionState['status']>('boot')
  const [settings, setSettings] = useState<AppSettings>({ language: 'zh-CN', displayTimeZone: '', autoLockMinutes: 15, onboarded: true })

  useEffect(() => {
    onAuthExpired(() => setStatus('locked'))
    void (async () => {
      const ok = await silentUnlock()
      if (!ok) { setStatus('locked'); return }
      const s = await loadSettings()
      setSettings(s)
      applyDisplay(s)
      setApiLang(s.language)
      setStatus('ready')
    })()
  }, [])

  // 自动锁屏已取消：仅保留顶栏「锁定」按钮的手动锁屏

  const value = useMemo<SessionState>(() => ({
    status,
    settings,
    unlock: async (passcode: string) => {
      const res = await fetch(((globalThis as any).__DSH_API_BASE__ ?? '') + '/api/v1/session/unlock', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ passcode }) })
      if (!res.ok) return false
      const data = await res.json()
      setToken(data.token)
      const s = await loadSettings()
      setSettings(s)
      applyDisplay(s)
      setApiLang(s.language)
      setStatus('ready')
      return true
    },
    lock: () => setStatus('locked'),
    saveSettings: async (patch) => {
      await http.putVoid('/system/settings', {
        language: patch.language ?? settings.language,
        displayTimeZone: patch.displayTimeZone ?? settings.displayTimeZone,
        autoLockMinutes: patch.autoLockMinutes ?? settings.autoLockMinutes,
        onboarded: patch.onboarded ?? settings.onboarded
      })
      const s = await loadSettings()
      setSettings(s)
      applyDisplay(s)
      setApiLang(s.language)
    }
  }), [status, settings])

  return (
    <Ctx.Provider value={value}>
      <I18nProvider lang={settings.language} setLang={() => { void value.saveSettings({ language: settings.language === 'zh-CN' ? 'en-US' : 'zh-CN' }) }}>
        {children}
      </I18nProvider>
    </Ctx.Provider>
  )
}

export function useSession() { return useContext(Ctx) }

export function saveLanguage(lang: Lang) {
  setApiLang(lang)
  void http.putVoid('/system/settings', { language: lang })
}

export { qs }
