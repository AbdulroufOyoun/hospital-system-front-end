import { LoginResponse } from '../Login/LoginResponse.model';

export interface FullLoginResponse {
  success: boolean;
  message: string;
  code: number;
  data: LoginResponse;
}
