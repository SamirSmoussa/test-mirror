import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaEventsCalendarCardComponent } from './dga-events-calendar-card.component';

describe('DgaEventsCalendarCardComponent', () => {
  let component: DgaEventsCalendarCardComponent;
  let fixture: ComponentFixture<DgaEventsCalendarCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DgaEventsCalendarCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DgaEventsCalendarCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
