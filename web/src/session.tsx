import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { http, qs, setLang as setApiLang, silentUnlock } from './api'
import { I18nProvider, type Lang } from './i18n'
import { setDisplayTimeZone, setFmtLang } from './tz'

export type AppSettings = {
  language: Lang
  displayTimeZone: string
  onboarded: boolean
  ianaTimeZone?: string
  utcOffset?: string
  localTime?: string
}

type SessionState = {
  status: 'boot' | 'ready'
  settings: AppSettings
  saveSettings: (patch: Partial<AppSettings>) => Promise<void>
}

const Ctx = createContext<SessionState>({ status: 'boot', settings: { language: 'zh-CN', displayTimeZone: '', onboarded: true }, saveSettings: async () => {} })

function applyDisplay(s: AppSettings) {
  setDisplayTimeZone(s.ianaTimeZone || s.displayTimeZone || null)
  setFmtLang(s.language)
}

async function loadSettings(): Promise<AppSettings> {
  try {
    const s = await http.get<AppSettings>('/system/settings')
    return {
      language: s.language as Lang, displayTimeZone: s.displayTimeZone,
      onboarded: (s as { onboarded?: boolean }).onboarded ?? true,
      ianaTimeZone: (s as { ianaTimeZone?: string }).ianaTimeZone, utcOffset: (s as { utcOffset?: string }).utcOffset,
      localTime: (s as { localTime?: string }).localTime
    }
  } catch {
    return { language: (localStorage.getItem('jxc.lang') as Lang) || 'zh-CN', displayTimeZone: '', onboarded: true }
  }
}

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<SessionState['status']>('boot')
  const [settings, setSettings] = useState<AppSettings>({ language: 'zh-CN', displayTimeZone: '', onboarded: true })

  useEffect(() => {
    void (async () => {
      // 锁屏已整体退役：静默取令牌失败也不拦界面——后续 API 401 时会自动重试静默解锁
      await silentUnlock()
      const s = await loadSettings()
      setSettings(s)
      applyDisplay(s)
      setApiLang(s.language)
      setStatus('ready')
    })()
  }, [])

  const value = useMemo<SessionState>(() => ({
    status,
    settings,
    saveSettings: async (patch) => {
      await http.putVoid('/system/settings', {
        language: patch.language ?? settings.language,
        displayTimeZone: patch.displayTimeZone ?? settings.displayTimeZone,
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
