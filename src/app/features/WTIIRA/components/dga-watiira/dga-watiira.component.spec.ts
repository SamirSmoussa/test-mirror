import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaWatiiraComponent } from './dga-watiira.component';

describe('WatiiraComponent', () => {
  let component: DgaWatiiraComponent;
  let fixture: ComponentFixture<DgaWatiiraComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaWatiiraComponent]
    });
    fixture = TestBed.createComponent(DgaWatiiraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
