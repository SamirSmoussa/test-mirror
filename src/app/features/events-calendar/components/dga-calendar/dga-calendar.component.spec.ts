import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaCalendarComponent } from './dga-calendar.component';

describe('DgaCalendarComponent', () => {
  let component: DgaCalendarComponent;
  let fixture: ComponentFixture<DgaCalendarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DgaCalendarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DgaCalendarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
