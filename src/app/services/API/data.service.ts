import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { shareReplay } from 'rxjs/operators';
import { Attachment } from 'src/app/Models/Attachments/Attachment';
import { AttachmentResponse } from 'src/app/Models/Attachments/Attachment-reponse';
import { ClinicsDoctorsResponse } from 'src/app/Models/Clinics/ClinicDoctorsResponse/clinics-doctors-response';
import { ClinicResponse } from 'src/app/Models/Clinics/clinicResponse/clinic-response';
import { DateResponse } from 'src/app/Models/Dates/DateResponse/date-response';
import { PatientDetailsResponse } from 'src/app/Models/patients/PatientDetailsResponse/patient-details-response';
import { FullLoginResponse } from 'src/app/Models/Register/FullLogin/full-login-response';
import { Login } from 'src/app/Models/Register/Login/Login.model';
import { LoginResponse } from 'src/app/Models/Register/Login/LoginResponse.model';
import { User } from 'src/app/Models/Users/users';
import { UserResponse } from 'src/app/Models/Users/UsersResponse/user-response';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  user$: BehaviorSubject<LoginResponse | null> =
    new BehaviorSubject<LoginResponse | null>(null);
  userToken$: string | null = null;

  constructor(private httpClient: HttpClient) {
    this.initializeUser();
  }

  /**
   * تهيئة بيانات المستخدم من localStorage
   */
  private initializeUser(): void {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const userData = JSON.parse(atob(storedUser));
        this.user$ = new BehaviorSubject<LoginResponse | null>(userData);
        this.userToken$ = userData?.token || null;
      } catch (error) {
        this.clearUser();
      }
    } else {
      this.user$ = new BehaviorSubject<LoginResponse | null>(null);
    }
  }

  /**
   * مسح بيانات المستخدم
   */
  clearUser(): void {
    localStorage.removeItem('user');
    this.user$?.next(null);
    this.userToken$ = null;
  }

  private readonly headers = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  };

  private readonly apiUrl = environment.apiUrl;
  login(data: Login) {
    return this.httpClient.post<FullLoginResponse>(
      `${this.apiUrl}login`,
      data,
      {
        headers: this.headers,
      }
    );
  }

  signUp(data: User) {
    return this.httpClient.post(`${this.apiUrl}signUp`, data, {
      headers: this.headers,
    });
  }

  logout() {
    return this.httpClient.delete(`${this.apiUrl}logout`, {
      headers: this.headers,
    });
  }

  private isLoggedIn$ = new BehaviorSubject<boolean>(false);

  /**
   * تحديث حالة تسجيل الدخول
   */
  updateLoginStatus(): void {
    const localData = localStorage.getItem('user');
    if (!localData) {
      this.isLoggedIn$.next(false);
      return;
    }

    try {
      const userObj = JSON.parse(atob(localData));
      const tokenExpiresAt = new Date(userObj.token_expire_at);
      const currentDate = new Date();

      if (tokenExpiresAt > currentDate) {
        this.isLoggedIn$.next(true);
      } else {
        this.isLoggedIn$.next(false);
        this.clearUser();
      }
    } catch (error) {
      this.isLoggedIn$.next(false);
      this.clearUser();
    }
  }

  /**
   * التحقق من حالة تسجيل الدخول
   * @returns Observable<boolean> حالة تسجيل الدخول
   */
  status(): Observable<boolean> {
    this.updateLoginStatus();
    return this.isLoggedIn$.asObservable();
  }

  // Users

  showDoctors(perPage: number = 5, page: number = 1) {
    return this.httpClient.get<UserResponse>(`${this.apiUrl}show_doctors`, {
      headers: {
        perPage: perPage.toString(),
      },
      params: { page: page.toString() },
    });
  }

  showEmploy(perPage: number, page: number) {
    return this.httpClient.get<UserResponse>(`${this.apiUrl}show_employ`, {
      headers: {
        perPage: perPage.toString(),
      },
      params: { page: page.toString() },
    });
  }

  showAllDoctors() {
    return this.httpClient.get<UserResponse>(`${this.apiUrl}show_all_doctors`);
  }

  showDoctorTimes(userId: number) {
    return this.httpClient.get(`${this.apiUrl}show_doctor_times`, {
      params: {
        userId: userId.toString(),
      },
    });
  }

  showDoctorPresence(doctorId: number) {
    return this.httpClient.get(`${this.apiUrl}show_doctor_presence`, {
      params: {
        userId: doctorId.toString(),
      },
    });
  }

  addDoctorPresence(data: {
    doctor_id: number;
    start_time: string;
    end_time: string;
    day: number;
  }) {
    return this.httpClient.post(`${this.apiUrl}add_presence_doctor`, data, {
      headers: this.headers,
    });
  }

  deleteDoctorPresence(presenceId: number) {
    return this.httpClient.delete(`${this.apiUrl}delete_presence_doctor`, {
      params: { presenceId: presenceId.toString() },
    });
  }

  showAllUsers(perPage: number, page: number) {
    return this.httpClient.get<UserResponse>(`${this.apiUrl}show_all_users`, {
      headers: {
        perPage: perPage.toString(),
      },
      params: { page: page.toString() },
    });
  }

  searchUser(searchParam: string) {
    return this.httpClient.get<UserResponse>(`${this.apiUrl}search_users`, {
      params: { name: searchParam },
    });
  }

  findUser(userId: number) {
    return this.httpClient.get<UserResponse>(`${this.apiUrl}find_user`, {
      params: { userId: userId.toString() },
    });
  }

  activeOrNot(userId: number) {
    return this.httpClient.get(`${this.apiUrl}active_or_not`, {
      params: { userId: userId.toString() },
    });
  }

  // Patients
  showAllPatients(
    perPage: number,
    page: number,
    attr: string = '',
    filter: string = ''
  ) {
    return this.httpClient.get<UserResponse>(
      `${this.apiUrl}show_all_patients`,
      {
        headers: {
          perPage: perPage.toString(),
        },
        params: {
          page: page.toString(),
          filter: filter,
          attr: attr,
        },
      }
    );
  }

  showPatientDetails(id: number) {
    return this.httpClient.get<PatientDetailsResponse>(
      `${this.apiUrl}show_patient_details`,
      {
        params: { patientId: id.toString() },
      }
    );
  }

  addPatentPCD(data: FormData, id: number) {
    return this.httpClient.post(`${this.apiUrl}add_illness_Attachment`, data, {
      params: { patient_id: id.toString() },
    });
  }

  showPatientTimes(id: number) {
    return this.httpClient.get<PatientDetailsResponse>(
      `${this.apiUrl}show_specific_patient_time`,
      {
        params: { patientId: id.toString() },
      }
    );
  }

  showPatientCalender() {
    return this.httpClient.get<DateResponse>(
      `${this.apiUrl}show_patient_calender`
    );
  }

  addPatentReport(data: {
    patient_id: number;
    title: string;
    description: string;
  }) {
    return this.httpClient.post(`${this.apiUrl}add_report`, data, {
      headers: this.headers,
    });
  }

  addPatient(data: {
    f_name: string;
    l_name: string;
    phone: number;
    id_number: number;
    birthday: string;
    address: string;
  }) {
    return this.httpClient.post(`${this.apiUrl}add_patient`, data, {
      headers: this.headers,
    });
  }

  deletePatient(patientId: number) {
    return this.httpClient.delete(`${this.apiUrl}delete_patient`, {
      params: { patientId: patientId.toString() },
    });
  }

  deletePatientTime(dateId: number) {
    return this.httpClient.delete(`${this.apiUrl}delete_patient_time`, {
      params: { dateId: dateId.toString() },
    });
  }

  // Clinics

  addClinic(data: { name: string }): Observable<ClinicResponse> {
    return this.httpClient.post<ClinicResponse>(
      `${this.apiUrl}add_clinic`,
      data,
      {
        headers: this.headers,
      }
    );
  }

  showAllClinics(perPage: number, page: number) {
    return this.httpClient.get<ClinicResponse>(`${this.apiUrl}show_clinic`, {
      headers: {
        perPage: perPage.toString(),
      },
      params: { page: page.toString() },
    });
  }

  showClinics(): Observable<ClinicResponse> {
    // استخدام shareReplay للـ caching
    return this.httpClient
      .get<ClinicResponse>(`${this.apiUrl}show_all_clinic`)
      .pipe(shareReplay(1));
  }

  searchClinic(searchParam: string) {
    return this.httpClient.get<ClinicResponse>(`${this.apiUrl}search_clinic`, {
      params: { name: searchParam },
    });
  }

  findClinic(clinicId: number) {
    return this.httpClient.get<ClinicResponse>(`${this.apiUrl}find_clinic`, {
      params: { clinicId: clinicId.toString() },
    });
  }

  deleteClinic(clinicId: number): Observable<ClinicResponse> {
    return this.httpClient.delete<ClinicResponse>(
      `${this.apiUrl}delete_clinic`,
      {
        params: { clinicId: clinicId.toString() },
      }
    );
  }

  ClinicsDoctors(perPage: number = 5, page: number = 1, clinicId: number) {
    return this.httpClient.get<ClinicsDoctorsResponse>(
      `${this.apiUrl}show_clinic_doctor`,
      {
        headers: {
          perPage: perPage.toString(),
        },
        params: { clinicId: clinicId.toString(), page: page.toString() },
      }
    );
  }

  // Dates

  showClinicDates(perPage: number = 5, page: number = 1, clinicId: number) {
    return this.httpClient.get<DateResponse>(
      `${this.apiUrl}show_clinic_times`,
      {
        headers: {
          perPage: perPage.toString(),
        },
        params: { clinicId: clinicId.toString(), page: page.toString() },
      }
    );
  }

  addPatientDate(data: {
    patient_id: number;
    clinic_id: number;
    doctor_id: number;
    start_time: string;
    end_time: string;
    day: string;
    salary: number;
  }) {
    return this.httpClient.post(`${this.apiUrl}add_patient_time`, data, {
      headers: this.headers,
    });
  }

  // Patient Attachments
  showPatientAttachments(reportId: number) {
    return this.httpClient.get<AttachmentResponse>(
      `${this.apiUrl}show_patient_attachments`,
      {
        params: { reportId: reportId.toString() },
      }
    );
  }

  addPatientAttachment(data: Attachment, reportId: number) {
    return this.httpClient.post(`${this.apiUrl}add_report_Attachment`, data, {
      headers: this.headers,
      params: { report_id: reportId.toString() },
    });
  }
}
