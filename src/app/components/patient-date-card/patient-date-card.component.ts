import { Component, Input } from '@angular/core';
import { PatientDate } from 'src/app/Models/patients/PatientDate/patient-date';

@Component({
  selector: 'app-patient-date-card',
  templateUrl: './patient-date-card.component.html',
  styleUrls: ['./patient-date-card.component.css'],
})
export class PatientDateCardComponent {
  @Input() date!: PatientDate;
}
