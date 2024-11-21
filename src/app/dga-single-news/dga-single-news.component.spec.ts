import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaSingleNewsComponent } from './dga-single-news.component';

describe('DgaSingleNewsComponent', () => {
  let component: DgaSingleNewsComponent;
  let fixture: ComponentFixture<DgaSingleNewsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaSingleNewsComponent]
    });
    fixture = TestBed.createComponent(DgaSingleNewsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
