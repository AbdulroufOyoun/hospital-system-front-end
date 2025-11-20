import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CalendarRoutingModule } from './calendar-routing.module';
import { CalenderPageComponent } from '../../screens/calender-page/calender-page.component';
import { CalenderComponent } from '../../components/calender/calender.component';
import { SharedModule } from '../../shared/shared.module';
import {
  CalendarModule as AngularCalendarModule,
  DateAdapter,
} from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { FlatpickrModule } from 'angularx-flatpickr';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

@NgModule({
  declarations: [CalenderPageComponent, CalenderComponent],
  imports: [
    CommonModule,
    RouterModule,
    CalendarRoutingModule,
    SharedModule,
    NgbModule,
    FlatpickrModule.forRoot(),
    AngularCalendarModule.forRoot({
      provide: DateAdapter,
      useFactory: adapterFactory,
    }),
  ],
})
export class CalendarModule {}
