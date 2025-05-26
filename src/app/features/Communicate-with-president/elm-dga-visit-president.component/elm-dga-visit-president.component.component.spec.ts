import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ElmDgaVisitPresidentComponentComponent } from './elm-dga-visit-president.component.component';

describe('ElmDgaVisitPresidentComponentComponent', () => {
  let component: ElmDgaVisitPresidentComponentComponent;
  let fixture: ComponentFixture<ElmDgaVisitPresidentComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ElmDgaVisitPresidentComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ElmDgaVisitPresidentComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
