import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WaterIncidentReportAiComponent } from './water-incident-report-ai.component';

describe('WaterIncidentReportAiComponent', () => {
  let component: WaterIncidentReportAiComponent;
  let fixture: ComponentFixture<WaterIncidentReportAiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WaterIncidentReportAiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WaterIncidentReportAiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
