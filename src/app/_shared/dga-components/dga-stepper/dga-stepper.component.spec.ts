import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaStepperComponent } from './dga-stepper.component';

describe('DgaStepperComponent', () => {
  let component: DgaStepperComponent;
  let fixture: ComponentFixture<DgaStepperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DgaStepperComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DgaStepperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
