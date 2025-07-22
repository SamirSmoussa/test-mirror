import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PublicVisualsDetailsComponent } from './public-visuals-details.component';

describe('PublicVisualsDetailsComponent', () => {
  let component: PublicVisualsDetailsComponent;
  let fixture: ComponentFixture<PublicVisualsDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PublicVisualsDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PublicVisualsDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
