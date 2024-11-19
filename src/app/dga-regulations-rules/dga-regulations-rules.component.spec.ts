import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaRegulationsRulesComponent } from './dga-regulations-rules.component';

describe('RegulationsRulesComponent', () => {
  let component: DgaRegulationsRulesComponent;
  let fixture: ComponentFixture<DgaRegulationsRulesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaRegulationsRulesComponent]
    });
    fixture = TestBed.createComponent(DgaRegulationsRulesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
