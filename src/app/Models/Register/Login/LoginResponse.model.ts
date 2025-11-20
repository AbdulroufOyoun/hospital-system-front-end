export interface LoginResponse {
  id: number;
  email: string;
  token: string;
  token_expire_at: Date;
  role: string[];
}
