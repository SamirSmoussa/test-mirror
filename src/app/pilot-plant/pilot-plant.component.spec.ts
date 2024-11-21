import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PilotPlantComponent } from './pilot-plant.component';

describe('PilotPlantComponent', () => {
  let component: PilotPlantComponent;
  let fixture: ComponentFixture<PilotPlantComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PilotPlantComponent]
    });
    fixture = TestBed.createComponent(PilotPlantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
