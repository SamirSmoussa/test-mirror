import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VisitComponent } from './dga-visit-president.component';

describe('VisitComponent', () => {
  let component: VisitComponent;
  let fixture: ComponentFixture<VisitComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VisitComponent]
    });
    fixture = TestBed.createComponent(VisitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
