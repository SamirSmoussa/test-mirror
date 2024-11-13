import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaCardServiceComponent } from './dga-card-service.component';

describe('DgaCardInfoComponent', () => {
  let component: DgaCardServiceComponent;
  let fixture: ComponentFixture<DgaCardServiceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaCardServiceComponent]
    });
    fixture = TestBed.createComponent(DgaCardServiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
