import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerifyLicenseComponent } from './verify-license.component';

describe('VerifyLicenseComponent', () => {
  let component: VerifyLicenseComponent;
  let fixture: ComponentFixture<VerifyLicenseComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VerifyLicenseComponent]
    });
    fixture = TestBed.createComponent(VerifyLicenseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
