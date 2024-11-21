import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaLaborateiesWatiiraComponent } from './dga-laborateies-watiira.component';

describe('LaborateiesWatiiraComponent', () => {
  let component: DgaLaborateiesWatiiraComponent;
  let fixture: ComponentFixture<DgaLaborateiesWatiiraComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaLaborateiesWatiiraComponent]
    });
    fixture = TestBed.createComponent(DgaLaborateiesWatiiraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
