import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ClinicsDoctorsResponse } from 'src/app/Models/Clinics/ClinicDoctorsResponse/clinics-doctors-response';
import { ClinicResponse } from 'src/app/Models/Clinics/clinicResponse/clinic-response';
import { DateResponse } from 'src/app/Models/Dates/DateResponse/date-response';
import { PatientDetailsResponse } from 'src/app/Models/patients/PatientDetailsResponse/patient-details-response';
import { FullLoginResponse } from 'src/app/Models/Register/FullLogin/full-login-response';
import { Login } from 'src/app/Models/Register/Login/Login.model';
import { LoginResponse } from 'src/app/Models/Register/Login/LoginResponse.model';
import { User } from 'src/app/Models/Users/users';
import { UserResponse } from 'src/app/Models/Users/UsersResponse/user-response';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  user$!: BehaviorSubject<LoginResponse | null>;
  userToken$: any;

  constructor(private httpClient: HttpClient) {
    if (localStorage.getItem('user')) {
      this.user$ = JSON.parse(atob(localStorage.getItem('user') as any));
      this.userToken$ = this.userToken$ = JSON.parse(
        atob(localStorage.getItem('user') as any)
      ).token;
    } else {
      console.log('User not found in localStorage');
    }
    // clear user this.user$.next(null)
  }

  headers = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  };
  Url: string = 'http://127.0.0.1:8000/api/';
  login(data: Login) {
    return this.httpClient.post<FullLoginResponse>(this.Url + 'login', data, {
      headers: this.headers,
    });
  }

  signUp(data: User) {
    return this.httpClient.post(this.Url + 'signUp', data);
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
    return this.httpClient.get<UserResponse>(this.Url + 'show_doctors', {
      headers: {
        perPage: perPage.toString(),
      },
      params: { page: page.toString() },
    });
  }

  showEmploy(perPage: number, page: number) {
    return this.httpClient.get<UserResponse>(this.Url + 'show_employ', {
      headers: {
        perPage: perPage.toString(),
      },
      params: { page: page.toString() },
    });
  }

  showAllUsers(perPage: number, page: number) {
    return this.httpClient.get<UserResponse>(this.Url + 'show_all_users', {
      headers: {
        perPage: perPage.toString(),
      },
      params: { page: page.toString() },
    });
  }

  searchUser(searchParam: string) {
    return this.httpClient.get(this.Url + 'search_users', {
      params: { name: searchParam },
    });
  }

  findUser(userId: number) {
    return this.httpClient.get(this.Url + 'find_user', {
      params: { userId: userId },
    });
  }

  activeOrNot(userId: number) {
    return this.httpClient.get(this.Url + 'active_or_not', {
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
    return this.httpClient.get(this.Url + 'show_all_patients', {
      headers: {
        perPage: perPage.toString(),
      },
      params: { page: page.toString(), filter: filter, attr: attr },
    });
  }

  showPatientDetails(id: number) {
    return this.httpClient.get<PatientDetailsResponse>(
      this.Url + 'show_patient_details',
      {
        params: { patientId: id },
      }
    );
  }

  addPatient(data: any) {
    return this.httpClient.post(this.Url + 'add_patient', data);
  }

  deletePatient(patientId: number) {
    return this.httpClient.delete(this.Url + 'delete_patient', {
      params: { patientId: patientId },
    });
  }

  // Clinics

  addClinic(data: any) {
    return this.httpClient.post(this.Url + 'add_clinic', data, {});
  }

  showAllClinics(perPage: number, page: number) {
    return this.httpClient.get<ClinicResponse>(this.Url + 'show_clinic', {
      headers: {
        perPage: perPage.toString(),
      },
      params: { page: page.toString() },
    });
  }

  searchClinic(searchParam: string) {
    return this.httpClient.get(this.Url + 'search_clinic', {
      params: { name: searchParam },
    });
  }

  findClinic(clinicId: number) {
    return this.httpClient.get(this.Url + 'find_clinic', {
      params: { clinicId: clinicId },
    });
  }
  deleteClinic(clinicId: number) {
    return this.httpClient.delete(this.Url + 'delete_clinic', {
      params: { clinicId: clinicId },
    });
  }

  ClinicsDoctors(perPage: number = 5, page: number = 1, clinicId: number) {
    return this.httpClient.get<ClinicsDoctorsResponse>(
      this.Url + 'show_clinic_doctor',
      {
        headers: {
          perPage: perPage.toString(),
        },
        params: { clinicId: clinicId, page: page.toString() },
      }
    );
  }

  // Dates

  showClinicDates(perPage: number = 5, page: number = 1, clinicId: number) {
    return this.httpClient.get<DateResponse>(this.Url + 'show_clinic_times', {
      headers: {
        perPage: perPage.toString(),
      },
      params: { clinicId: clinicId, page: page.toString() },
    });
  }
}
