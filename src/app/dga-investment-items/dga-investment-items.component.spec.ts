import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaInvestmentItemsComponent } from './dga-investment-items.component';

describe('DgaInvestmentItemsComponent', () => {
  let component: DgaInvestmentItemsComponent;
  let fixture: ComponentFixture<DgaInvestmentItemsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DgaInvestmentItemsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DgaInvestmentItemsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
