import { Component, Input, Output, EventEmitter, HostListener, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { trigger, transition, style, animate } from '@angular/animations';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-ai-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './ai-dialog.component.html',
  styleUrls: ['./ai-dialog.component.scss']
})
export class AiDialogComponent {
  @Input() isOpen = false;
  @Input() currentReport: any = null;
  @Output() close = new EventEmitter<void>();
  
  get reportContext(): string {
    return this.currentReport ? this.currentReport.description : 'James';
  }
  
  get reportType(): string {
    return this.currentReport ? this.currentReport.title : '';
  }
  
  closeDialog(): void {
    this.close.emit();
  }
  
  closeOnBackdropClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('backdrop')) {
      this.closeDialog();
    }
  }
}