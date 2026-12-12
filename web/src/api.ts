// API 客户端：Bearer + Accept-Language + 401 静默解锁/唤起锁屏
export class ApiError extends Error {
  constructor(public status: number, public code: string, message: string, public traceId?: string) {
    super(message)
    this.name = 'ApiError'
  }
}

let token: string | null = localStorage.getItem('jxc.token')
let lang: 'zh-CN' | 'en-US' = (localStorage.getItem('jxc.lang') as 'zh-CN' | 'en-US') || 'zh-CN'
let onExpired: (() => void) | null = null

export function setToken(t: string | null) {
  token = t
  if (t) localStorage.setItem('jxc.token', t)
  else localStorage.removeItem('jxc.token')
}
export function getToken() { return token }
export function hasToken() { return !!token }
export function setLang(l: 'zh-CN' | 'en-US') { lang = l; localStorage.setItem('jxc.lang', l) }
export function currentLang() { return lang }
export function onAuthExpired(fn: () => void) { onExpired = fn }

// 插件 API 前缀是固定常量（server/index.js ROUTE_PREFIX_DEFAULT）。
// 新版宿主的面板窗口可能拿不到 currentScript 推导基址，此处必须有兜底。
const baseOf = () => ((globalThis as any).__DSH_API_BASE__ ?? '/api/m10-erp') + '/api/v1'

async function send<T>(method: string, path: string, body?: unknown, retry = true): Promise<T> {
  const headers = new Headers()
  if (body !== undefined) headers.set('Content-Type', 'application/json')
  headers.set('Accept-Language', lang.startsWith('zh') ? 'zh-CN' : 'en-US')
  if (token) headers.set('Authorization', `Bearer ${token}`)
  const res = await fetch(baseOf() + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body), credentials: 'include' })
  if (res.status === 401 && retry && !path.startsWith('/auth/') && !path.startsWith('/session/')) {
    const ok = await silentUnlock()
    if (ok) return send<T>(method, path, body, false)
    onExpired?.()
  }
  if (!res.ok) {
    let code = `HTTP_${res.status}`
    let message = res.statusText || 'Request failed'
    let traceId: string | undefined
    try {
      const data = await res.json()
      code = data.code ?? code
      message = data.message ?? message
      traceId = data.traceId
    } catch { /* 非 JSON 错误体 */ }
    throw new ApiError(res.status, code, message, traceId)
  }
  if (res.status === 204) return undefined as T
  return (await res.json()) as T
}

export const http = {
  get: <T>(path: string) => send<T>('GET', path),
  post: <T>(path: string, body?: unknown) => send<T>('POST', path, body),
  postVoid: (path: string, body?: unknown) => send<void>('POST', path, body),
  put: <T>(path: string, body?: unknown) => send<T>('PUT', path, body),
  putVoid: (path: string, body?: unknown) => send<void>('PUT', path, body),
  del: <T = void>(path: string) => send<T>('DELETE', path),
  async upload<T>(path: string, file: File): Promise<T> {
    const headers = new Headers()
    headers.set('Accept-Language', lang.startsWith('zh') ? 'zh-CN' : 'en-US')
    if (token) headers.set('Authorization', `Bearer ${token}`)
    const fd = new FormData()
    fd.append('file', file)
    const res = await fetch(baseOf() + path, { method: 'POST', headers, body: fd, credentials: 'include' })
    if (!res.ok) {
      let code = `HTTP_${res.status}`; let message = 'Import failed'
      try { const data = await res.json(); code = data.code ?? code; message = data.message ?? message } catch { /* ignore */ }
      throw new ApiError(res.status, code, message)
    }
    return (await res.json()) as T
  },
  async download(path: string, filename: string) {
    const headers = new Headers()
    headers.set('Accept-Language', lang.startsWith('zh') ? 'zh-CN' : 'en-US')
    if (token) headers.set('Authorization', `Bearer ${token}`)
    const res = await fetch(baseOf() + path, { headers, credentials: 'include' })
    if (!res.ok) throw new ApiError(res.status, `HTTP_${res.status}`, 'Export failed')
    const blob = await res.blob()
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
  }
}

// 单用户静默解锁：无口令或口令在内存中时自动取新令牌
let memoryPasscode: string | null = null
export function rememberPasscode(p: string | null) { memoryPasscode = p }

export async function silentUnlock(): Promise<boolean> {
  try {
    const res = await fetch(baseOf() + '/session/unlock', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ passcode: memoryPasscode ?? '' })
    })
    if (!res.ok) return false
    const data = await res.json()
    setToken(data.token)
    return true
  } catch { return false }
}

export function qs(params: Record<string, string | number | boolean | null | undefined>): string {
  const s = new URLSearchParams()
  for (const [k, v] of Object.entries(params)) {
    if (v !== null && v !== undefined && v !== '') s.set(k, String(v))
  }
  const text = s.toString()
  return text ? `?${text}` : ''
}

export function asList<T>(x: T[] | { items?: T[] } | null | undefined): T[] {
  if (Array.isArray(x)) return x
  if (x && Array.isArray((x as { items?: T[] }).items)) return (x as { items: T[] }).items
  return []
}
