import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WaterAcademyComponent } from './water-academy.component';

describe('WaterAcademyComponent', () => {
  let component: WaterAcademyComponent;
  let fixture: ComponentFixture<WaterAcademyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WaterAcademyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WaterAcademyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
