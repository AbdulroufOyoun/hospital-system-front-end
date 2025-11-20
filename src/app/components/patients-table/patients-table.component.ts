import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbModalConfig, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Alert } from 'src/app/Models/alert';
import { pagination } from 'src/app/Models/paginate/pagination';
import { Patient } from 'src/app/Models/patients/patient';
import { DataService } from 'src/app/services/API/data.service';
import { ExportService } from 'src/app/services/export/export.service';

@Component({
  selector: 'app-patients-table',
  templateUrl: './patients-table.component.html',
  styleUrls: ['./patients-table.component.css'],
})
export class PatientsTableComponent {
  paginate: pagination = { page: 1, pageSize: 5 };
  @Output() paginationDetails = new EventEmitter<pagination>();
  @Input() collectionSize!: number;
  @Input() records!: Patient[];
  myForm!: FormGroup;

  pages!: number;
  selectedClinic!: Patient;
  alerts!: Alert[];

  clinic!: string;

  constructor(
    config: NgbModalConfig,
    private modalService: NgbModal,
    private dataService: DataService,
    private fb: FormBuilder,
    private exportService: ExportService
  ) {
    config.backdrop = 'static';
    config.keyboard = false;
  }

  ngOnInit() {
    this.pages = (this.collectionSize * 10) / this.paginate.pageSize;
    this.myForm = this.fb.group({
      f_name: ['', [Validators.required]],
      birthday: ['', Validators.required],
      address: ['', Validators.required],
      l_name: ['', Validators.required],
      id_number: ['', Validators.required],
      role: ['0', Validators.required],
      phone: ['', Validators.required],
    });
  }

  changePage() {
    setTimeout(() => {
      this.paginationDetails.emit(this.paginate);
      this.pages = (this.collectionSize * 10) / this.paginate.pageSize;
    }, 1);
  }

  addPatient(form: FormGroup) {
    this.dataService.addPatient(form.value).subscribe(
      (res: any) => {
        this.records.push(form.value);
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
    this.dataService.deletePatient(this.selectedClinic.id).subscribe(
      (res: any) => {
        const index = this.records.findIndex(
          (record) => record.id === this.selectedClinic.id
        );
        if (index !== -1) {
          this.records.splice(index, 1);
        }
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
  open(content: any, record: Patient) {
    this.modalService.open(content);
    this.selectedClinic = record;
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
      'f_name',
      'l_name',
      'phone',
      'id_number',
      'birthday',
      'address',
    ];
    this.exportService.exportToCSV(this.records, 'patients', headers);
  }

  /**
   * طباعة الجدول
   */
  printTable(): void {
    this.exportService.printTable('patients-table');
  }
}
