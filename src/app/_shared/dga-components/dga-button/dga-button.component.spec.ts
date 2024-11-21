import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaButtonComponent } from './dga-button.component';

describe('DgaButtonComponent', () => {
  let component: DgaButtonComponent;
  let fixture: ComponentFixture<DgaButtonComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaButtonComponent]
    });
    fixture = TestBed.createComponent(DgaButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
