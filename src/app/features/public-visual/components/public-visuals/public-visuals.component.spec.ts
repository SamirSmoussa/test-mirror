import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PublicVisualsComponent } from './public-visuals.component';

describe('PublicVisualsComponent', () => {
  let component: PublicVisualsComponent;
  let fixture: ComponentFixture<PublicVisualsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PublicVisualsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PublicVisualsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
