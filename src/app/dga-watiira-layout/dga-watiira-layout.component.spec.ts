import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaWatiiraLayoutComponent } from './dga-watiira-layout.component';

describe('WatiiraLayoutComponent', () => {
  let component: DgaWatiiraLayoutComponent;
  let fixture: ComponentFixture<DgaWatiiraLayoutComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaWatiiraLayoutComponent]
    });
    fixture = TestBed.createComponent(DgaWatiiraLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
