import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaNavbarComponent } from './dga-navbar.component';

describe('DgaNavbarComponent', () => {
  let component: DgaNavbarComponent;
  let fixture: ComponentFixture<DgaNavbarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaNavbarComponent]
    });
    fixture = TestBed.createComponent(DgaNavbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
