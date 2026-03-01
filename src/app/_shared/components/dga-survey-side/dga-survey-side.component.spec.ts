import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaSurveySideComponent } from './dga-survey-side.component';

describe('DgaSurveySideComponent', () => {
  let component: DgaSurveySideComponent;
  let fixture: ComponentFixture<DgaSurveySideComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DgaSurveySideComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DgaSurveySideComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
