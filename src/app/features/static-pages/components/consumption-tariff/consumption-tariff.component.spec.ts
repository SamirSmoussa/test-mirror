import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsumptionTariffComponent } from './consumption-tariff.component';

describe('ConsumptionTariffComponent', () => {
  let component: ConsumptionTariffComponent;
  let fixture: ComponentFixture<ConsumptionTariffComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsumptionTariffComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsumptionTariffComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
