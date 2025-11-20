import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ClinicsRoutingModule } from './clinics-routing.module';
import { ClinicsComponent } from '../../screens/clinics/clinics.component';
import { ClinicDetailsComponent } from '../../screens/clinic-details/clinic-details.component';
import { ClinicsTableComponent } from '../../components/clinics-table/clinics-table.component';
import { DoctorsTableComponent } from '../../components/clinicDetails/doctors-table/doctors-table.component';
import { ComingDatesComponent } from '../../components/clinicDetails/coming-dates/coming-dates.component';
import { SharedModule } from '../../shared/shared.module';
import { NgbModule, NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap';

@NgModule({
  declarations: [
    ClinicsComponent,
    ClinicDetailsComponent,
    ClinicsTableComponent,
    DoctorsTableComponent,
    ComingDatesComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule,
    ClinicsRoutingModule,
    SharedModule,
    NgbModule,
    NgbPaginationModule,
  ],
})
export class ClinicsModule {}
