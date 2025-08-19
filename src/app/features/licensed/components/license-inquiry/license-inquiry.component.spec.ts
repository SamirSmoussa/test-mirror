import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LicenseInquiryComponent } from './license-inquiry.component';

describe('LicenseInquiryComponent', () => {
  let component: LicenseInquiryComponent;
  let fixture: ComponentFixture<LicenseInquiryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LicenseInquiryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LicenseInquiryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
