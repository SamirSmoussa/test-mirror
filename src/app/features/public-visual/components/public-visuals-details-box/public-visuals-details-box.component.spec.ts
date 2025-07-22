import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PublicVisualsDetailsBoxComponent } from './public-visuals-details-box.component';

describe('PublicVisualsDetailsBoxComponent', () => {
  let component: PublicVisualsDetailsBoxComponent;
  let fixture: ComponentFixture<PublicVisualsDetailsBoxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PublicVisualsDetailsBoxComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PublicVisualsDetailsBoxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
