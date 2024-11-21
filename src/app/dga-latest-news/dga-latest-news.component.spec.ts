import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaLatestNewsComponent } from './dga-latest-news.component';

describe('DgaLatestNewsComponent', () => {
  let component: DgaLatestNewsComponent;
  let fixture: ComponentFixture<DgaLatestNewsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaLatestNewsComponent]
    });
    fixture = TestBed.createComponent(DgaLatestNewsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
