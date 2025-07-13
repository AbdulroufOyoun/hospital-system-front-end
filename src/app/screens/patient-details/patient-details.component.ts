import { Component, Injectable } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import {
  NgbModal,
  NgbTimeAdapter,
  NgbTimeStruct,
} from '@ng-bootstrap/ng-bootstrap';
import { Alert } from 'src/app/Models/alert';
import { PatientDetails } from 'src/app/Models/patients/PatientDetails/patient-details';
import { User } from 'src/app/Models/Users/users';
import { DataService } from 'src/app/services/API/data.service';
const pad = (i: number): string => (i < 10 ? `0${i}` : `${i}`);
@Injectable()
export class NgbTimeStringAdapter extends NgbTimeAdapter<string> {
  fromModel(value: string | null): NgbTimeStruct | null {
    if (!value) {
      return null;
    }
    const split = value.split(':');
    return {
      hour: parseInt(split[0], 10),
      minute: parseInt(split[1], 10),
      second: parseInt(split[2], 10),
    };
  }

  toModel(start_time: NgbTimeStruct | null): string | null {
    return start_time != null
      ? `${pad(start_time.hour)}:${pad(start_time.minute)}:${pad(
          start_time.second
        )}`
      : null;
  }
  toModel2(end_time: NgbTimeStruct | null): string | null {
    return end_time != null
      ? `${pad(end_time.hour)}:${pad(end_time.minute)}:${pad(end_time.second)}`
      : null;
  }
}

@Component({
  selector: 'app-patient-details',
  templateUrl: './patient-details.component.html',
  styleUrls: ['./patient-details.component.css'],
})
export class PatientDetailsComponent {
  patientId!: number;
  formData: any;
  illImage: any;
  illness: any;
  Description: any;
  alerts!: Alert[];
  clinics: any = [];
  time!: '13:30:00';
  myForm!: FormGroup;
  clinicId!: number;
  doctors: any = [];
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
  constructor(
    private dataService: DataService,
    private route: ActivatedRoute,
    private modalService: NgbModal,
    private fb: FormBuilder
  ) {
    this.patientId = this.route.snapshot.params['id'];
  }

  ngOnInit(): void {
    this.getPatient();
    this.myForm = this.fb.group({
      patient_id: [this.patientId, [Validators.required]],
      clinic_id: [null, [Validators.required]],
      doctor_id: [null, Validators.required],
      start_time: ['00:00:00', Validators.required],
      end_time: ['00:00:00', Validators.required],
      salary: ['', Validators.required],
      day: [null, Validators.required],
    });
  }
  addPatientDate(form: FormGroup) {
    this.dataService.addPatientDate(form.value).subscribe((res) => {
      this.getPatient();
    });
  }
  open(content: any) {
    this.modalService.open(content);
  }
  getPatient() {
    this.dataService.showPatientDetails(this.patientId).subscribe((res) => {
      this.patientDetails = res.data;
    });
  }
  showAllDoctors() {
    this.dataService.showAllDoctors().subscribe((res: any) => {
      this.doctors = res.data;
    });
  }
  showAllClinics() {
    this.dataService.showClinics().subscribe((res: any) => {
      this.clinics = res.data;
    });
  }
  addPatientReport() {
    this.dataService
      .addPatentReport({
        patient_id: this.patientId,
        description: this.Description,
        title: this.illness,
      })
      .subscribe(
        (res: any) => {
          // this.records.push({ id: 0, name: this.clinic });
          this.getPatient();
          this.alerts = [
            {
              type: 'success',
              message: res.message,
            },
          ];
        },
        (error: any) => {
          this.alerts = [
            {
              type: 'danger',
              message: error.error.message,
            },
          ];
        }
      );
  }

  addIllness() {
    this.formData = new FormData();
    this.formData.append('file', this.illImage);
    this.formData.append('illness', this.illness);
    this.formData.append('description', this.Description);

    this.dataService.addPatentPCD(this.formData, this.patientId).subscribe(
      (res: any) => {
        this.getPatient();
        // this.records.push({ id: 0, name: this.clinic });
        this.alerts = [
          {
            type: 'success',
            message: res.message,
          },
        ];
      },
      (error: any) => {
        this.alerts = [
          {
            type: 'danger',
            message: error.error.message,
          },
        ];
      }
    );
  }
  uploadImage(event: any) {
    this.illImage = event.target.files[0];
  }
}
