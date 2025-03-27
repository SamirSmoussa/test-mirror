import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MediaCenterV2Component } from './media-center-v2.component';

describe('MediaCenterComponent', () => {
  let component: MediaCenterV2Component;
  let fixture: ComponentFixture<MediaCenterV2Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MediaCenterV2Component]
    });
    fixture = TestBed.createComponent(MediaCenterV2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
