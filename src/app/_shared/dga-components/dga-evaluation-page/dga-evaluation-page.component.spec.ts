import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EvaluationPageComponent } from './dga-evaluation-page.component';

describe('EvaluationPageComponent', () => {
  let component: EvaluationPageComponent;
  let fixture: ComponentFixture<EvaluationPageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [EvaluationPageComponent]
    });
    fixture = TestBed.createComponent(EvaluationPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
