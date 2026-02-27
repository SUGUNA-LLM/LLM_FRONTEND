export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterCredentials {
  email: string
  password: string
}

export interface AuthToken {
  access_token: string
  token_type: 'bearer'
}

export interface AuthRepository {
  login(credentials: LoginCredentials): Promise<AuthToken>
  register(credentials: RegisterCredentials): Promise<AuthToken>
}
