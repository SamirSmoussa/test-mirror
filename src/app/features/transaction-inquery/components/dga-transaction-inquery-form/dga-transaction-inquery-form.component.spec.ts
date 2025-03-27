import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaTransactionInqueryFormComponent } from './dga-transaction-inquery-form.component';

describe('DgaTransactionInqueryFormComponent', () => {
  let component: DgaTransactionInqueryFormComponent;
  let fixture: ComponentFixture<DgaTransactionInqueryFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DgaTransactionInqueryFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DgaTransactionInqueryFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
