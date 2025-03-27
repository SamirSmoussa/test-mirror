import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaWaterAuthorityStrategyComponent } from './dga-water-authority-strategy.component';

describe('WaterAuthorityStrategyComponent', () => {
  let component: DgaWaterAuthorityStrategyComponent;
  let fixture: ComponentFixture<DgaWaterAuthorityStrategyComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaWaterAuthorityStrategyComponent]
    });
    fixture = TestBed.createComponent(DgaWaterAuthorityStrategyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
