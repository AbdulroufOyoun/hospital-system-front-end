import { Component, Input } from '@angular/core';
import { PatientReport } from 'src/app/Models/patients/PatientDetailsReport/patient-report';

@Component({
  selector: 'app-reports-card',
  templateUrl: './reports-card.component.html',
  styleUrls: ['./reports-card.component.css'],
})
export class ReportsCardComponent {
  @Input() data!: PatientReport;
}
