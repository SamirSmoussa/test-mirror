import { CommonModule } from '@angular/common';
import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { getDocument, GlobalWorkerOptions, PDFDocumentProxy } from 'pdfjs-dist/build/pdf.min.mjs';

// Before your component class
GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).toString();





@Component({
  selector: 'app-flip-pdf',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './flip-pdf.component.html',
  styleUrl: './flip-pdf.component.scss'
})
export class FlipPdfComponent {
  @Input() pdfUrl!: string;
  @ViewChild('leftCanvas') leftCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('rightCanvas') rightCanvas!: ElementRef<HTMLCanvasElement>;

  currentPage = 1;
  totalPages = 0;
  pdfDoc: PDFDocumentProxy | null = null;

  async ngAfterViewInit() {
    await this.loadPdf();
  }

  async loadPdf() {
    try {
      this.pdfDoc = await getDocument(this.pdfUrl).promise;
      this.totalPages = this.pdfDoc.numPages;
      await this.renderPage();
    } catch (error) {
      console.error('Error loading PDF:', error);
    }
  }

  async renderPage() {
    if (!this.pdfDoc) return;

    // Render current page
    const page = await this.pdfDoc.getPage(this.currentPage);
    const viewport = page.getViewport({ scale: 1.5 });
    
    const rightCanvas = this.rightCanvas.nativeElement;
    const rightContext = rightCanvas.getContext('2d');
    
    if (rightContext) {
      rightCanvas.height = viewport.height;
      rightCanvas.width = viewport.width;

      await page.render({
        canvasContext: rightContext,
        viewport: viewport
      }).promise;
    }

    // Render previous page if it exists
    if (this.currentPage > 1) {
      const leftPage = await this.pdfDoc.getPage(this.currentPage - 1);
      const leftCanvas = this.leftCanvas.nativeElement;
      const leftContext = leftCanvas.getContext('2d');
      
      if (leftContext) {
        leftCanvas.height = viewport.height;
        leftCanvas.width = viewport.width;

        await leftPage.render({
          canvasContext: leftContext,
          viewport: viewport
        }).promise;
      }
    }
  }

  async nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      await this.renderPage();
    }
  }

  async previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      await this.renderPage();
    }
  }
}
