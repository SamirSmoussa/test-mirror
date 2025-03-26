import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResearchAreasTabComponent } from './research-areas-tab.component';

describe('ResearchAreasTabComponent', () => {
  let component: ResearchAreasTabComponent;
  let fixture: ComponentFixture<ResearchAreasTabComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ResearchAreasTabComponent]
    });
    fixture = TestBed.createComponent(ResearchAreasTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
