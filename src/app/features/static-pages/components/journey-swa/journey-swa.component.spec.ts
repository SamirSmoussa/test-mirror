import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JourneySwaComponent } from './journey-swa.component';

describe('JourneySwaComponent', () => {
  let component: JourneySwaComponent;
  let fixture: ComponentFixture<JourneySwaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JourneySwaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JourneySwaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
