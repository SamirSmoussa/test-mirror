import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaCardInfoTextComponent } from './dga-card-info-text.component';

describe('DgaCardInfoTextComponent', () => {
  let component: DgaCardInfoTextComponent;
  let fixture: ComponentFixture<DgaCardInfoTextComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaCardInfoTextComponent]
    });
    fixture = TestBed.createComponent(DgaCardInfoTextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
