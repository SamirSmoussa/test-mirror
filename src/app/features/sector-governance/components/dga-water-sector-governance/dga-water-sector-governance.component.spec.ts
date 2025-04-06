import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaWaterSectorGovernanceComponent } from './dga-water-sector-governance.component';

describe('WaterSectorGovernanceComponent', () => {
  let component: DgaWaterSectorGovernanceComponent;
  let fixture: ComponentFixture<DgaWaterSectorGovernanceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaWaterSectorGovernanceComponent]
    });
    fixture = TestBed.createComponent(DgaWaterSectorGovernanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
