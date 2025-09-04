import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventsCalendarDetailsComponent } from './events-calendar-details.component';

describe('EventsCalendarDetailsComponent', () => {
  let component: EventsCalendarDetailsComponent;
  let fixture: ComponentFixture<EventsCalendarDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventsCalendarDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EventsCalendarDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
