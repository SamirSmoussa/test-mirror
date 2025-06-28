import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaBillCalculatorComponent } from './dga-bill-calculator.component';

describe('BillCalculatorComponent', () => {
  let component: DgaBillCalculatorComponent;
  let fixture: ComponentFixture<DgaBillCalculatorComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaBillCalculatorComponent]
    });
    fixture = TestBed.createComponent(DgaBillCalculatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
