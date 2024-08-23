import { Clinic } from '../clinic';

export interface ClinicResponse {
  success: boolean;
  message: string;
  per_page: number;
  total: number;
  current_page: number;
  last_page: number;
  data: Clinic[];
}
