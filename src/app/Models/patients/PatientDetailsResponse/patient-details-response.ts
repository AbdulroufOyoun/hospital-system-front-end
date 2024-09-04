import { PatientDetails } from '../PatientDetails/patient-details';

export interface PatientDetailsResponse {
  success: boolean;
  message: string;
  per_page: number;
  total: number;
  current_page: number;
  last_page: number;
  data: PatientDetails;
}
