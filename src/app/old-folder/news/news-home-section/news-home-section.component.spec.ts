/* tslint:disable:no-unused-variable */
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewsHomeSectionComponent } from './news-home-section.component';

describe('NewsHomeSectionComponent', () => {
  let component: NewsHomeSectionComponent;
  let fixture: ComponentFixture<NewsHomeSectionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NewsHomeSectionComponent]
    });
    fixture = TestBed.createComponent(NewsHomeSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
