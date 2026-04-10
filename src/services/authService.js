import api from './api.js'

const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL || 'ansuraj1998rks@gmail.com'
const SESSION_HINT_KEY = 'portfolioAdminSessionHint'
const SESSION_TIMEOUT_MS = 30 * 60 * 1000

function saveSessionHint(expiresAt) {
  try {
    sessionStorage.setItem(
      SESSION_HINT_KEY,
      JSON.stringify({ expiresAt: expiresAt || Date.now() + SESSION_TIMEOUT_MS }),
    )
  } catch {
    // ignore unavailable storage
  }
}

function clearSessionHint() {
  try {
    sessionStorage.removeItem(SESSION_HINT_KEY)
  } catch {
    // ignore unavailable storage
  }
}

export function isAdminLoggedIn() {
  try {
    const stored = JSON.parse(sessionStorage.getItem(SESSION_HINT_KEY))
    return Boolean(stored?.expiresAt && Date.now() < stored.expiresAt)
  } catch {
    return false
  }
}

export function getAdminEmail() {
  return ADMIN_EMAIL
}

export async function loginAdmin(email, password) {
  try {
    const { data } = await api.post('/admin/login', { email, password })
    if (data?.authenticated) {
      saveSessionHint(data.expiresAt)
      return { success: true }
    }
    return { success: false, message: data?.error || 'Invalid admin credentials.' }
  } catch (error) {
    console.error('Admin login failed:', error)
    return { success: false, message: error.response?.data?.error || 'Unable to log in.' }
  }
}

export async function verifyAdminSession() {
  try {
    const { data } = await api.get('/admin/session')
    if (data?.authenticated) {
      saveSessionHint(data.expiresAt)
      return true
    }
  } catch {
    // ignore unauthenticated session checks
  }
  clearSessionHint()
  return false
}

export async function logoutAdmin() {
  try {
    await api.post('/admin/logout')
  } catch {
    // ignore network cleanup errors
  }
  clearSessionHint()
}

export async function changeAdminPassword(currentPassword, newPassword) {
  try {
    const { data } = await api.put('/admin/password', { currentPassword, newPassword })
    if (data?.success) {
      saveSessionHint(data.expiresAt)
      return { success: true, message: 'Password updated successfully.' }
    }
    return { success: false, message: data?.error || 'Unable to change password.' }
  } catch (error) {
    console.error('Change password failed:', error)
    return { success: false, message: error.response?.data?.error || 'Unable to change password.' }
  }
}
