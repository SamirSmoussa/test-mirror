import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaRequestVisitComponent } from './dga-request-visit.component';

describe('DgaEscalateComplaintsComponent', () => {
  let component: DgaRequestVisitComponent;
  let fixture: ComponentFixture<DgaRequestVisitComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaRequestVisitComponent]
    });
    fixture = TestBed.createComponent(DgaRequestVisitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
