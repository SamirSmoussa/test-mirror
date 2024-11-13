import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaCardOpenDataComponent } from './dga-card-open-data.component';

describe('DgaCardOpenDataComponent', () => {
  let component: DgaCardOpenDataComponent;
  let fixture: ComponentFixture<DgaCardOpenDataComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaCardOpenDataComponent]
    });
    fixture = TestBed.createComponent(DgaCardOpenDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
