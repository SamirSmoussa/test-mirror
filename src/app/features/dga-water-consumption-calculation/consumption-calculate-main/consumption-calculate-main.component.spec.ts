import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsumptionCalculateMainComponent } from './consumption-calculate-main.component';

describe('ConsumptionCalculateMainComponent', () => {
  let component: ConsumptionCalculateMainComponent;
  let fixture: ComponentFixture<ConsumptionCalculateMainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsumptionCalculateMainComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsumptionCalculateMainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
