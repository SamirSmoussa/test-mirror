import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaCardInfoImageComponent } from './dga-card-info-image.component';

describe('DgaCardInfoImageComponent', () => {
  let component: DgaCardInfoImageComponent;
  let fixture: ComponentFixture<DgaCardInfoImageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaCardInfoImageComponent]
    });
    fixture = TestBed.createComponent(DgaCardInfoImageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
