import { TestBed } from '@angular/core/testing';

import { VisitorSatisfactionFeedbackService } from './visitor-satisfaction-feedback.service';

describe('VisitorSatisfactionFeedbackService', () => {
  let service: VisitorSatisfactionFeedbackService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VisitorSatisfactionFeedbackService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
