import { httpClient } from '../../../core/http/httpClient'
import type { UserRepository, UserProfile, UserPreferences, UpdateProfilePayload, UpdatePreferencesPayload } from '../domain/user.types'

export class UserApiRepository implements UserRepository {
  async getProfile(): Promise<UserProfile> {
    const { data } = await httpClient.get<UserProfile>('/api/user/profile')
    return data
  }
  async updateProfile(p: UpdateProfilePayload): Promise<UserProfile> {
    const { data } = await httpClient.put<UserProfile>('/api/user/profile', p)
    return data
  }
  async getPreferences(): Promise<UserPreferences> {
    const { data } = await httpClient.get<UserPreferences>('/api/user/preferences')
    return data
  }
  async updatePreferences(p: UpdatePreferencesPayload): Promise<UserPreferences> {
    const { data } = await httpClient.put<UserPreferences>('/api/user/preferences', p)
    return data
  }
}
