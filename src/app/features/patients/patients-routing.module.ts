import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PatientsComponent } from '../../screens/patients/patients.component';
import { PatientDetailsComponent } from '../../screens/patient-details/patient-details.component';
import { AttachmentComponent } from '../../screens/attachment/attachment.component';
import { AuthGuard } from '../../guards/auth.guard';

const routes: Routes = [
  {
    path: '',
    component: PatientsComponent,
    canActivate: [AuthGuard],
  },
  {
    path: 'attachment/:id',
    component: AttachmentComponent,
    canActivate: [AuthGuard],
  },
  {
    path: ':id',
    component: PatientDetailsComponent,
    canActivate: [AuthGuard],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PatientsRoutingModule {}
