import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaSlideServicesComponent } from './dga-slide-services.component';

describe('DgaSlideServicesComponent', () => {
  let component: DgaSlideServicesComponent;
  let fixture: ComponentFixture<DgaSlideServicesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaSlideServicesComponent]
    });
    fixture = TestBed.createComponent(DgaSlideServicesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
