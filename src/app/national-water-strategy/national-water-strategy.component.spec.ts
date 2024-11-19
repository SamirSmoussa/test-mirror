import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NationalWaterStrategyComponent } from './national-water-strategy.component';

describe('NationalWaterStrategyComponent', () => {
  let component: NationalWaterStrategyComponent;
  let fixture: ComponentFixture<NationalWaterStrategyComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NationalWaterStrategyComponent]
    });
    fixture = TestBed.createComponent(NationalWaterStrategyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
