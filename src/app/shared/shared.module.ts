import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SideBarComponent } from '../components/side-bar/side-bar.component';
import { ReportsCardComponent } from '../components/reports-card/reports-card.component';
import { PatientDateCardComponent } from '../components/patient-date-card/patient-date-card.component';
import { EmptyStateComponent } from '../components/empty-state/empty-state.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

@NgModule({
  declarations: [
    SideBarComponent,
    ReportsCardComponent,
    PatientDateCardComponent,
    EmptyStateComponent,
  ],
  imports: [CommonModule, RouterModule, NgbModule],
  exports: [
    SideBarComponent,
    ReportsCardComponent,
    PatientDateCardComponent,
    EmptyStateComponent,
  ],
})
export class SharedModule {}
