import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JadaratComponent } from './jadarat.component';

describe('JadaratComponent', () => {
  let component: JadaratComponent;
  let fixture: ComponentFixture<JadaratComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JadaratComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JadaratComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
