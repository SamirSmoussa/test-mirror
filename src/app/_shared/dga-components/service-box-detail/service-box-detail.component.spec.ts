import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceBoxDetailComponent } from './service-box-detail.component';

describe('ServiceBoxDetailComponent', () => {
  let component: ServiceBoxDetailComponent;
  let fixture: ComponentFixture<ServiceBoxDetailComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ServiceBoxDetailComponent]
    });
    fixture = TestBed.createComponent(ServiceBoxDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
