import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaCardInfoComponent } from './dga-card-info.component';

describe('DgaCardInfoComponent', () => {
  let component: DgaCardInfoComponent;
  let fixture: ComponentFixture<DgaCardInfoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaCardInfoComponent]
    });
    fixture = TestBed.createComponent(DgaCardInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
