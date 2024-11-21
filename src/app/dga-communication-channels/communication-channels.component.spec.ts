import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommunicationChannelsComponent } from './dga-communication-channels.component';

describe('CommunicationChannelsComponent', () => {
  let component: CommunicationChannelsComponent;
  let fixture: ComponentFixture<CommunicationChannelsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CommunicationChannelsComponent]
    });
    fixture = TestBed.createComponent(CommunicationChannelsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
