const ADMIN_KEY = "admin"
const EXPIRATION_KEY = "expiration"

export function setAdminSession(code: string, expiration: number) {
  sessionStorage.setItem(ADMIN_KEY, code)
  sessionStorage.setItem(EXPIRATION_KEY, String(expiration))
}

export function clearAdminSession() {
  sessionStorage.removeItem(ADMIN_KEY)
  sessionStorage.removeItem(EXPIRATION_KEY)
}

export function getAdminSession(): {
  code: string
  expiration: number
} | null {
  const code = sessionStorage.getItem(ADMIN_KEY)
  const raw = Number(sessionStorage.getItem(EXPIRATION_KEY) ?? 0)

  if (!code || !Number.isFinite(raw) || raw <= 0) return null

  const expiration = raw < 1e12 ? raw * 1000 : raw
  if (Date.now() >= expiration) {
    clearAdminSession()
    return null
  }

  return { code, expiration }
}

export function getAdminCode() {
  return getAdminSession()?.code ?? ""
}
