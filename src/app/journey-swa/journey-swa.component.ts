import { Component, HostListener, ElementRef, QueryList, ViewChildren, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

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
  isPlaying: boolean = false;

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
