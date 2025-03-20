import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface SatisfactionSurveyRequest {
    serviceType: number;
    speedRating: number;
    qualityRating: number;
    overallRating: number;
    qualityFeedback?: string; // Add this new field
    feedback?: string;
}

export interface SurveyVerificationResponse {
    isValid: boolean;
    isExpired?: boolean;
    isCompleted?: boolean;
    referenceId?: string;
    serviceType?: number;
    expiryDate?: string;
    message?: string;
  }

@Injectable({
    providedIn: 'root'
})
export class SatisfactionSurveyService {
    private apiUrl = environment.apiUrl;

    constructor(private http: HttpClient) { }

    /**
     * Verify if the survey token is valid
     * @param token The survey token
     */
    verifySurveyToken(token: string): Observable<SurveyVerificationResponse> {
        return this.http.get<SurveyVerificationResponse>(`${this.apiUrl}/api/SatisfactionSurvey/verify/${token}`);
    }

    /**
     * Submit the survey responses
     * @param token The survey token
     * @param data The survey data
     */
    submitSurvey(token: string, data: SatisfactionSurveyRequest): Observable<any> {
        return this.http.post(`${this.apiUrl}/api/SatisfactionSurvey/submit/${token}`, data);
    }

    /**
     * Get all surveys (admin only)
     * @param page The page number
     * @param pageSize The page size
     */
    getAllSurveys(page: number = 1, pageSize: number = 10): Observable<any> {
        return this.http.get(`${this.apiUrl}/api/SatisfactionSurvey?page=${page}&pageSize=${pageSize}`);
    }

    /**
     * Get survey statistics (admin only)
     */
    getSurveyStatistics(): Observable<any> {
        return this.http.get(`${this.apiUrl}/api/SatisfactionSurvey/statistics`);
    }
}