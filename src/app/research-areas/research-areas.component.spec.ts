import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResearchAreasComponent } from './research-areas.component';

describe('ResearchAreasComponent', () => {
  let component: ResearchAreasComponent;
  let fixture: ComponentFixture<ResearchAreasComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ResearchAreasComponent]
    });
    fixture = TestBed.createComponent(ResearchAreasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
