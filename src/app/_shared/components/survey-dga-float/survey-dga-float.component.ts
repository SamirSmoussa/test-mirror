import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { SurveyPopupService } from '../../_services/survey-popup.service';

@Component({
    selector: 'app-survey-dga-float',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './survey-dga-float.component.html',
    styleUrl: './survey-dga-float.component.scss',
})
export class SurveyDgaFloatComponent {
    @Input() title = 'قيم تجربتك الرقمية';
    @Input() description = 'بالتزامن مع إطلاق مؤشر نضج التجربة الرقمية، نرحب بمشاركتك لتحسين جودة الخدمات الرقمية وتعزيز تجربة المستفيد'
    @Input() buttonText = 'ابدأ التقييم';
    surveyUrl = 'https://dxmisurvey.my.gov.sa/survey/p/steps/1/5b4fe765-4b83-4242-9613-efbd77349619/register';

    @Output() close = new EventEmitter<void>();
    @Output() openSurvey = new EventEmitter<void>();

    constructor(private surveyPopupService: SurveyPopupService) { }

    onClose() {
        this.surveyPopupService.markSurveyClosed();
        this.close.emit();
    }

    onOpenSurvey() {
        window.open(this.surveyUrl, '_blank', 'noopener');
        this.surveyPopupService.markSurveyCompleted();
        this.openSurvey.emit();
    }
}

