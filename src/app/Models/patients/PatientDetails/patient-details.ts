import { PatientChronicDisease } from '../patientChronicDisease/patient-chronic-disease';
import { PatientDate } from '../PatientDate/patient-date';
import { PatientReport } from '../PatientDetailsReport/patient-report';

export interface PatientDetails {
  id: number;
  f_name: string;
  l_name: string;
  id_number: number;
  phone: number;
  birthday: Date;
  address: string;
  reports: PatientReport[];
  dates: PatientDate[];
  patient_chronic_diseases: PatientChronicDisease[];
}
