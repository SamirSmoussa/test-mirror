import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommunityParticipationComponent } from './community-participation.component';

describe('CommunityParticipationComponent', () => {
  let component: CommunityParticipationComponent;
  let fixture: ComponentFixture<CommunityParticipationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommunityParticipationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommunityParticipationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
