import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaBoardOfDirectorsV2Component } from './dga-board-of-directors.component';

describe('BoardOfDirectorsComponent', () => {
  let component: DgaBoardOfDirectorsV2Component;
  let fixture: ComponentFixture<DgaBoardOfDirectorsV2Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaBoardOfDirectorsV2Component]
    });
    fixture = TestBed.createComponent(DgaBoardOfDirectorsV2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
