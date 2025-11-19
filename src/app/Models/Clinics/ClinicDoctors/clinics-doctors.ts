import { Time } from '@angular/common';

export interface ClinicsDoctors {
  id: number;
  doctor: string;
  start_time: Time;
  end_time: Time;
  day: string;
  clinic: string;
}
