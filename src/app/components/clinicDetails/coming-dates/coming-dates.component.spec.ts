import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComingDatesComponent } from './coming-dates.component';

describe('ComingDatesComponent', () => {
  let component: ComingDatesComponent;
  let fixture: ComponentFixture<ComingDatesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ComingDatesComponent]
    });
    fixture = TestBed.createComponent(ComingDatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
