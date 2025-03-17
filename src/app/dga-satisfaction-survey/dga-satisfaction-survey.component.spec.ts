import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaSatisfactionSurveyComponent } from './dga-satisfaction-survey.component';

describe('DgaSatisfactionSurveyComponent', () => {
  let component: DgaSatisfactionSurveyComponent;
  let fixture: ComponentFixture<DgaSatisfactionSurveyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DgaSatisfactionSurveyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DgaSatisfactionSurveyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
