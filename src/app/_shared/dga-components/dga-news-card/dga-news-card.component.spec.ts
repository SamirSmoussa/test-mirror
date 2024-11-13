import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaNewsCardComponent } from './dga-news-card.component';

describe('DgaNewsCardComponent', () => {
  let component: DgaNewsCardComponent;
  let fixture: ComponentFixture<DgaNewsCardComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaNewsCardComponent]
    });
    fixture = TestBed.createComponent(DgaNewsCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
