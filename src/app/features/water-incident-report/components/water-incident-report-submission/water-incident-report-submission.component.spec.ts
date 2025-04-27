import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WaterIncidentReportSubmissionComponent } from './water-incident-report-submission.component';

describe('WaterIncidentReportSubmissionComponent', () => {
  let component: WaterIncidentReportSubmissionComponent;
  let fixture: ComponentFixture<WaterIncidentReportSubmissionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WaterIncidentReportSubmissionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WaterIncidentReportSubmissionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
