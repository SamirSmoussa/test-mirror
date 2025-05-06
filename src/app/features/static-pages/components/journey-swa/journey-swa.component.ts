import { Component, HostListener, ElementRef, QueryList, ViewChildren, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { environment } from '../../../../../environments/environment';
@Component({
  selector: 'app-journey-swa',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './journey-swa.component.html',
  styleUrls: ['./journey-swa.component.scss']
})
export class JourneySwaComponent {
  @ViewChild('scrollContainer') scrollContainer!: ElementRef;
  @ViewChild('audioPlayer') audioPlayer!: ElementRef<HTMLAudioElement>;
  isPlaying: boolean = true;
  en = $localize`:@@en:en`;
  language: string = $localize`:@@en:en`;

  cdn = environment.cdnUrl


  safeIframeUrl: SafeResourceUrl | null = null;
  FLIPHTML_URL = "";
  FALLBACK_URL = "";

  constructor(private sanitizer: DomSanitizer) {

  }

  ngOnInit() {
    if (this.en === 'ar') {
      this.FLIPHTML_URL = 'https://swa-book.atit.sa/wrdyl/waqu/';
      // this.FALLBACK_URL = '/assets/Journey_of_Desalination_ar.pdf';//Fallback URL
      this.FALLBACK_URL = this.cdn + 'Reports/Journey_of_Desalination_ar.pdf';//Fallback URL

    }
    else {
      this.FLIPHTML_URL = 'https://swa-book.atit.sa/wrdyl/xyrf/';
      // this.FALLBACK_URL = '/assets/Journey_of_Desalination_en.pdf';//Fallback URL
      this.FALLBACK_URL = this.cdn + 'Reports/Journey_of_Desalination_en.pdf';//Fallback URL
    }
    this.checkUrlAccessibility();
  }

  private async checkUrlAccessibility() {
    try {
      const response = await fetch(this.FLIPHTML_URL, {
        method: 'HEAD',
        mode: 'no-cors'
      });

      //Sanitize the URL
      this.safeIframeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.FLIPHTML_URL);
    } catch (error) {
      console.warn('External URL fetch failed, using local PDF', error);
      this.safeIframeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.FALLBACK_URL);
    }

  }


  toggleAudio() {
    if (this.isPlaying) {
      this.audioPlayer.nativeElement.pause();
    } else {
      this.audioPlayer.nativeElement.play();
    }
    this.isPlaying = !this.isPlaying;
  }

  currentSection = 0;


  @HostListener('window:scroll', ['$event'])
  onScroll() {
    const sections = this.scrollContainer.nativeElement.children;
    for (let i = 0; i < sections.length; i++) {
      const section = sections[i];
      const rect = section.getBoundingClientRect();
      if (rect.top >= 0 && rect.top <= window.innerHeight / 2) {
        this.currentSection = i;
        break;
      }
    }
  }

  scrollToSection(index: number) {
    const sections = this.scrollContainer.nativeElement.children;
    if (sections[index]) {
      sections[index].scrollIntoView({ behavior: 'smooth' });
    }
  }
  ngAfterViewInit() {
    // Try playing the audio on view initialization
    this.audioPlayer.nativeElement.play().catch(error => {
      console.log('Auto-play prevented:', error);
      // Optionally, show a UI element to prompt the user to start audio
    });



  }


}
