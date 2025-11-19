import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './screens/login/login.component';
import { ClinicsComponent } from './screens/clinics/clinics.component';
import { UsersComponent } from './screens/users/users.component';
import { PatientsComponent } from './screens/patients/patients.component';
import { ClinicDetailsComponent } from './screens/clinic-details/clinic-details.component';
import { CalenderPageComponent } from './screens/calender-page/calender-page.component';
import { PatientDetailsComponent } from './screens/patient-details/patient-details.component';
import { AdminDashboardComponent } from './screens/admin-dashboard/admin-dashboard.component';
import { AttachmentComponent } from './screens/attachment/attachment.component';
import { DoctorDetailsComponent } from './screens/doctor-details/doctor-details.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'clinics', component: ClinicsComponent },
  { path: 'clinic/:id', component: ClinicDetailsComponent },
  { path: 'users', component: UsersComponent },
  { path: 'user/:id', component: DoctorDetailsComponent },
  { path: 'patients', component: PatientsComponent },
  { path: 'patient/:id', component: PatientDetailsComponent },
  { path: 'attachment/:id', component: AttachmentComponent },
  { path: 'calender', component: CalenderPageComponent },
  { path: 'dashboard', component: AdminDashboardComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
