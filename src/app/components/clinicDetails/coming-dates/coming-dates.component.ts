import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NgbModal, NgbModalConfig } from '@ng-bootstrap/ng-bootstrap';
import { Alert } from 'src/app/Models/alert';
import { Clinic } from 'src/app/Models/Clinics/clinic';
import { ClinicDate } from 'src/app/Models/Dates/Date/clinic-date';
import { pagination } from 'src/app/Models/paginate/pagination';
import { DataService } from 'src/app/services/API/data.service';
import { ExportService } from 'src/app/services/export/export.service';
import { Patient } from 'src/app/Models/patients/patient';
import { User } from 'src/app/Models/Users/users';

@Component({
  selector: 'app-coming-dates',
  templateUrl: './coming-dates.component.html',
  styleUrls: ['./coming-dates.component.css'],
})
export class ComingDatesComponent {
  paginate: pagination = { page: 1, pageSize: 5 };
  @Output() paginationDetails = new EventEmitter<pagination>();
  @Input() collectionSize: number = 1;
  @Input() records!: ClinicDate[];
  pages!: number;
  selectedClinic!: number;
  alerts!: Alert[];
  clinic!: string;
  myForm!: FormGroup;
  doctors: User[] = [];
  clinicId: number;
  patients: Patient[] = [];
  constructor(
    config: NgbModalConfig,
    private modalService: NgbModal,
    private dataService: DataService,
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private exportService: ExportService
  ) {
    config.backdrop = 'static';
    config.keyboard = false;
    this.clinicId = this.route.snapshot.params['id'];
  }

  ngOnInit() {
    this.pages = (this.collectionSize * 10) / this.paginate.pageSize;
    this.myForm = this.fb.group({
      clinic_id: [this.clinicId, [Validators.required]],
      doctor_id: [null, Validators.required],
      patient_id: [null, Validators.required],
      start_time: ['', Validators.required],
      salary: [null, Validators.required],
      end_time: ['', Validators.required],
      day: [null, Validators.required],
    });
  }

  changePage() {
    setTimeout(() => {
      this.paginationDetails.emit(this.paginate);
      this.pages = (this.collectionSize * 10) / this.paginate.pageSize;
    }, 1);
  }
  showAllDoctors() {
    this.dataService.showAllDoctors().subscribe((res: any) => {
      this.doctors = res.data;
    });
  }
  showAllPatient() {
    this.dataService.showAllPatients(100, 1).subscribe((res: any) => {
      this.patients = res.data;
    });
  }
  addClinic(form: FormGroup) {
    this.dataService.addPatientDate(form.value).subscribe(
      (res: any) => {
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

  deleteClinic() {
    this.dataService.deletePatientTime(this.selectedClinic).subscribe(
      (res: any) => {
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
  open(content: any) {
    this.modalService.open(content);
  }
  openAdd(content: any) {
    this.modalService.open(content);
  }

  close(alert: Alert) {
    this.alerts.splice(this.alerts.indexOf(alert), 1);
  }

  /**
   * تصدير البيانات إلى CSV
   */
  exportToCSV(): void {
    const headers = [
      'id',
      'patient.f_name',
      'patient.l_name',
      'doctor.name',
      'start_time',
      'end_time',
      'day',
      'salary',
    ];
    this.exportService.exportToCSV(this.records, 'appointments', headers);
  }

  /**
   * طباعة الجدول
   */
  printTable(): void {
    this.exportService.printTable('appointments-table');
  }
}
