import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventsBoxDetailComponent } from './events-box-detail.component';

describe('EventsBoxDetailComponent', () => {
  let component: EventsBoxDetailComponent;
  let fixture: ComponentFixture<EventsBoxDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventsBoxDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EventsBoxDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
