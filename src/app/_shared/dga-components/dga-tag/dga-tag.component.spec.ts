import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaTagComponent } from './dga-tag.component';

describe('DgaTagComponent', () => {
  let component: DgaTagComponent;
  let fixture: ComponentFixture<DgaTagComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaTagComponent]
    });
    fixture = TestBed.createComponent(DgaTagComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
