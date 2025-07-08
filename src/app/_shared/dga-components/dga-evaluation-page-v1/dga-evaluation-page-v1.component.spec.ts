import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaEvaluationPageV1Component } from './dga-evaluation-page-v1.component';

describe('EvaluationPageV1Component', () => {
  let component: DgaEvaluationPageV1Component;
  let fixture: ComponentFixture<DgaEvaluationPageV1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [DgaEvaluationPageV1Component]
    });
    fixture = TestBed.createComponent(DgaEvaluationPageV1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
