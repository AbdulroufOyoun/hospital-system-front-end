import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ClinicsDoctors } from 'src/app/Models/Clinics/ClinicDoctors/clinics-doctors';
import { PatientDate } from 'src/app/Models/patients/PatientDate/patient-date';
import { User } from 'src/app/Models/Users/users';
import { DataService } from 'src/app/services/API/data.service';

@Component({
  selector: 'app-doctor-details',
  templateUrl: './doctor-details.component.html',
  styleUrls: ['./doctor-details.component.css'],
})
export class DoctorDetailsComponent {
  doctorId: number;
  doctor!: User;
  presences!: ClinicsDoctors[];
  patientDetails!: PatientDate[];
  constructor(private dataService: DataService, private route: ActivatedRoute) {
    this.doctorId = this.route.snapshot.params['id'];
  }

  ngOnInit(): void {
    this.getDoctor();
    this.getPresences();
    this.getTimes();
  }
  getDoctor() {
    this.dataService.findUser(this.doctorId).subscribe((res) => {
      this.doctor = res.data;
    });
  }
  getPresences() {
    this.dataService.showDoctorPresence(this.doctorId).subscribe((res: any) => {
      this.presences = res.data;
    });
  }
  getTimes() {
    this.dataService.showDoctorTimes(this.doctorId).subscribe((res: any) => {
      this.patientDetails = res.data;
    });
  }
}
