import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-rating',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="py-6 px-3 mx-auto space-y-4 max-w-md">
      <hr class="border-gray-200" />

      <!-- Experience Rating -->
      <p class="text-gray-700 font-medium mb-4">
        {{ en == 'en' ? 'How was your experience?' : 'كيف كانت تجربتك؟' }}
      </p>

      <div class="flex justify-center mb-6">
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

      <!-- Application Process Rating -->
      <p class="text-gray-700 font-medium mb-4 mt-6">
        {{ en == 'en' ? 'How satisfied are you with the ease of the application process?' : 'ما مدى رضاك على سهولة إجراءات تقديم الطلب؟' }}
      </p>

      <div class="flex justify-center mb-6">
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

      <textarea
        [(ngModel)]="feedback"
        placeholder="{{
          en == 'en' ? 'Your feedback (optional)' : 'ملاحظاتك (اختياري)'
        }}"
        rows="3"
        class="w-full p-3 text-gray-700 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200"
      ></textarea>

      <div class="flex justify-between mt-6 gap-4">
        <button
          (click)="submit()"
          [disabled]="!rating || !applicationRating"
          class="flex-grow px-6 py-2 btn bg-[#1b8354] text-white"
          [ngClass]="{'opacity-50 cursor-not-allowed': !rating || !applicationRating}"
        >
          {{ en == 'en' ? 'Submit' : 'إرسال' }}
        </button>
        <button
          (click)="close()"
          class="px-6 py-2 text-gray-700 bg-gray-100 font-medium rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-opacity-50 transition-all duration-200"
        >
          {{ en == 'en' ? 'Close' : 'إغلاق' }}
        </button>
      </div>
    </div>
  `,
})
export class RatingComponent implements OnInit {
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

  constructor(private http: HttpClient) { }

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