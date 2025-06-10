import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SafeUsagePolicyComponent } from './safe-usage-policy.component';

describe('SafeUsagePolicyComponent', () => {
  let component: SafeUsagePolicyComponent;
  let fixture: ComponentFixture<SafeUsagePolicyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SafeUsagePolicyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SafeUsagePolicyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
