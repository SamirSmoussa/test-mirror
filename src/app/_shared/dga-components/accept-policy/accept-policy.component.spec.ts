import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcceptPolicyComponent } from './accept-policy.component';

describe('AcceptPolicyComponent', () => {
  let component: AcceptPolicyComponent;
  let fixture: ComponentFixture<AcceptPolicyComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AcceptPolicyComponent]
    });
    fixture = TestBed.createComponent(AcceptPolicyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
