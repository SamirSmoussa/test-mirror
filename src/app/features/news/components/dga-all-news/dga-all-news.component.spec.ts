import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaAllNewsComponent } from './dga-all-news.component';

describe('DgaAllNewsComponent', () => {
  let component: DgaAllNewsComponent;
  let fixture: ComponentFixture<DgaAllNewsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaAllNewsComponent]
    });
    fixture = TestBed.createComponent(DgaAllNewsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
