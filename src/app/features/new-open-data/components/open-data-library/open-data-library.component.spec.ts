import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpenDataLibraryComponent } from './open-data-library.component';

describe('OpenDataLibraryComponent', () => {
  let component: OpenDataLibraryComponent;
  let fixture: ComponentFixture<OpenDataLibraryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OpenDataLibraryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OpenDataLibraryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
