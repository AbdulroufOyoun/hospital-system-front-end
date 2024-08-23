import { Component } from '@angular/core';
import { UserResponse } from 'src/app/Models/Users/UsersResponse/user-response';
import { DataService } from 'src/app/services/API/data.service';

import { Observable, OperatorFunction } from 'rxjs';
import { debounceTime, distinctUntilChanged, map } from 'rxjs/operators';

import { pagination } from 'src/app/Models/paginate/pagination';
import { SearchUser } from 'src/app/Models/Users/searchUser/search-user';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css'],
})
export class UsersComponent {
  users: SearchUser[] = [];
  allUsers!: UserResponse;
  searchParam: string = '';
  pagination: pagination = { pageSize: 5, page: 1 };

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.getUsers(this.pagination.pageSize, this.pagination.page);
  }

  getUsers(perPage: number, page: number) {
    this.dataService.showAllUsers(perPage, page).subscribe((res) => {
      this.allUsers = res;
    });
  }
  userPagination(res: pagination) {
    this.getUsers(res.pageSize, res.page);
  }
  searchUser() {
    if (this.searchParam.length > 0) {
      this.dataService.searchUser(this.searchParam).subscribe((res: any) => {
        this.users = res.data;
      });
    } else {
      this.getUsers(this.pagination.pageSize, this.pagination.page);
    }
  }
  findUser(user: any) {
    this.dataService.findUser(user.item.id).subscribe((res: any) => {
      this.allUsers.data = [res.data];
      console.log(res.data);
      console.log(this.allUsers.data);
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
