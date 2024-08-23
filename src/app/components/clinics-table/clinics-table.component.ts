import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { NgbModal, NgbModalConfig } from '@ng-bootstrap/ng-bootstrap';
import { Alert } from 'src/app/Models/alert';
import { Clinic } from 'src/app/Models/Clinics/clinic';
import { pagination } from 'src/app/Models/paginate/pagination';
import { User } from 'src/app/Models/Users/users';
import { DataService } from 'src/app/services/API/data.service';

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
    private dataService: DataService
  ) {
    config.backdrop = 'static';
    config.keyboard = false;
  }

  ngOnInit() {
    console.log(this.records);
    this.pages = (this.collectionSize * 10) / this.paginate.pageSize;
  }

  changePage() {
    setTimeout(() => {
      this.paginationDetails.emit(this.paginate);
      this.pages = (this.collectionSize * 10) / this.paginate.pageSize;
    }, 1);
  }

  addClinic() {
    this.dataService.addClinic({ name: this.clinic }).subscribe(
      (res: any) => {
        this.records.push({ id: 0, name: this.clinic });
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
    this.dataService.deleteClinic(this.selectedClinic.id).subscribe(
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
  open(content: any, record: Clinic) {
    this.modalService.open(content);
    this.selectedClinic = record;
  }
  openAdd(content: any) {
    this.modalService.open(content);
  }

  close(alert: Alert) {
    this.alerts.splice(this.alerts.indexOf(alert), 1);
  }
}
