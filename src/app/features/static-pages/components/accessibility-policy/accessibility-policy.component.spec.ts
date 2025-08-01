import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccessibilityPolicyComponent } from './accessibility-policy.component';

describe('AccessibilityPolicyComponent', () => {
  let component: AccessibilityPolicyComponent;
  let fixture: ComponentFixture<AccessibilityPolicyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccessibilityPolicyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccessibilityPolicyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
