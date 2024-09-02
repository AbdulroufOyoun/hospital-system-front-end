import { ClinicsDoctors } from '../ClinicDoctors/clinics-doctors';

export interface ClinicsDoctorsResponse {
  success: boolean;
  message: string;
  per_page: number;
  total: number;
  current_page: number;
  last_page: number;
  data: ClinicsDoctors[];
}
