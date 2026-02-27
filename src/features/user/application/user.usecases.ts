import type { UserRepository, UserProfile, UserPreferences, UpdateProfilePayload, UpdatePreferencesPayload } from '../domain/user.types'

export class GetProfileUseCase {
  constructor(private r: UserRepository) {}
  execute(): Promise<UserProfile> { return this.r.getProfile() }
}
export class UpdateProfileUseCase {
  constructor(private r: UserRepository) {}
  execute(p: UpdateProfilePayload): Promise<UserProfile> { return this.r.updateProfile(p) }
}
export class GetPreferencesUseCase {
  constructor(private r: UserRepository) {}
  execute(): Promise<UserPreferences> { return this.r.getPreferences() }
}
export class UpdatePreferencesUseCase {
  constructor(private r: UserRepository) {}
  execute(p: UpdatePreferencesPayload): Promise<UserPreferences> { return this.r.updatePreferences(p) }
}
