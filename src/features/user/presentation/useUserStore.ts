import { create } from 'zustand'
import { UserApiRepository } from '../infrastructure/UserApiRepository'
import { GetProfileUseCase, UpdateProfileUseCase, GetPreferencesUseCase, UpdatePreferencesUseCase } from '../application/user.usecases'
import type { UserProfile, UserPreferences, UpdateProfilePayload, UpdatePreferencesPayload } from '../domain/user.types'

interface UserState {
  profile: UserProfile | null
  preferences: UserPreferences | null
  isLoading: boolean
  error: string | null
  fetchProfile: () => Promise<void>
  updateProfile: (p: UpdateProfilePayload) => Promise<void>
  fetchPreferences: () => Promise<void>
  updatePreferences: (p: UpdatePreferencesPayload) => Promise<void>
}

const r = new UserApiRepository()
const getProfile = new GetProfileUseCase(r)
const updateProfile = new UpdateProfileUseCase(r)
const getPrefs = new GetPreferencesUseCase(r)
const updatePrefs = new UpdatePreferencesUseCase(r)

export const useUserStore = create<UserState>((set) => ({
  profile: null,
  preferences: null,
  isLoading: false,
  error: null,

  fetchProfile: async () => {
    set({ isLoading: true })
    try {
      const profile = await getProfile.execute()
      set({ profile, isLoading: false })
    } catch (e) {
      set({ error: e instanceof Error ? e.message : 'Error', isLoading: false })
    }
  },
  updateProfile: async (p) => {
    set({ isLoading: true })
    try {
      const profile = await updateProfile.execute(p)
      set({ profile, isLoading: false })
    } catch (e) {
      set({ error: e instanceof Error ? e.message : 'Error', isLoading: false })
      throw e
    }
  },
  fetchPreferences: async () => {
    set({ isLoading: true })
    try {
      const preferences = await getPrefs.execute()
      set({ preferences, isLoading: false })
    } catch (e) {
      set({ error: e instanceof Error ? e.message : 'Error', isLoading: false })
    }
  },
  updatePreferences: async (p) => {
    set({ isLoading: true })
    try {
      const preferences = await updatePrefs.execute(p)
      set({ preferences, isLoading: false })
    } catch (e) {
      set({ error: e instanceof Error ? e.message : 'Error', isLoading: false })
      throw e
    }
  },
}))
