import { Time } from '@angular/common';

export interface ClinicDate {
  id: number;
  doctor: string;
  doctor_id: number;
  patient: string;
  start_time: Time;
  end_time: Time;
  day: Date;
}
