import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaCounterComponent } from './dga-counter.component';

describe('DgaCounterComponent', () => {
  let component: DgaCounterComponent;
  let fixture: ComponentFixture<DgaCounterComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaCounterComponent]
    });
    fixture = TestBed.createComponent(DgaCounterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
