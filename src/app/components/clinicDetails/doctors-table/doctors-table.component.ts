import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgbModalConfig, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Alert } from 'src/app/Models/alert';
import { Clinic } from 'src/app/Models/Clinics/clinic';
import { ClinicsDoctors } from 'src/app/Models/Clinics/ClinicDoctors/clinics-doctors';
import { ClinicDate } from 'src/app/Models/Dates/Date/clinic-date';
import { pagination } from 'src/app/Models/paginate/pagination';
import { DataService } from 'src/app/services/API/data.service';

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
    this.pages = (this.collectionSize * 10) / this.paginate.pageSize;
  }

  changePage() {
    setTimeout(() => {
      this.paginationDetails.emit(this.paginate);
      this.pages = (this.collectionSize * 10) / this.paginate.pageSize;
    }, 1);
  }

  addClinic() {
    // this.dataService.addClinic({ name: this.clinic }).subscribe(
    //   (res: any) => {
    //     this.records.push({ id: 0, name: this.clinic });
    //     this.alerts = [
    //       {
    //         type: 'success',
    //         message: res.message,
    //       },
    //     ];
    //   },
    //   (error: any) => {
    //     this.alerts = [
    //       {
    //         type: 'danger',
    //         message: error.error.message,
    //       },
    //     ];
    //   }
    // );
  }

  deleteClinic() {
    // this.dataService.deleteClinic(this.selectedClinic.id).subscribe(
    //   (res: any) => {
    //     const index = this.records.findIndex(
    //       (record) => record.id === this.selectedClinic.id
    //     );
    //     if (index !== -1) {
    //       this.records.splice(index, 1);
    //     }
    //     this.alerts = [
    //       {
    //         type: 'success',
    //         message: res.message,
    //       },
    //     ];
    //   },
    //   (error: any) => {
    //     this.alerts = [
    //       {
    //         type: 'danger',
    //         message: error.error.message,
    //       },
    //     ];
    //   }
    // );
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
}
