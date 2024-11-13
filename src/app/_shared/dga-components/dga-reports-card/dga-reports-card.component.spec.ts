import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaReportsCardComponent } from './dga-reports-card.component';

describe('DgaReportsCardComponent', () => {
  let component: DgaReportsCardComponent;
  let fixture: ComponentFixture<DgaReportsCardComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaReportsCardComponent]
    });
    fixture = TestBed.createComponent(DgaReportsCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
