import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaOpenDataComponent } from './dga-open-data.component';
import { } from '../open-data/open-data.component';

describe('OpenDataComponent', () => {
  let component: DgaOpenDataComponent;
  let fixture: ComponentFixture<DgaOpenDataComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [DgaOpenDataComponent]
    });
    fixture = TestBed.createComponent(DgaOpenDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
