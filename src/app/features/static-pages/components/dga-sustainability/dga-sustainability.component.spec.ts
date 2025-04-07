import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaSustainabilityComponent } from './dga-sustainability.component';

describe('SustainabilityComponent', () => {
  let component: DgaSustainabilityComponent;
  let fixture: ComponentFixture<DgaSustainabilityComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaSustainabilityComponent]
    });
    fixture = TestBed.createComponent(DgaSustainabilityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
