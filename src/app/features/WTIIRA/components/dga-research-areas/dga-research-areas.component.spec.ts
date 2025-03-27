import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaResearchAreasComponent } from './dga-research-areas.component';

describe('ResearchAreasComponent', () => {
  let component: DgaResearchAreasComponent;
  let fixture: ComponentFixture<DgaResearchAreasComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaResearchAreasComponent]
    });
    fixture = TestBed.createComponent(DgaResearchAreasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
