import { TestBed } from '@angular/core/testing';

import { WaterIncidentReportAiService } from './water-incident-report-ai.service';

describe('WaterIncidentReportAiService', () => {
  let service: WaterIncidentReportAiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WaterIncidentReportAiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
