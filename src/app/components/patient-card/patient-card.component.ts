import { Component, Input } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Alert } from 'src/app/Models/alert';
import { PatientChronicDisease } from 'src/app/Models/patients/patientChronicDisease/patient-chronic-disease';

@Component({
  selector: 'app-patient-card',
  templateUrl: './patient-card.component.html',
  styleUrls: ['./patient-card.component.css'],
})
export class PatientCardComponent {
  @Input() illness!: PatientChronicDisease;
  alerts!: Alert[];

  constructor(private modalService: NgbModal) {}
  open(content: any) {
    this.modalService.open(content);
  }

  close(alert: Alert) {
    this.alerts.splice(this.alerts.indexOf(alert), 1);
  }
}
