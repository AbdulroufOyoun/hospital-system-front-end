import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PatientDetails } from 'src/app/Models/patients/PatientDetails/patient-details';
import { DataService } from 'src/app/services/API/data.service';

@Component({
  selector: 'app-patient-details',
  templateUrl: './patient-details.component.html',
  styleUrls: ['./patient-details.component.css'],
})
export class PatientDetailsComponent {
  patientId!: number;
  patientDetails: PatientDetails = {
    id: 0,
    f_name: '',
    l_name: '',
    id_number: 0,
    phone: 0,
    birthday: new Date('2024-07-21T06:00:00'),
    address: '',
    reports: [],
    dates: [],
    patient_chronic_diseases: [],
  };
  constructor(private dataService: DataService, private route: ActivatedRoute) {
    this.patientId = this.route.snapshot.params['id'];
  }

  ngOnInit(): void {
    this.getPatient();
  }
  getPatient() {
    this.dataService.showPatientDetails(this.patientId).subscribe((res) => {
      this.patientDetails = res.data;
      console.log(this.patientDetails);
    });
  }
}
