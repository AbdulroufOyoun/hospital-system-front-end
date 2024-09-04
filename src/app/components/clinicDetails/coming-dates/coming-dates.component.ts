import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgbModal, NgbModalConfig } from '@ng-bootstrap/ng-bootstrap';
import { Alert } from 'src/app/Models/alert';
import { Clinic } from 'src/app/Models/Clinics/clinic';
import { ClinicDate } from 'src/app/Models/Dates/Date/clinic-date';
import { pagination } from 'src/app/Models/paginate/pagination';
import { DataService } from 'src/app/services/API/data.service';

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
      console.log(this.paginate);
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
