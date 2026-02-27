// domain/user.types.ts
export interface UserProfile {
  email: string
  created_at?: string
}

export interface UserPreferences {
  theme: 'light' | 'dark'
  character_prompt: string
}

export interface UpdateProfilePayload {
  email?: string
}

export interface UpdatePreferencesPayload {
  theme: 'light' | 'dark'
  character_prompt: string
}

export interface UserRepository {
  getProfile(): Promise<UserProfile>
  updateProfile(p: UpdateProfilePayload): Promise<UserProfile>
  getPreferences(): Promise<UserPreferences>
  updatePreferences(p: UpdatePreferencesPayload): Promise<UserPreferences>
}
