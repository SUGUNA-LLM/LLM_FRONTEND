import type { AuthRepository, LoginCredentials, RegisterCredentials, AuthToken } from '../domain/auth.types'

export class LoginUseCase {
  constructor(private readonly repo: AuthRepository) {}
  execute(credentials: LoginCredentials): Promise<AuthToken> {
    return this.repo.login(credentials)
  }
}

export class RegisterUseCase {
  constructor(private readonly repo: AuthRepository) {}
  execute(credentials: RegisterCredentials): Promise<AuthToken> {
    return this.repo.register(credentials)
  }
}
