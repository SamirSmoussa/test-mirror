import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { RatingEventService } from '../../_services/rating-event.service';

@Component({
  selector: 'app-dga-rating',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <!-- <div class="py-6 px-3 mx-auto space-y-4 max-w-md"> -->
    <div class="pt-3 space-y-4">
      <hr class="border-gray-200" />

      <!-- Experience Rating -->
      <p class="text-gray-700 font-bold mb-4">
        {{ en == 'en' ? 'How was your experience?' : 'كيف كانت تجربتك؟' }}
        <span class="text-red-500">*</span>
      </p>

      <div class="mb-2">
        <div class="flex justify-start mb-2">
          <span
            *ngFor="let star of [1, 2, 3, 4, 5]"
            class="select-none text-4xl mx-1 cursor-pointer transition-colors duration-200"
            [ngClass]="{
              'text-gray-300': star > rating,
              'text-amber-400': star <= rating
            }"
            (click)="rate(star)"
            (mouseenter)="hoverRating = star"
            (mouseleave)="hoverRating = 0"
          >
            ★
          </span>
        </div>
        
        <!-- Rating Labels -->
        <div class="flex justify-start">
          <span
            *ngFor="let star of [1, 2, 3, 4, 5]"
            class="text-sm text-gray-500 mx-1 text-center whitespace-nowrap"
            style="width: 2.3rem;"
          >
            <ng-container *ngIf="star === 1">{{ en == 'en' ? 'Poor' : 'سىء' }}</ng-container>
            <ng-container *ngIf="star === 5">{{ en == 'en' ? 'Excellent' : 'ممتاز' }}</ng-container>
          </span>
        </div>
      </div>

      <!-- Application Process Rating -->
      <p class="text-gray-700 font-bold mb-4 mt-6">
        {{ en == 'en' ? 'How satisfied are you with the ease of the application process?' : 'ما مدى رضاك على سهولة إجراءات تقديم الطلب؟' }}
        <span class="text-red-500">*</span>
      </p>

      <div class="mb-6">
        <div class="flex justify-start mb-2">
          <span
            *ngFor="let star of [1, 2, 3, 4, 5]"
            class="select-none text-4xl mx-1 cursor-pointer transition-colors duration-200"
            [ngClass]="{
              'text-gray-300': star > applicationRating,
              'text-amber-400': star <= applicationRating
            }"
            (click)="rateApplication(star)"
            (mouseenter)="hoverApplicationRating = star"
            (mouseleave)="hoverApplicationRating = 0"
          >
            ★
          </span>
        </div>
        
        <!-- Rating Labels -->
        <div class="flex justify-start">
          <span
            *ngFor="let star of [1, 2, 3, 4, 5]"
            class="text-sm text-gray-500 mx-1 text-center whitespace-nowrap"
            style="width: 2.3rem;"
          >
            <ng-container *ngIf="star === 1">{{ en == 'en' ? 'Poor' : 'سىء' }}</ng-container>
            <ng-container *ngIf="star === 5">{{ en == 'en' ? 'Excellent' : 'ممتاز' }}</ng-container>
          </span>
        </div>
      </div>

      <textarea
        [(ngModel)]="feedback"
        placeholder="{{
          en == 'en' ? 'Write your feedback here...' : 'اكتب ملاحظاتك هنا...'
        }}"
        rows="3"
        class="w-full p-3 text-gray-700 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200"
      ></textarea>

      <div class="flex justify-end mt-6 gap-4">
      <button
          (click)="close()"
          class="px-6 py-2 text-gray-700 bg-gray-100 font-medium rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-opacity-50 transition-all duration-200"
        >
          {{ en == 'en' ? 'Close' : 'إغلاق' }}
        </button>
      <button
          (click)="submit()"
          [disabled]="!rating || !applicationRating"
          class="px-6 py-2 btn bg-[#1b8354] text-white font-medium rounded-lg hover:bg-[#166b47] focus:outline-none focus:ring-2 focus:ring-[#1b8354] focus:ring-opacity-50 transition-all duration-200"
          [ngClass]="{'opacity-50 cursor-not-allowed': !rating || !applicationRating}"
        >
          {{ en == 'en' ? 'Submit' : 'إرسال' }}
        </button>
      </div>
    </div>
  `,
})
export class DgaRatingComponent implements OnInit {
  en = $localize`:@@en:en`;
  private apiUrl = environment.apiUrl;

  // Experience rating
  rating = 0;
  hoverRating = 0;
  
  // Application process rating
  applicationRating = 0;
  hoverApplicationRating = 0;
  
  feedback = '';
  fullUrl: string = '';
  userIp: string = '';
  submitError: string = '';
  submitSuccess: boolean = false;

  constructor(private http: HttpClient, 
    private ratingEventService: RatingEventService) { }

  ngOnInit() {
    this.fullUrl = window.location.href;
    this.getUserIp();
  }

  getUserIp() {
    this.http.get('https://api.ipify.org?format=json').subscribe(
      (response: any) => {
        this.userIp = response.ip;
      },
      (error) => {
        console.error('Error fetching IP:', error);
        this.userIp = 'Unable to fetch IP';
      }
    );
  }

  rate(star: number) {
    this.rating = star;
  }

  rateApplication(star: number) {
    this.applicationRating = star;
  }

  submit() {
    const submissionData = {
      experienceRating: this.rating,
      applicationProcessRating: this.applicationRating,
      feedback: this.feedback,
      fullUrl: this.fullUrl,
      userIp: this.userIp,
    };

    console.log('Submission data:', submissionData);

    this.http
      .post(`${this.apiUrl}/api/ServiceRatingFeedback`, submissionData)
      .subscribe(
        (response: any) => {
          console.log('Rating submitted successfully:', response);
          this.submitSuccess = true;
          this.submitError = '';

          // notification
          this.ratingEventService.notifyRatingUpdate(this.fullUrl);

          // You might want to reset the form or close the component here
        },
        (error: HttpErrorResponse) => {
          console.error('Error submitting rating:', error);
          this.submitSuccess = false;
          if (error.status === 400) {
            this.submitError = 'Please check your input and try again.';
          } else {
            this.submitError =
              'An unexpected error occurred. Please try again later.';
          }
        }
      );
  }

  close() {
    // Implement your close logic here
    // For example, you might want to emit an event to the parent component
    // @Output() closeRating = new EventEmitter<void>();
    // this.closeRating.emit();
  }
}