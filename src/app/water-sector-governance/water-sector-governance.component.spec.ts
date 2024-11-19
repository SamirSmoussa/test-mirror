import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WaterSectorGovernanceComponent } from './water-sector-governance.component';

describe('WaterSectorGovernanceComponent', () => {
  let component: WaterSectorGovernanceComponent;
  let fixture: ComponentFixture<WaterSectorGovernanceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WaterSectorGovernanceComponent]
    });
    fixture = TestBed.createComponent(WaterSectorGovernanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
