export interface SignInResponse {
  userId: string;
  email: string;
  token: string;
  isActive: string;
}

export interface SignUpResponse {
  id: string;
  email: string;
  isActive: string;
}
