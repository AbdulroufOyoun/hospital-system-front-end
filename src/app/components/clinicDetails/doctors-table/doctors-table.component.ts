import {
  Component,
  EventEmitter,
  Injectable,
  Input,
  Output,
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import {
  NgbModalConfig,
  NgbModal,
  NgbTimeAdapter,
  NgbTimeStruct,
} from '@ng-bootstrap/ng-bootstrap';
import { Alert } from 'src/app/Models/alert';
import { Clinic } from 'src/app/Models/Clinics/clinic';
import { ClinicsDoctors } from 'src/app/Models/Clinics/ClinicDoctors/clinics-doctors';
import { ClinicDate } from 'src/app/Models/Dates/Date/clinic-date';
import { pagination } from 'src/app/Models/paginate/pagination';
import { DataService } from 'src/app/services/API/data.service';
import { ExportService } from 'src/app/services/export/export.service';
import { User } from 'src/app/Models/Users/users';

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

  toModel(time: NgbTimeStruct | null): string | null {
    return time != null
      ? `${pad(time.hour)}:${pad(time.minute)}:${pad(time.second)}`
      : null;
  }
}

@Component({
  selector: 'app-doctors-table',
  templateUrl: './doctors-table.component.html',
  styleUrls: ['./doctors-table.component.css'],
})
export class DoctorsTableComponent {
  paginate: pagination = { page: 1, pageSize: 5 };
  @Output() paginationDetails = new EventEmitter<pagination>();
  @Output() doctorPaginationDetails = new EventEmitter<pagination>();
  @Input() collectionSize!: number;
  @Input() records!: ClinicsDoctors[];
  pages!: number;
  selectedClinic!: number;
  alerts!: Alert[];
  clinic!: string;
  time!: '13:30:00';
  myForm!: FormGroup;
  clinicId: number;
  doctors: User[] = [];
  constructor(
    config: NgbModalConfig,
    private modalService: NgbModal,
    private dataService: DataService,
    private route: ActivatedRoute,
    private fb: FormBuilder,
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
      start_time: ['', Validators.required],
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
    this.dataService.showAllDoctors().subscribe((res) => {
      this.doctors = res.data || [];
    });
  }

  addClinic(form: FormGroup) {
    this.dataService.addDoctorPresence(form.value).subscribe(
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
    this.dataService.deleteDoctorPresence(this.selectedClinic).subscribe(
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
    const headers = ['id', 'doctor.name', 'start_time', 'end_time', 'day'];
    this.exportService.exportToCSV(this.records, 'doctors', headers);
  }

  /**
   * طباعة الجدول
   */
  printTable(): void {
    this.exportService.printTable('doctors-table');
  }
}
