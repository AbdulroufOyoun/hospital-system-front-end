import { Time } from '@angular/common';

export interface PatientDate {
  id: number;
  clinic_id: number;
  clinic: string;
  doctor_id: number;
  doctor: string;
  salary: number | null;
  start_time: Time;
  end_time: Time;
  day: Date;
}
