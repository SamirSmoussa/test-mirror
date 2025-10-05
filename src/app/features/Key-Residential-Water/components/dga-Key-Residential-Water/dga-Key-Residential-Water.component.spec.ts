import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaWaterSectorGovernanceComponent } from './dga-Key-Residential-Water.component';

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
