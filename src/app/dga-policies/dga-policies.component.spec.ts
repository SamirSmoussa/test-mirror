import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaPoliciesComponent } from './dga-policies.component';

describe('PoliciesComponent', () => {
  let component: DgaPoliciesComponent;
  let fixture: ComponentFixture<DgaPoliciesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaPoliciesComponent]
    });
    fixture = TestBed.createComponent(DgaPoliciesComponent);
    fixture = TestBed.createComponent(DgaPoliciesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
