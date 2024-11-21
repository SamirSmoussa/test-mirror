import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegulationsRulesComponent } from './regulations-rules.component';

describe('RegulationsRulesComponent', () => {
  let component: RegulationsRulesComponent;
  let fixture: ComponentFixture<RegulationsRulesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RegulationsRulesComponent]
    });
    fixture = TestBed.createComponent(RegulationsRulesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
