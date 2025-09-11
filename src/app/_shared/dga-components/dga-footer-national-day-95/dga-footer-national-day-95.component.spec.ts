import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaFooterNationalDay95Component } from './dga-footer-national-day-95.component';

describe('DgaFooterNationalDay95Component', () => {
  let component: DgaFooterNationalDay95Component;
  let fixture: ComponentFixture<DgaFooterNationalDay95Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaFooterNationalDay95Component]
    });
    fixture = TestBed.createComponent(DgaFooterNationalDay95Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
