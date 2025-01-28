import {
  Component,
  EventEmitter,
  Input,
  Output,
  Renderer2,
  ElementRef,
  OnDestroy,
} from '@angular/core';
import { TruncatePipe } from '../../directives/truncate.pipe';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-file-display',
  standalone: true,
  imports: [TruncatePipe, CommonModule],
  templateUrl: './file-display.component.html',
  styleUrls: ['./file-display.component.scss'],
})
export class FileDisplayComponent implements OnDestroy {
  @Input() fileName!: string;
  @Input() fileSize!: number;
  @Input() companyId!: number;
  @Input() label!: string;
  @Input() isEditMode: boolean = false;
  @Input() isShowcase: boolean = false;
  @Input() showcaseUrl: string = ''; // New input for showcase URL
  @Input() canPreview: boolean = true; // New input for showcase URL
  @Input() canDownload: boolean = true; // New input for showcase URL
  @Input() displayMode: 'full' | 'compact' = 'full';

  @Output() delete = new EventEmitter<void>();
  @Output() fileAction = new EventEmitter<{ action: 'view' | 'download'; fileName: string }>();

  popupUrl: SafeResourceUrl | null = null;
  private popupElement: HTMLElement | null = null;

  en = $localize`:@@en:en`;
  constructor(
    private sanitizer: DomSanitizer,
    private renderer: Renderer2,
    private elRef: ElementRef
  ) { }

  ngOnDestroy() {
    this.closePopup();
  }

  onDelete() {
    this.delete.emit();
  }

  onView() {
    this.fileAction.emit({ action: 'view', fileName: this.fileName });
    if (this.isShowcase) {
      this.openInPopup(this.showcaseUrl);
    }
  }

  onDownload() {
    this.fileAction.emit({ action: 'download', fileName: this.fileName });
  }

  openInPopup(url: string) {
    this.popupUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);

    // Create the overlay div
    const overlayDiv = this.renderer.createElement('div');
    this.renderer.addClass(overlayDiv, 'fixed');
    this.renderer.addClass(overlayDiv, 'inset-0');
    this.renderer.addClass(overlayDiv, 'bg-black');
    this.renderer.addClass(overlayDiv, 'bg-opacity-50');
    this.renderer.addClass(overlayDiv, 'z-[9999]');
    this.renderer.addClass(overlayDiv, 'overflow-y-auto');

    // Add click listener to close popup when clicking outside
    const overlayClickListener = this.renderer.listen(overlayDiv, 'click', () => this.closePopup());

    // Create the popup content div
    const popupContentDiv = this.renderer.createElement('div');
    this.renderer.addClass(popupContentDiv, 'min-h-screen');
    this.renderer.addClass(popupContentDiv, 'flex');
    this.renderer.addClass(popupContentDiv, 'items-center');
    this.renderer.addClass(popupContentDiv, 'justify-center');

    // Create the inner div
    const innerDiv = this.renderer.createElement('div');
    this.renderer.addClass(innerDiv, 'm-4');
    this.renderer.addClass(innerDiv, 'bg-white');
    this.renderer.addClass(innerDiv, 'rounded-lg');
    this.renderer.addClass(innerDiv, 'shadow-lg');
    this.renderer.addClass(innerDiv, 'overflow-hidden');
    this.renderer.addClass(innerDiv, 'flex');
    this.renderer.addClass(innerDiv, 'flex-col');
    this.renderer.addClass(innerDiv, 'w-[90vw]');
    this.renderer.addClass(innerDiv, 'max-w-6xl');
    this.renderer.addClass(innerDiv, 'relative');
    this.renderer.addClass(innerDiv, 'max-h-[90vh]');

    // Prevent click inside popup from closing
    const innerDivClickListener = this.renderer.listen(innerDiv, 'click', (event: Event) =>
      event.stopPropagation()
    );

    // Header
    const headerDiv = this.renderer.createElement('div');
    this.renderer.addClass(headerDiv, 'flex');
    this.renderer.addClass(headerDiv, 'justify-between');
    this.renderer.addClass(headerDiv, 'items-center');
    this.renderer.addClass(headerDiv, 'p-4');
    this.renderer.addClass(headerDiv, 'bg-gray-100');

    const h3 = this.renderer.createElement('h3');
    this.renderer.addClass(h3, 'text-lg');
    this.renderer.addClass(h3, 'font-medium');
    this.renderer.addClass(h3, 'text-gray-900');
    const h3Text = this.renderer.createText(this.fileName);
    this.renderer.appendChild(h3, h3Text);
    this.renderer.appendChild(headerDiv, h3);

    const closeButton = this.renderer.createElement('button');
    this.renderer.addClass(closeButton, 'text-gray-500');
    this.renderer.addClass(closeButton, 'hover:text-gray-700');
    const closeButtonClickListener = this.renderer.listen(closeButton, 'click', () =>
      this.closePopup()
    );

    const closeIcon = this.renderer.createElement('svg', 'svg');
    this.renderer.setAttribute(closeIcon, 'class', 'w-6 h-6');
    this.renderer.setAttribute(closeIcon, 'fill', 'none');
    this.renderer.setAttribute(closeIcon, 'stroke', 'currentColor');
    this.renderer.setAttribute(closeIcon, 'viewBox', '0 0 24 24');

