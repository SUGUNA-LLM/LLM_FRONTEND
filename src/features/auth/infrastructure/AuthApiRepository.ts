import { httpClient } from '../../../core/http/httpClient'
import type { AuthRepository, LoginCredentials, RegisterCredentials, AuthToken } from '../domain/auth.types'

export class AuthApiRepository implements AuthRepository {
  async login(credentials: LoginCredentials): Promise<AuthToken> {
    const { data } = await httpClient.post<AuthToken>('/api/auth/login', credentials)
    return data
  }

  async register(credentials: RegisterCredentials): Promise<AuthToken> {
    const { data } = await httpClient.post<AuthToken>('/api/auth/register', credentials)
    return data
  }
}
