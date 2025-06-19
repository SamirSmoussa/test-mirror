import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VisitorSatisfactionFeedbackComponent } from './visitor-satisfaction-feedback.component';

describe('VisitorSatisfactionFeedbackComponent', () => {
  let component: VisitorSatisfactionFeedbackComponent;
  let fixture: ComponentFixture<VisitorSatisfactionFeedbackComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VisitorSatisfactionFeedbackComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VisitorSatisfactionFeedbackComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
