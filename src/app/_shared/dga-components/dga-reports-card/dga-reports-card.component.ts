//dga-reports-card
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DgaButtonComponent } from '../dga-button/dga-button.component';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-dga-reports-card',
  standalone: true,
  templateUrl: './dga-reports-card.component.html',
  styleUrls: ['./dga-reports-card.component.scss'], imports: [
    DgaButtonComponent,
    CommonModule,
    RouterModule
  ],
})
export class DgaReportsCardComponent {

  @Input() title: string = '';
  @Input() date: string = '';
  @Input() link: string = '';
  @Input() description: string = '';
  @Input() img: string = '';
  @Input() news: any;
  @Output() aiDialogRequest = new EventEmitter<{report: any, event: MouseEvent}>();
  isAISummarizationActive:Boolean = environment.aiSummarizationActive;


  en = $localize`:@@en:en`

  openAiDialog(event: MouseEvent): void {
    console.log("HI");
    // Stop event propagation to prevent card click actions
    event.stopPropagation();
    event.preventDefault();
    
    // Emit event with the current report data
    this.aiDialogRequest.emit({
      report: this.news,
      event: event
    });
  }

}
