import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ClinicResponse } from 'src/app/Models/Clinics/clinicResponse/clinic-response';
import { Login } from 'src/app/Models/Register/Login/Login.model';
import { LoginResponse } from 'src/app/Models/Register/Login/LoginResponse.model';
import { User } from 'src/app/Models/Users/users';
import { UserResponse } from 'src/app/Models/Users/UsersResponse/user-response';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  constructor(private httpClient: HttpClient) {}
  headers = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  };
  Url: string = 'http://127.0.0.1:8000/api/';

  login(data: Login) {
    return this.httpClient.post<LoginResponse>(this.Url + 'login', data, {
      headers: this.headers,
    });
  }

  signUp(data: User) {
    const user: any = localStorage.getItem('user');
    const userObj = JSON.parse(atob(user));
    const token = userObj.data.token;
    return this.httpClient.post(this.Url + 'signUp', data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  private IsLoggedIn = new BehaviorSubject<boolean>(false);
  status() {
    const localData: any = localStorage.getItem('user');
    if (!localData) {
      this.IsLoggedIn.next(false);
      console.log('User not logged in ');
    } else {
      const userObj = JSON.parse(localData);
      const token_expires_at = new Date(userObj.token_expires_at);
      const current_date = new Date();
      if (token_expires_at > current_date) {
        this.IsLoggedIn.next(true);
      } else {
        this.IsLoggedIn.next(false);
        console.log('Token Expires!!');
      }
    }
    return this.IsLoggedIn.asObservable();
  }

  // Users

  showDoctors(perPage: number = 5, page: number = 1) {
    const user: any = localStorage.getItem('user');
    const userObj = JSON.parse(atob(user));
    const token = userObj.data.token;
    return this.httpClient.get<UserResponse>(this.Url + 'show_doctors', {
      headers: {
        Authorization: `Bearer ${token}`,
        perPage: perPage.toString(),
      },
      params: { page: page.toString() },
    });
  }

  showEmploy(perPage: number, page: number) {
    const user: any = localStorage.getItem('user');
    const userObj = JSON.parse(atob(user));
    const token = userObj.data.token;
    return this.httpClient.get<UserResponse>(this.Url + 'show_employ', {
      headers: {
        Authorization: `Bearer ${token}`,
        perPage: perPage.toString(),
      },
      params: { page: page.toString() },
    });
  }

  showAllUsers(perPage: number, page: number) {
    const user: any = localStorage.getItem('user');
    const userObj = JSON.parse(atob(user));
    const token = userObj.data.token;
    return this.httpClient.get<UserResponse>(this.Url + 'show_all_users', {
      headers: {
        Authorization: `Bearer ${token}`,
        perPage: perPage.toString(),
      },
      params: { page: page.toString() },
    });
  }

  searchUser(searchParam: string) {
    const user: any = localStorage.getItem('user');
    const userObj = JSON.parse(atob(user));
    const token = userObj.data.token;
    return this.httpClient.get(this.Url + 'search_users', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: { name: searchParam },
    });
  }

  findUser(userId: number) {
    const user: any = localStorage.getItem('user');
    const userObj = JSON.parse(atob(user));
    const token = userObj.data.token;
    return this.httpClient.get(this.Url + 'find_user', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: { userId: userId },
    });
  }

  activeOrNot(userId: number) {
    const user: any = localStorage.getItem('user');
    const userObj = JSON.parse(atob(user));
    const token = userObj.data.token;
    return this.httpClient.get(this.Url + 'active_or_not', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: { userId: userId },
    });
  }

  // Patients
  showAllPatients(
    perPage: number,
    page: number,
    attr: string = '',
    filter: string = ''
  ) {
    const user: any = localStorage.getItem('user');
    const userObj = JSON.parse(atob(user));
    const token = userObj.data.token;
    return this.httpClient.get(this.Url + 'show_all_patients', {
      headers: {
        Authorization: `Bearer ${token}`,
        perPage: perPage.toString(),
      },
      params: { page: page.toString(), filter: filter, attr: attr },
    });
  }

  addPatient(data: any) {
    const user: any = localStorage.getItem('user');
    const userObj = JSON.parse(atob(user));
    const token = userObj.data.token;
    return this.httpClient.post(this.Url + 'add_patient', data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  deletePatient(patientId: number) {
    const user: any = localStorage.getItem('user');
    const userObj = JSON.parse(atob(user));
    const token = userObj.data.token;
    return this.httpClient.delete(this.Url + 'delete_patient', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: { patientId: patientId },
    });
  }

  // Clinics

  addClinic(data: any) {
    const user: any = localStorage.getItem('user');
    const userObj = JSON.parse(atob(user));
    const token = userObj.data.token;
    return this.httpClient.post(this.Url + 'add_clinic', data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  showAllClinics(perPage: number, page: number) {
    const user: any = localStorage.getItem('user');
    const userObj = JSON.parse(atob(user));
    const token = userObj.data.token;
    return this.httpClient.get<ClinicResponse>(this.Url + 'show_clinic', {
      headers: {
        Authorization: `Bearer ${token}`,
        perPage: perPage.toString(),
      },
      params: { page: page.toString() },
    });
  }

  searchClinic(searchParam: string) {
    const user: any = localStorage.getItem('user');
    const userObj = JSON.parse(atob(user));
    const token = userObj.data.token;
    return this.httpClient.get(this.Url + 'search_clinic', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: { name: searchParam },
    });
  }

  findClinic(clinicId: number) {
    const user: any = localStorage.getItem('user');
    const userObj = JSON.parse(atob(user));
    const token = userObj.data.token;
    return this.httpClient.get(this.Url + 'find_clinic', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: { clinicId: clinicId },
    });
  }
  deleteClinic(clinicId: number) {
    const user: any = localStorage.getItem('user');
    const userObj = JSON.parse(atob(user));
    const token = userObj.data.token;
    return this.httpClient.delete(this.Url + 'delete_clinic', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: { clinicId: clinicId },
    });
  }
}
