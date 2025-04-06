import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaEscalateComplaintsComponent } from './dga-escalate-complaints.component';

describe('DgaEscalateComplaintsComponent', () => {
  let component: DgaEscalateComplaintsComponent;
  let fixture: ComponentFixture<DgaEscalateComplaintsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaEscalateComplaintsComponent]
    });
    fixture = TestBed.createComponent(DgaEscalateComplaintsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
