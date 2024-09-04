import { Component, Input } from '@angular/core';
import { PatientChronicDisease } from 'src/app/Models/patients/patientChronicDisease/patient-chronic-disease';

@Component({
  selector: 'app-patient-card',
  templateUrl: './patient-card.component.html',
  styleUrls: ['./patient-card.component.css'],
})
export class PatientCardComponent {
  @Input() illness!: PatientChronicDisease;
}
