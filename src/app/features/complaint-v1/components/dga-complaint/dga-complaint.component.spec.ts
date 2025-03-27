import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DgaComplaintComponent } from './dga-complaint.component';

describe('VisitComponent', () => {
  let component: DgaComplaintComponent;
  let fixture: ComponentFixture<DgaComplaintComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaComplaintComponent],
    });
    fixture = TestBed.createComponent(DgaComplaintComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
