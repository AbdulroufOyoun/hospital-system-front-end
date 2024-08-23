import { Component } from '@angular/core';
import {
  Observable,
  debounceTime,
  distinctUntilChanged,
  OperatorFunction,
  map,
} from 'rxjs';
import { pagination } from 'src/app/Models/paginate/pagination';
import { Patient } from 'src/app/Models/patients/patient';
import { PatientResult } from 'src/app/Models/patients/patientResults/patient-result';
import { SearchPatient } from 'src/app/Models/patients/search-patient';
import { SearchUser } from 'src/app/Models/Users/searchUser/search-user';
import { UserResponse } from 'src/app/Models/Users/UsersResponse/user-response';
import { DataService } from 'src/app/services/API/data.service';

@Component({
  selector: 'app-patients',
  templateUrl: './patients.component.html',
  styleUrls: ['./patients.component.css'],
})
export class PatientsComponent {
  searchPatients!: SearchPatient[];
  pagination: pagination = { pageSize: 5, page: 1 };
  searchParam: string = '';
  patients!: PatientResult;
  allUsers!: UserResponse;
  attr: string = 'id_number';

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.getPatients(this.pagination.pageSize, this.pagination.page);
  }

  getPatients(perPage: number, page: number) {
    console.log(this.attr);
    console.log(this.searchParam);
    this.dataService
      .showAllPatients(perPage, page, this.attr, this.searchParam)
      .subscribe((res: any) => {
        this.patients = res;
      });
  }

  PatientsPagination(res: pagination) {
    this.getPatients(res.pageSize, res.page);
  }
  searchUser() {
    if (this.searchParam.length > 0) {
      this.dataService.searchUser(this.searchParam).subscribe((res: any) => {
        this.searchPatients = res.data;
      });
    }
  }
  findUser(user: any) {
    this.dataService.findUser(user.item.id).subscribe((res: any) => {
      this.patients.data = [res.data];
      console.log(res.data);
      console.log(this.allUsers.data);
    });
  }

  formatter = (user: SearchPatient) => user.results;

  search: OperatorFunction<string, readonly SearchPatient[]> = (
    text$: Observable<string>
  ) =>
    text$.pipe(
      debounceTime(200),
      distinctUntilChanged(),
      map((term) =>
        term.length <= 1
          ? []
          : this.searchPatients
              .filter(
                (v) => v.results.toLowerCase().indexOf(term.toLowerCase()) > -1
              )
              .slice(0, 10)
      )
    );
}
