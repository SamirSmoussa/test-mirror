import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsumptionCalculateVillaComponent } from './consumption-calculate-villa.component';

describe('ConsumptionCalculateVillaComponent', () => {
  let component: ConsumptionCalculateVillaComponent;
  let fixture: ComponentFixture<ConsumptionCalculateVillaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsumptionCalculateVillaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsumptionCalculateVillaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
