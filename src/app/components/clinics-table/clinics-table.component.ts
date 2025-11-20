import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { NgbModal, NgbModalConfig } from '@ng-bootstrap/ng-bootstrap';
import { Alert } from 'src/app/Models/alert';
import { Clinic } from 'src/app/Models/Clinics/clinic';
import { ClinicResponse } from 'src/app/Models/Clinics/clinicResponse/clinic-response';
import { pagination } from 'src/app/Models/paginate/pagination';
import { User } from 'src/app/Models/Users/users';
import {
  ErrorResponse,
  HttpErrorResponse,
} from 'src/app/Models/Errors/ErrorResponse/error-response';
import { DataService } from 'src/app/services/API/data.service';
import { ExportService } from 'src/app/services/export/export.service';

@Component({
  selector: 'app-clinics-table',
  templateUrl: './clinics-table.component.html',
  styleUrls: ['./clinics-table.component.css'],
})
export class ClinicsTableComponent {
  paginate: pagination = { page: 1, pageSize: 5 };
  @Output() paginationDetails = new EventEmitter<pagination>();
  @Input() collectionSize!: number;
  @Input() records!: Clinic[];
  pages!: number;
  selectedClinic!: Clinic;
  alerts!: Alert[];

  clinic!: string;

  constructor(
    config: NgbModalConfig,
    private modalService: NgbModal,
    private dataService: DataService,
    private exportService: ExportService
  ) {
    config.backdrop = 'static';
    config.keyboard = false;
  }

  ngOnInit() {
    this.pages = (this.collectionSize * 10) / this.paginate.pageSize;
  }

  changePage() {
    setTimeout(() => {
      this.paginationDetails.emit(this.paginate);
      this.pages = (this.collectionSize * 10) / this.paginate.pageSize;
    }, 1);
  }

  addClinic() {
    this.dataService.addClinic({ name: this.clinic }).subscribe({
      next: (res: ClinicResponse) => {
        this.records.push({ id: 0, name: this.clinic });
        this.alerts = [
          {
            type: 'success',
            message: res.message || 'Clinic added successfully',
          },
        ];
      },
      error: (error: HttpErrorResponse) => {
        this.alerts = [
          {
            type: 'danger',
            message: error.error?.message || 'Failed to add clinic',
          },
        ];
      },
    });
  }

  deleteClinic() {
    this.dataService.deleteClinic(this.selectedClinic.id).subscribe({
      next: (res: ClinicResponse) => {
        const index = this.records.findIndex(
          (record) => record.id === this.selectedClinic.id
        );
        if (index !== -1) {
          this.records.splice(index, 1);
        }
        this.alerts = [
          {
            type: 'success',
            message: res.message || 'Clinic deleted successfully',
          },
        ];
      },
      error: (error: HttpErrorResponse) => {
        this.alerts = [
          {
            type: 'danger',
            message: error.error?.message || 'Failed to delete clinic',
          },
        ];
      },
    });
  }
  open(content: unknown, record: Clinic) {
    this.modalService.open(content);
    this.selectedClinic = record;
  }
  openAdd(content: unknown) {
    this.modalService.open(content);
  }

  close(alert: Alert) {
    this.alerts.splice(this.alerts.indexOf(alert), 1);
  }

  /**
   * تصدير البيانات إلى CSV
   */
  exportToCSV(): void {
    const headers = ['id', 'name'];
    this.exportService.exportToCSV(this.records, 'clinics', headers);
  }

  /**
   * طباعة الجدول
   */
  printTable(): void {
    this.exportService.printTable('clinics-table');
  }
}
