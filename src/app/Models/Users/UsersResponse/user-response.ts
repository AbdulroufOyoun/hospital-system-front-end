import { User } from '../users';

export interface UserResponse {
  success: boolean;
  message: string;
  per_page: number;
  total: number;
  current_page: number;
  last_page: number;
  data: User[];
}
