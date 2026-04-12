import api from './api.js'
import {
  clearAdminAuthState,
  getSessionHint,
  saveAdminToken,
  saveSessionHint,
} from './adminAuthStorage.js'

const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL || 'ansuraj1998rks@gmail.com'

export function isAdminLoggedIn() {
  const stored = getSessionHint()
  return Boolean(stored?.expiresAt && Date.now() < stored.expiresAt)
}

export function getAdminEmail() {
  return ADMIN_EMAIL
}

export async function loginAdmin(email, password) {
  try {
    const { data } = await api.post('/admin/login', { email, password })
    if (data?.authenticated) {
      saveSessionHint(data.expiresAt)
      saveAdminToken(data.token)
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
      saveAdminToken(data.token)
      return true
    }
  } catch {
    // ignore unauthenticated session checks
  }
  clearAdminAuthState()
  return false
}

export async function logoutAdmin() {
  try {
    await api.post('/admin/logout')
  } catch {
    // ignore network cleanup errors
  }
  clearAdminAuthState()
}
