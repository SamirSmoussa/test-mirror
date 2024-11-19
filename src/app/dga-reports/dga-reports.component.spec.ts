import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaReportsComponent } from './dga-reports.component';

describe('ReportsComponent', () => {
  let component: DgaReportsComponent;
  let fixture: ComponentFixture<DgaReportsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaReportsComponent]
    });
    fixture = TestBed.createComponent(DgaReportsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
