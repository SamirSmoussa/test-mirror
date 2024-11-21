import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaNationalWaterStrategyComponent } from './dga-national-water-strategy.component';

describe('NationalWaterStrategyComponent', () => {
  let component: DgaNationalWaterStrategyComponent;
  let fixture: ComponentFixture<DgaNationalWaterStrategyComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaNationalWaterStrategyComponent]
    });
    fixture = TestBed.createComponent(DgaNationalWaterStrategyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
