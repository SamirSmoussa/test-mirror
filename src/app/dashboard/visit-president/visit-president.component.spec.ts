import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VisitPresidentComponent } from './visit-president.component';

describe('VisitPresidentComponent', () => {
  let component: VisitPresidentComponent;
  let fixture: ComponentFixture<VisitPresidentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VisitPresidentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VisitPresidentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
