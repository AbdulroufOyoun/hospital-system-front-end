import { Patient } from '../patient';

export interface PatientResult {
  success: boolean;
  message: string;
  per_page: number;
  total: number;
  current_page: number;
  last_page: number;
  data: Patient[];
}
