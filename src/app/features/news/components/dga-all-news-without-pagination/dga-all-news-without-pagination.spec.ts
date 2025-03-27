import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaAllNewsWithoutPaginationComponent } from './dga-all-news-without-pagination.component';

describe('DgaAllNewsWithoutPaginationComponent', () => {
  let component: DgaAllNewsWithoutPaginationComponent;
  let fixture: ComponentFixture<DgaAllNewsWithoutPaginationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaAllNewsWithoutPaginationComponent]
    });
    fixture = TestBed.createComponent(DgaAllNewsWithoutPaginationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
