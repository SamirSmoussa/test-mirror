import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PublicVisualsCardComponent } from './public-visuals-card.component';

describe('PublicVisualsCardComponent', () => {
  let component: PublicVisualsCardComponent;
  let fixture: ComponentFixture<PublicVisualsCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PublicVisualsCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PublicVisualsCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
