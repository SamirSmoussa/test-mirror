import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerifyLicenseComponent } from './verify-license.component';

describe('VerifyLicenseComponent', () => {
  let component: VerifyLicenseComponent;
  let fixture: ComponentFixture<VerifyLicenseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VerifyLicenseComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VerifyLicenseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
