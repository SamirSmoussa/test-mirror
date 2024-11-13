import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { ICard } from './ICard.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cards-slider',
  templateUrl: './cards-slider.component.html',
  styleUrls: ['./cards-slider.component.scss'],
  standalone: true,
  imports: [CommonModule]
})
export class CardsSliderComponent implements OnInit {
  @ViewChild('scrollContainer', { static: false }) scrollContainer!: ElementRef;
  @ViewChild('scrollItem', { static: false }) scrollItem!: ElementRef;
  @Input() language: string = 'en';

  cards: ICard[] = [
    {
      title: {
        en: 'Build capabilities to enhance efficiency in the water ecosystem',
        ar: 'تطوير وتعزيز القدرات لرفع الكفاءة',
      },
      content: {
        en: '',
        ar: '',
      },
      imageUrl: 'assets/images/swa-strategy/card1.webp',
    },
    {
      title: {
        en: 'Enable water sector contribution to economic development and local content',
        ar: 'المساهمة في التنمية الاقتصادية وتمكين المحتوى المحلي في قطاع المياه',
      },
      content: {
        en: '',
        ar: '',
      },
      imageUrl: 'assets/images/about-authority/card-2.PNG',
    },
    {
      title: {
        en: 'Promote innovation, digitalization, and tech enablement within the water ecosystem',
        ar: 'تعزيز الابتكار والرقمنة وتمكين التكنولوجيا داخل منظومة المياه',
      },
      content: {
        en: '',
        ar: '',
      },
      imageUrl: 'assets/images/about-authority/تعزيز الابتكار والرقمنة.jpg',
    },
    {
      title: {
        en: 'Provide integrated water management and enable sustainable supply for all consumers',
        ar: 'توفير إدارة متكاملة للمياه وتمكين الإمدادات المستدامة لجميع المستهلكين',
      },
      content: {
        en: '',
        ar: '',
      },
      imageUrl: 'assets/images/swa-strategy/card4.webp',
    },
    {
      title: {
        en: 'Safeguard beneficiaries interests in the water ecosystem',
        ar: 'حماية مصالح المستفيدين في منظومة المياه',
      },
      content: {
        en: '',
        ar: '',
      },
      imageUrl: 'assets/images/about-authority/حمايةمصالح المستفيدين.png',
    },
    {
      title: {
        en: 'Monitor water ecosystem and ensure compliance with regulations',
        ar: 'مراقبة منظومة المياه وجودة البيانات وضمان الامتثال',
      },
      content: {
        en: '',
        ar: '',
      },
      imageUrl: 'assets/images/about-authority/مراقبة منظومة المياه.jpg',
    },
    {
      title: {
        en: 'Support development of policies and develop and activate regulations and procedures across the water ecosystem',
        ar: 'دعم تطوير السياسات وتطوير وتفعيل اللوائح والإجراءات داخل قطاع المياه',
      },
      content: {
        en: '',
        ar: '',
      },
      imageUrl: 'assets/images/swa-strategy/card2.webp',
    },
  ];

  nextDisabled: boolean = false;
  previousDisabled: boolean = false;

  isMoreNext: boolean = true;
  isMorePrevious: boolean = false;

  clickCount: number = 0;
  ngOnInit(): void { }

  goNext() {
    this.clickCount++;
    this.nextDisabled = true;
    const container = this.scrollContainer.nativeElement;
    const item = this.scrollItem.nativeElement;
    const scrollAmount = item.offsetWidth + 24;

    container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    if (this.clickCount >= this.cards.length - this.getColumn()) {
      this.isMoreNext = false;
    } else {
      this.isMorePrevious = true;
    }
    setTimeout(() => {
      this.nextDisabled = false;
    }, 400);
  }

  goPrevious() {
    this.clickCount--;
    this.previousDisabled = true;
    const container = this.scrollContainer.nativeElement;
    const item = this.scrollItem.nativeElement;
    const scrollAmount = item.offsetWidth + 24;
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    if (this.clickCount <= 0) {
      this.isMorePrevious = false;
    } else {
      this.isMoreNext = true;
    }
    setTimeout(() => {
      this.previousDisabled = false;
    }, 400);
  }
  getColumn() {
    const screenWidth = window.innerWidth;
    if (screenWidth >= 768) {
      return 3;
    } else if (screenWidth >= 640) {
      return 2;
    } else {
      return 1;
    }
  }
}
