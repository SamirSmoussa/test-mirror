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
  @Output() aiDialogRequest = new EventEmitter<{ report: any, event: MouseEvent }>();
  isAISummarizationActive: Boolean = environment.aiSummarizationActive;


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

  getBackgroundColor(color: string): string {
    // Creates a very light version of the color for the background
    return this.hexToRgba(color, 0.1);
  }

  getLighterColor(color: string): string {
    // Creates a slightly stronger version for the border
    return this.hexToRgba(color, 0.4);
  }

  hexToRgba(hex: string, alpha: number): string {
    // Convert hex to rgb
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);

    // Return as rgba
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

}
