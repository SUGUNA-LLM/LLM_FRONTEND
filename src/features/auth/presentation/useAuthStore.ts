import { create } from 'zustand'
import { TOKEN_KEY } from '../../../core/http/httpClient'
import { AuthApiRepository } from '../infrastructure/AuthApiRepository'
import { LoginUseCase, RegisterUseCase } from '../application/auth.usecases'
import type { LoginCredentials, RegisterCredentials } from '../domain/auth.types'

interface AuthState {
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  login: (credentials: LoginCredentials) => Promise<void>
  register: (credentials: RegisterCredentials) => Promise<void>
  logout: () => void
  clearError: () => void
}

const repo = new AuthApiRepository()
const loginUseCase = new LoginUseCase(repo)
const registerUseCase = new RegisterUseCase(repo)

export const useAuthStore = create<AuthState>((set) => ({
  token: localStorage.getItem(TOKEN_KEY),
  isAuthenticated: !!localStorage.getItem(TOKEN_KEY),
  isLoading: false,
  error: null,

  login: async (credentials) => {
    set({ isLoading: true, error: null })
    try {
      const auth = await loginUseCase.execute(credentials)
      localStorage.setItem(TOKEN_KEY, auth.access_token)
      set({ token: auth.access_token, isAuthenticated: true, isLoading: false })
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Login failed'
      set({ error: msg, isLoading: false })
      throw err
    }
  },

  register: async (credentials) => {
    set({ isLoading: true, error: null })
    try {
      const auth = await registerUseCase.execute(credentials)
      localStorage.setItem(TOKEN_KEY, auth.access_token)
      set({ token: auth.access_token, isAuthenticated: true, isLoading: false })
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Registration failed'
      set({ error: msg, isLoading: false })
      throw err
    }
  },

  logout: () => {
    localStorage.removeItem(TOKEN_KEY)
    set({ token: null, isAuthenticated: false })
  },

  clearError: () => set({ error: null }),
}))
