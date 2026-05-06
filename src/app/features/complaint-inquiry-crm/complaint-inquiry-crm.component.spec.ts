import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComplaintInquiryCrmComponent } from './complaint-inquiry-crm.component';

describe('ComplaintInquiryCrmComponent', () => {
  let component: ComplaintInquiryCrmComponent;
  let fixture: ComponentFixture<ComplaintInquiryCrmComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComplaintInquiryCrmComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComplaintInquiryCrmComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
