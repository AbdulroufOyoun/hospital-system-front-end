import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './screens/login/login.component';
import { ClinicsComponent } from './screens/clinics/clinics.component';
import { UsersComponent } from './screens/users/users.component';
import { PatientsComponent } from './screens/patients/patients.component';
import { ClinicDetailsComponent } from './screens/clinic-details/clinic-details.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'clinics', component: ClinicsComponent },
  { path: 'clinic/:id', component: ClinicDetailsComponent },
  { path: 'users', component: UsersComponent },
  { path: 'patients', component: PatientsComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
