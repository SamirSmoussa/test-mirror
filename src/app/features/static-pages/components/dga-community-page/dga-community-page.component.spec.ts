import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaCommunityPageComponent } from './dga-community-page.component';

describe('CommunityPageComponent', () => {
  let component: DgaCommunityPageComponent;
  let fixture: ComponentFixture<DgaCommunityPageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaCommunityPageComponent]
    });
    fixture = TestBed.createComponent(DgaCommunityPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
