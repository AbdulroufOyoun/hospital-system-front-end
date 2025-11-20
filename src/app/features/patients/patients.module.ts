import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { PatientsRoutingModule } from './patients-routing.module';
import { PatientsComponent } from '../../screens/patients/patients.component';
import { PatientDetailsComponent } from '../../screens/patient-details/patient-details.component';
import { AttachmentComponent } from '../../screens/attachment/attachment.component';
import { PatientsTableComponent } from '../../components/patients-table/patients-table.component';
import { PatientCardComponent } from '../../components/patient-card/patient-card.component';
import { SharedModule } from '../../shared/shared.module';
import {
  NgbModule,
  NgbPaginationModule,
  NgbTypeaheadModule,
  NgbTimepickerModule,
} from '@ng-bootstrap/ng-bootstrap';

@NgModule({
  declarations: [
    PatientsComponent,
    PatientDetailsComponent,
    AttachmentComponent,
    PatientsTableComponent,
    PatientCardComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule,
    PatientsRoutingModule,
    SharedModule,
    NgbModule,
    NgbPaginationModule,
    NgbTypeaheadModule,
    NgbTimepickerModule,
  ],
})
export class PatientsModule {}
