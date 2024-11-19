import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaPatentsComponent } from './dga-patents.component';

describe('PatentsComponent', () => {
  let component: DgaPatentsComponent;
  let fixture: ComponentFixture<DgaPatentsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaPatentsComponent]
    });
    fixture = TestBed.createComponent(DgaPatentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
