import { Clinic } from '../clinic';

export interface ClinicResponse {
  success: boolean;
  message: string;
  data: Clinic[];
}
