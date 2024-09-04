import { PatientAttachments } from '../patientAttachment/patient-attachments';

export interface PatientReport {
  id: number;
  doctor: string;
  title: string;
  description: string;
  attachments: PatientAttachments[];
  created_at: Date;
}
