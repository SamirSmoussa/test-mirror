import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaSlideServicesNationalDay95Component } from './dga-slide-services-national-day-95.component';

describe('DgaSlideServicesNationalDay95Component', () => {
  let component: DgaSlideServicesNationalDay95Component;
  let fixture: ComponentFixture<DgaSlideServicesNationalDay95Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaSlideServicesNationalDay95Component]
    });
    fixture = TestBed.createComponent(DgaSlideServicesNationalDay95Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
