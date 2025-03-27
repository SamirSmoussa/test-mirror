import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaStarRatingComponent } from './dga-star-rating.component';

describe('DgaStarRatingComponent', () => {
  let component: DgaStarRatingComponent;
  let fixture: ComponentFixture<DgaStarRatingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DgaStarRatingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DgaStarRatingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
