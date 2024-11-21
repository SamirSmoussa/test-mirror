import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaSuggestionsComponent } from './dga-suggestions.component';

describe('DgaSuggestionsComponent', () => {
  let component: DgaSuggestionsComponent;
  let fixture: ComponentFixture<DgaSuggestionsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaSuggestionsComponent]
    });
    fixture = TestBed.createComponent(DgaSuggestionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
