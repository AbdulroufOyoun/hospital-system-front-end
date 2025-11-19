import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { NgbAlert, NgbModalModule } from '@ng-bootstrap/ng-bootstrap';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavBarComponent } from './components/nav-bar/nav-bar.component';
import { SideBarComponent } from './components/side-bar/side-bar.component';
import { ClinicsComponent } from './screens/clinics/clinics.component';
import { UsersComponent } from './screens/users/users.component';
import { ChartsComponent } from './screens/charts/charts.component';
import { LoginComponent } from './screens/login/login.component';
import { SignUpComponent } from './screens/sign-up/sign-up.component';
import { PatientsComponent } from './screens/patients/patients.component';
import { PatientDetailsComponent } from './screens/patient-details/patient-details.component';
import { DoctorProfileComponent } from './screens/doctor-profile/doctor-profile.component';
import { LoadingComponent } from './components/loading/loading.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { TableComponent } from './components/table/table.component';
import { NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap';
import { ClinicsTableComponent } from './components/clinics-table/clinics-table.component';
import { PatientsTableComponent } from './components/patients-table/patients-table.component';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CommonModule } from '@angular/common';
import { FlatpickrModule } from 'angularx-flatpickr';
import { AuthInterceptorInterceptor } from './auth-interceptor.interceptor';
import { ClinicDetailsComponent } from './screens/clinic-details/clinic-details.component';
import { DoctorsTableComponent } from './components/clinicDetails/doctors-table/doctors-table.component';
import { ComingDatesComponent } from './components/clinicDetails/coming-dates/coming-dates.component';
import { CalenderComponent } from './components/calender/calender.component';
import { CalenderPageComponent } from './screens/calender-page/calender-page.component';
import { PatientCardComponent } from './components/patient-card/patient-card.component';
import { PatientDateCardComponent } from './components/patient-date-card/patient-date-card.component';
import { DoctorDashboardComponent } from './screens/doctor-dashboard/doctor-dashboard.component';
import { AdminDashboardComponent } from './screens/admin-dashboard/admin-dashboard.component';
import { ReportsCardComponent } from './components/reports-card/reports-card.component';
import { AttachmentComponent } from './screens/attachment/attachment.component';
import { DoctorDetailsComponent } from './screens/doctor-details/doctor-details.component';

@NgModule({
  declarations: [
    AppComponent,
    NavBarComponent,
    SideBarComponent,
    ClinicsComponent,
    UsersComponent,
    ChartsComponent,
    LoginComponent,
    SignUpComponent,
    PatientsComponent,
    PatientDetailsComponent,
    DoctorProfileComponent,
    LoadingComponent,
    TableComponent,
    ClinicsTableComponent,
    PatientsTableComponent,
    ClinicDetailsComponent,
    DoctorsTableComponent,
    ComingDatesComponent,
    CalenderComponent,
    CalenderPageComponent,
    PatientCardComponent,
    PatientDateCardComponent,
    DoctorDashboardComponent,
    AdminDashboardComponent,
    ReportsCardComponent,
    AttachmentComponent,
    DoctorDetailsComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    HttpClientModule,
    NgbModule,
    NgbAlert,
    NgbPaginationModule,

    BrowserAnimationsModule,
    CommonModule,
    NgbModalModule,
    FlatpickrModule.forRoot(),

    BrowserAnimationsModule,
    CalendarModule.forRoot({
      provide: DateAdapter,
      useFactory: adapterFactory,
    }),
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptorInterceptor,
      multi: true,
    },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
