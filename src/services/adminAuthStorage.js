const SESSION_HINT_KEY = 'portfolioAdminSessionHint'
const ADMIN_TOKEN_KEY = 'portfolioAdminToken'
const SESSION_TIMEOUT_MS = 30 * 60 * 1000

export function saveSessionHint(expiresAt) {
  try {
    sessionStorage.setItem(
      SESSION_HINT_KEY,
      JSON.stringify({ expiresAt: expiresAt || Date.now() + SESSION_TIMEOUT_MS }),
    )
  } catch {
    // ignore unavailable storage
  }
}

export function clearSessionHint() {
  try {
    sessionStorage.removeItem(SESSION_HINT_KEY)
  } catch {
    // ignore unavailable storage
  }
}

export function getSessionHint() {
  try {
    return JSON.parse(sessionStorage.getItem(SESSION_HINT_KEY))
  } catch {
    return null
  }
}

export function saveAdminToken(token) {
  try {
    if (token) {
      sessionStorage.setItem(ADMIN_TOKEN_KEY, token)
    }
  } catch {
    // ignore unavailable storage
  }
}

export function getAdminToken() {
  try {
    return sessionStorage.getItem(ADMIN_TOKEN_KEY)
  } catch {
    return null
  }
}

export function clearAdminToken() {
  try {
    sessionStorage.removeItem(ADMIN_TOKEN_KEY)
  } catch {
    // ignore unavailable storage
  }
}

export function clearAdminAuthState() {
  clearSessionHint()
  clearAdminToken()
}
