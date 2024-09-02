import { ClinicDate } from '../Date/clinic-date';

export interface DateResponse {
  success: boolean;
  message: string;
  per_page: number;
  total: number;
  current_page: number;
  last_page: number;
  data: ClinicDate[];
}
