import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WaterResearchCommunityComponent } from './water-research-community.component';

describe('WaterResearchCommunityComponent', () => {
  let component: WaterResearchCommunityComponent;
  let fixture: ComponentFixture<WaterResearchCommunityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WaterResearchCommunityComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WaterResearchCommunityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
