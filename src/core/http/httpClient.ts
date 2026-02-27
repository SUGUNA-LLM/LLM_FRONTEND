import axios, { type AxiosError } from 'axios'
import { config } from '../config/env'

export const TOKEN_KEY = 'taxassist_token'

export const httpClient = axios.create({
  baseURL: config.apiBaseUrl,
  headers: { 'Content-Type': 'application/json' },
})
httpClient.interceptors.request.use((req) => {
  const token = localStorage.getItem(TOKEN_KEY)

  if (token && req.headers) {
    req.headers.Authorization = `Bearer ${token}`
  }

  // 🔥 fallback for guest mode
  if (!token && req.headers) {
    const guestId = localStorage.getItem("guest_user_id")

    if (!guestId) {
      const newGuestId = `guest_${Date.now()}`
      localStorage.setItem("guest_user_id", newGuestId)
      req.headers["X-User-ID"] = newGuestId
    } else {
      req.headers["X-User-ID"] = guestId
    }
  }

  return req
})
// ── Request: attach JWT if present ──────────────────────
// httpClient.interceptors.request.use((req) => {
//   const token = localStorage.getItem(TOKEN_KEY)
//   if (token && req.headers) {
//     req.headers.Authorization = `Bearer ${token}`
//   }
//   return req
// })

// ── Response: handle 401 ─────────────────────────────────
httpClient.interceptors.response.use(
  (res) => res,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(TOKEN_KEY)
      // Don't redirect — chat works without auth
      // Only redirect if on a protected page
      const protectedPaths = ['/profile']
      if (protectedPaths.some((p) => window.location.pathname.startsWith(p))) {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  },
)
