import { Component } from '@angular/core';
import {
  OperatorFunction,
  Observable,
  debounceTime,
  distinctUntilChanged,
  map,
} from 'rxjs';
import { ClinicResponse } from 'src/app/Models/Clinics/clinicResponse/clinic-response';
import { pagination } from 'src/app/Models/paginate/pagination';
import { SearchUser } from 'src/app/Models/Users/searchUser/search-user';
import { UserResponse } from 'src/app/Models/Users/UsersResponse/user-response';
import { DataService } from 'src/app/services/API/data.service';

@Component({
  selector: 'app-clinics',
  templateUrl: './clinics.component.html',
  styleUrls: ['./clinics.component.css'],
})
export class ClinicsComponent {
  users: SearchUser[] = [];
  allClinics!: ClinicResponse;
  searchParam: string = '';
  pagination: pagination = { pageSize: 5, page: 1 };

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.getClinics(this.pagination.pageSize, this.pagination.page);
  }

  getClinics(perPage: number, page: number) {
    this.dataService.showAllClinics(perPage, page).subscribe((res) => {
      this.allClinics = res;
    });
  }
  clinicsPagination(res: pagination) {
    this.getClinics(res.pageSize, res.page);
  }
  searchClinic() {
    if (this.searchParam.length > 0) {
      this.dataService.searchClinic(this.searchParam).subscribe((res: any) => {
        this.users = res.data;
      });
    } else {
      this.getClinics(this.pagination.pageSize, this.pagination.page);
    }
  }
  findClinic(clinic: any) {
    this.dataService.findClinic(clinic.item.id).subscribe((res: any) => {
      this.allClinics.data = [res.data];
    });
  }
  formatter = (user: SearchUser) => user.name;

  search: OperatorFunction<string, readonly SearchUser[]> = (
    text$: Observable<string>
  ) =>
    text$.pipe(
      debounceTime(200),
      distinctUntilChanged(),
      map((term) =>
        term.length <= 1
          ? []
          : this.users
              .filter(
                (v) => v.name.toLowerCase().indexOf(term.toLowerCase()) > -1
              )
              .slice(0, 10)
      )
    );
}
