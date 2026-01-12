export interface SignInResponse {
  userId: string;
  email: string;
  accessToken: string;
  refreshToken: string;
  isActive: string;
}

export interface SignUpResponse {
  id: string;
  email: string;
  isActive: string;
}

export interface RefreshTokenResponse {
  accessToken: string;
  refreshToken: string;
}
