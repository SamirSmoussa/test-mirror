import { CommonModule } from '@angular/common';
import { Component, ElementRef, EventEmitter, Input, Output } from '@angular/core';
import { SurveyPopupService } from '../../_services/survey-popup.service';

@Component({
    selector: 'app-survey-dga-float',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './survey-dga-float.component.html',
    styleUrl: './survey-dga-float.component.scss',
})
export class SurveyDgaFloatComponent {
    @Input() title?: string;
    @Input() description?: string;
    @Input() buttonText?: string;
    surveyUrl = 'https://dxmisurvey.my.gov.sa/survey/p/steps/1/5b4fe765-4b83-4242-9613-efbd77349619/register';

    private readonly fallbackCopy = {
        ar: {
            title: 'قيم تجربتك الرقمية',
            description:
                'بالتزامن مع إطلاق مؤشر نضج التجربة الرقمية، نرحب بمشاركتك لتحسين جودة الخدمات الرقمية وتعزيز تجربة المستفيد',
            buttonText: 'ابدأ التقييم',
        },
        en: {
            title: 'Rate your digital experience',
            description:
                'Along with the launch of the Digital Experience Maturity Index, we welcome your participation to improve digital service quality and enhance user experience.',
            buttonText: 'start',
        },
    } as const;

    currentLang: 'ar' | 'en' = 'ar';

    @Output() close = new EventEmitter<void>();
    @Output() openSurvey = new EventEmitter<void>();

    constructor(
        private elRef: ElementRef,
        private surveyPopupService: SurveyPopupService
    ) {
        const docLang =
            this.elRef.nativeElement.ownerDocument?.documentElement?.getAttribute(
                'lang'
            ) || 'ar';
        this.currentLang = docLang === 'en' ? 'en' : 'ar';
    }

    get resolvedTitle(): string {
        return this.title ?? this.fallbackCopy[this.currentLang].title;
    }

    get resolvedDescription(): string {
        return this.description ?? this.fallbackCopy[this.currentLang].description;
    }

    get resolvedButtonText(): string {
        return this.buttonText ?? this.fallbackCopy[this.currentLang].buttonText;
    }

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

