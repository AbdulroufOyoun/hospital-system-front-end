import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ClinicsComponent } from '../../screens/clinics/clinics.component';
import { ClinicDetailsComponent } from '../../screens/clinic-details/clinic-details.component';
import { AuthGuard } from '../../guards/auth.guard';
import { RoleGuard } from '../../guards/role.guard';

const routes: Routes = [
  {
    path: '',
    component: ClinicsComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['manager'] },
  },
  {
    path: ':id',
    component: ClinicDetailsComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['manager'] },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ClinicsRoutingModule {}
