import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { UsersRoutingModule } from './users-routing.module';
import { UsersComponent } from '../../screens/users/users.component';
import { DoctorDetailsComponent } from '../../screens/doctor-details/doctor-details.component';
import { TableComponent } from '../../components/table/table.component';
import { SharedModule } from '../../shared/shared.module';
import {
  NgbModule,
  NgbPaginationModule,
  NgbTypeaheadModule,
} from '@ng-bootstrap/ng-bootstrap';
import { ExportService } from '../../services/export/export.service';

@NgModule({
  declarations: [UsersComponent, DoctorDetailsComponent, TableComponent],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule,
    UsersRoutingModule,
    SharedModule,
    NgbModule,
    NgbPaginationModule,
    NgbTypeaheadModule,
  ],
  providers: [ExportService],
})
export class UsersModule {}
