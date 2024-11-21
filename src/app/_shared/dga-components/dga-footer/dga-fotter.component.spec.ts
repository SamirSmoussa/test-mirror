import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaFotterComponent } from './dga-footer.component';

describe('DgaFotterComponent', () => {
  let component: DgaFotterComponent;
  let fixture: ComponentFixture<DgaFotterComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaFotterComponent]
    });
    fixture = TestBed.createComponent(DgaFotterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
