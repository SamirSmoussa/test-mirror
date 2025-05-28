import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ElmComplaintInquiryComponent } from './elm-complaint-inquiry.component';

describe('ElmComplaintInquiryComponent', () => {
  let component: ElmComplaintInquiryComponent;
  let fixture: ComponentFixture<ElmComplaintInquiryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ElmComplaintInquiryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ElmComplaintInquiryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