    const path = this.renderer.createElement('path', 'svg');
    this.renderer.setAttribute(path, 'stroke-linecap', 'round');
    this.renderer.setAttribute(path, 'stroke-linejoin', 'round');
    this.renderer.setAttribute(path, 'stroke-width', '2');
    this.renderer.setAttribute(path, 'd', 'M6 18L18 6M6 6l12 12');
    this.renderer.appendChild(closeIcon, path);
    this.renderer.appendChild(closeButton, closeIcon);
    this.renderer.appendChild(headerDiv, closeButton);

    // Append header to innerDiv
    this.renderer.appendChild(innerDiv, headerDiv);

    // Content area
    const contentDiv = this.renderer.createElement('div');
    this.renderer.addClass(contentDiv, 'flex-1');
    this.renderer.addClass(contentDiv, 'overflow-auto');

    if (this.isPdfFile()) {
      const iframeDiv = this.renderer.createElement('div');
      this.renderer.addClass(iframeDiv, 'h-[calc(90vh-8rem)]');

      const iframe = this.renderer.createElement('iframe');
      this.renderer.setAttribute(iframe, 'src', url);
      this.renderer.addClass(iframe, 'w-full');
      this.renderer.addClass(iframe, 'h-full');

      this.renderer.appendChild(iframeDiv, iframe);
      this.renderer.appendChild(contentDiv, iframeDiv);
    } else {
      const imageDiv = this.renderer.createElement('div');
      this.renderer.addClass(imageDiv, 'flex');
      this.renderer.addClass(imageDiv, 'items-center');
      this.renderer.addClass(imageDiv, 'justify-center');
      this.renderer.addClass(imageDiv, 'p-4');

      const img = this.renderer.createElement('img');
      this.renderer.setAttribute(img, 'src', url);
      this.renderer.addClass(img, 'max-w-full');
      this.renderer.addClass(img, 'max-h-[70vh]');
      this.renderer.addClass(img, 'object-contain');

      this.renderer.appendChild(imageDiv, img);
      this.renderer.appendChild(contentDiv, imageDiv);
    }

    this.renderer.appendChild(innerDiv, contentDiv);

    // Footer
    const footerDiv = this.renderer.createElement('div');
    this.renderer.addClass(footerDiv, 'p-4');
    this.renderer.addClass(footerDiv, 'bg-gray-100');
    this.renderer.addClass(footerDiv, 'flex');
    this.renderer.addClass(footerDiv, 'justify-end');
    this.renderer.addClass(footerDiv, 'gap-4');

    // Download button
    const downloadButton = this.renderer.createElement('button');
    this.renderer.setAttribute(downloadButton, 'type', 'button');
    this.renderer.addClass(downloadButton, 'px-4');
    this.renderer.addClass(downloadButton, 'py-2');
    this.renderer.addClass(downloadButton, 'bg-[var(--dga-primary-btn-color)]');
    this.renderer.addClass(downloadButton, 'text-white');
    this.renderer.addClass(downloadButton, 'rounded');
    this.renderer.addClass(downloadButton, 'hover:bg-[var(--dga-primary-btn-color-hover)]');
    this.renderer.addClass(downloadButton, 'transition-colors');
    const downloadText = this.renderer.createText(this.en === 'en' ? 'Download' : 'تحميل');
    this.renderer.appendChild(downloadButton, downloadText);
    const downloadButtonClickListener = this.renderer.listen(downloadButton, 'click', () =>
      this.onDownload()
    );
    this.renderer.appendChild(footerDiv, downloadButton);

    // Close button
    const closeFooterButton = this.renderer.createElement('button');
    this.renderer.setAttribute(closeFooterButton, 'type', 'button');
    this.renderer.addClass(closeFooterButton, 'px-4');
    this.renderer.addClass(closeFooterButton, 'py-2');
    this.renderer.addClass(closeFooterButton, 'bg-gray-500');
    this.renderer.addClass(closeFooterButton, 'text-white');
    this.renderer.addClass(closeFooterButton, 'rounded');
    this.renderer.addClass(closeFooterButton, 'hover:bg-gray-600');
    this.renderer.addClass(closeFooterButton, 'transition-colors');
    const closeText = this.renderer.createText(this.en === 'en' ? 'Close' : 'اغلاق');
    this.renderer.appendChild(closeFooterButton, closeText);
    const closeFooterButtonClickListener = this.renderer.listen(closeFooterButton, 'click', () =>
      this.closePopup()
    );
    this.renderer.appendChild(footerDiv, closeFooterButton);

    this.renderer.appendChild(innerDiv, footerDiv);

    // Assemble popup
    this.renderer.appendChild(popupContentDiv, innerDiv);
    this.renderer.appendChild(overlayDiv, popupContentDiv);

    // Append to body
    this.renderer.appendChild(document.body, overlayDiv);

    // Store reference to popup element
    this.popupElement = overlayDiv;
  }

  closePopup() {
    if (this.popupElement) {
      this.renderer.removeChild(document.body, this.popupElement);
      this.popupElement = null;
      this.popupUrl = null;
    }
  }

  isPdfOrImage(): boolean {
    const ext = this.fileName?.split('.').pop()?.toLowerCase();
    return ['pdf', 'jpg', 'jpeg', 'png', 'gif'].includes(ext || '');
  }

  isPdfFile(): boolean {
    return this.fileName.toLowerCase().endsWith('.pdf');
  }
}
