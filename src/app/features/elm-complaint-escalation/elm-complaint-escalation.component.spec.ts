import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ElmComplaintEscalationComponent } from './elm-complaint-escalation.component';

describe('ElmComplaintEscalationComponent', () => {
  let component: ElmComplaintEscalationComponent;
  let fixture: ComponentFixture<ElmComplaintEscalationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ElmComplaintEscalationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ElmComplaintEscalationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
