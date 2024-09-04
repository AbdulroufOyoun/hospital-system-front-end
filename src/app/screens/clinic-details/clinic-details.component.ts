import { Component, HostListener } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ClinicsDoctorsResponse } from 'src/app/Models/Clinics/ClinicDoctorsResponse/clinics-doctors-response';
import { DateResponse } from 'src/app/Models/Dates/DateResponse/date-response';
import { pagination } from 'src/app/Models/paginate/pagination';
import { DataService } from 'src/app/services/API/data.service';


import { Subject } from 'rxjs';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { EventColor } from 'calendar-utils';

@Component({
  selector: 'app-clinic-details',
  templateUrl: './clinic-details.component.html',
  styleUrls: ['./clinic-details.component.css'],
})
export class ClinicDetailsComponent {
  pagination: pagination = { pageSize: 5, page: 1 };
  doctorPagination: pagination = { pageSize: 5, page: 1 };
  allDates: DateResponse = {
    success: true,
    message: '',
    per_page: 5,
    total: 1,
    current_page: 1,
    last_page: 1,
    data: [],
  };
  allDoctors: ClinicsDoctorsResponse = {
    success: true,
    message: '',
    per_page: 5,
    total: 1,
    current_page: 1,
    last_page: 1,
    data: [],
  };
  clinicId!: number;
  isMobile: boolean = false;

  constructor(
    private dataService: DataService,
    private route: ActivatedRoute,
    private modal: NgbModal
  ) {
    this.clinicId = this.route.snapshot.params['id'];
  }

  ngOnInit(): void {
    this.getDates(this.pagination.pageSize, this.pagination.page);
    this.getDoctors(this.doctorPagination.pageSize, this.doctorPagination.page);
    this.checkWidth(window.innerWidth);
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.checkWidth(event.target.innerWidth);
  }

  checkWidth(width: number) {
    if (width < 800) {
      this.isMobile = true;
    } else {
      this.isMobile = false;
    }
  }

  datesPagination(res: pagination) {
    this.getDates(res.pageSize, res.page);
  }

  doctorsPagination(res: pagination) {
    this.getDoctors(res.pageSize, res.page);
  }

  getDates(perPage: number, page: number) {
    this.dataService
      .showClinicDates(perPage, page, this.clinicId)
      .subscribe((res) => {
        this.allDates = res;
      });
  }

  getDoctors(perPage: number, page: number) {
    this.dataService
      .ClinicsDoctors(perPage, page, this.clinicId)
      .subscribe((res) => {
        this.allDoctors = res;
      });
  }
  //
}
