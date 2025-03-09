import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaInvestmentChancesComponent } from './dga-investment-chances.component';

describe('DgaInvestmentChancesComponent', () => {
  let component: DgaInvestmentChancesComponent;
  let fixture: ComponentFixture<DgaInvestmentChancesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DgaInvestmentChancesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DgaInvestmentChancesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
