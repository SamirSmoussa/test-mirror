import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsumptionCalculateFlatComponent } from './consumption-calculate-flat.component';

describe('ConsumptionCalculateFlatComponent', () => {
  let component: ConsumptionCalculateFlatComponent;
  let fixture: ComponentFixture<ConsumptionCalculateFlatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsumptionCalculateFlatComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsumptionCalculateFlatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
