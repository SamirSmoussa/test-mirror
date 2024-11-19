import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BoardOfDirectorsV2Component } from './board-of-directorsV2.component';

describe('BoardOfDirectorsComponent', () => {
  let component: BoardOfDirectorsV2Component;
  let fixture: ComponentFixture<BoardOfDirectorsV2Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BoardOfDirectorsV2Component]
    });
    fixture = TestBed.createComponent(BoardOfDirectorsV2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
