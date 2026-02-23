import { Component } from '@angular/core';

@Component({
  selector: 'app-dga-survey-side',
  standalone: true,
  imports: [],
  templateUrl: './dga-survey-side.component.html',
  styleUrl: './dga-survey-side.component.scss'
})
export class DgaSurveySideComponent {
  en = $localize`:@@en:en`
  surveyUrl = 'https://dxmisurvey.my.gov.sa/survey/p/steps/1/5b4fe765-4b83-4242-9613-efbd77349619/register';
  openSurvey() {
    window.open(this.surveyUrl, '_blank', 'noopener');
  }
}
