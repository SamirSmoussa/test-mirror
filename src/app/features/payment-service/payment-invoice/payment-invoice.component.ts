import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-payment-invoice',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './payment-invoice.component.html',
})
export class PaymentInvoiceComponent implements OnInit {
  baseUrl = environment.apiUrl;
  en = $localize`:@@en:en`;

  checkResponseResult: any;

  constructor(private http: HttpClient, private route: ActivatedRoute) { }

  ngOnInit(): void {
    const transactionId = this.route.snapshot.paramMap.get('transactionId');

    this.http.get(`${this.baseUrl}/api/rajhi-payments/transactions/${transactionId}`).subscribe({
      next: (res: any) => {
        this.checkResponseResult = res;
      },
      error: (err) => {
        this.checkResponseResult = null;
      },
    });
  }

}
