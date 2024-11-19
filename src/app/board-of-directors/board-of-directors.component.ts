import { CommonModule, isPlatformBrowser, isPlatformServer } from '@angular/common';
import { Component, ElementRef, Inject, PLATFORM_ID } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { UrlService } from '../../../src/services/url.service';
import { ContentComponent } from "../components-list/content/content.component";

interface BoardMember {
  name: string;
  nameAr: string;
  title: string;
  titleAr: string;
  role: string;
  roleAr: string;
  image: string;
}

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule, ContentComponent],
  selector: 'app-board-of-directors',
  templateUrl: './board-of-directors.component.html',
  styleUrls: ['./board-of-directors.component.scss'],
})
export class BoardOfDirectorsComponent {
  currentLang: string = 'ar';
  isBrowser: boolean;
  isServer: boolean;
  en = $localize`:@@en:en`;

  fullUrlWithoutPath = '';
  lang: any;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private urlService: UrlService,
    private router: Router,
    private elRef: ElementRef
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.isServer = isPlatformServer(this.platformId);

    this.fullUrlWithoutPath = this.urlService.urlWithoutPath;

    this.currentLang =
      this.elRef.nativeElement.ownerDocument.documentElement.getAttribute(
        'lang'
      ) || 'ar';
  }

  chairman = {
    name: 'His Excellency Eng. Abdulrahman bin Abdulmohsen Al-Fadli',
    nameAr: 'معالي م. عبدالرحمن بن عبدالمحسن الفضلي',
    title: 'Minister of Environment, Water, and Agriculture',
    titleAr: 'وزير البيئة والمياه والزراعة',
    role: 'Chairman of SWA Board of Directors',
    roleAr: 'رئيس مجلس الإدارة',
    description:
      'Minister of Environment, Water, and Agriculture in Saudi Arabia. Al-Fadli focuses on supporting sustainable development in agriculture and water through initiatives aimed at improving resource efficiency. Under his leadership, the ministry has seen several strategic initiatives to enhance food and water security in the Kingdom, in line with Saudi Vision 2030.',
    descriptionAr:
      'وزير البيئة والمياه والزراعة في المملكة العربية السعودية. يركز الفضلي على دعم التنمية المستدامة في مجالات الزراعة والمياه من خلال مبادرات تهدف إلى تحسين كفاءة استخدام الموارد. تحت قيادته، شهدت الوزارة عدة مبادرات استراتيجية لتعزيز الأمن الغذائي والمائي في المملكة، بما يتماشى مع رؤية السعودية 2030.',
    image: '/assets/images/board-directors/Minister of Environment.png',
  };

  boardMembers: BoardMember[] = [
    {
      name: 'His Excellency Eng. Abdullah bin Ibrahim Al-Abdulkareem',
      nameAr: 'معالي م. عبدالله بن إبراهيم العبدالكريم',
      title: 'Chairman of the Authority',
      titleAr: 'رئيس الهيئة',
      role: 'Deputy Chairman Of The Board',
      roleAr: 'نائب رئيس مجلس الإدارة',
      image: '/assets/images/board-directors/معالي عبدالله العبدالكريم.png',
    },
    {
      name: 'Eng. Nasser bin Hadi Al-Qahtani',
      nameAr: 'سعادة م. ناصر بن هادي القحطاني',
      title: 'Assistant Minister of Energy for Electricity Affairs',
      titleAr: 'مساعد وزير الطاقة لشؤون الكهرباء',
      role: 'Board Member',
      roleAr: 'عضو مجلس الإدارة',
      image: '/assets/images/board-directors/ناصر القحطاني.png',
    },
    {
      name: 'Eng. Abdul Rahman bin Muhammad Al-Zughaibi',
      nameAr: 'سعادة أ. عبدالرحمن بن محمد الزغيبي',
      title:
        'Deputy Minister for Economic Affairs and Privatization At Ministry Of Environment, Water & Agriculture',
      titleAr: 'وكيل وزارة البيئة والمياه والزراعة للشؤون الاقتصادية والتخصيص',
      role: 'Board Member',
      roleAr: 'عضو مجلس الإدارة',
      image: '/assets/images/board-directors/عبدالرحمن الزغبي.png',
    },
    {
      name: 'Mr. Haitham bin Abdulrahman Al-Turaifi',
      nameAr: 'سعادة أ. هيثم بن عبدالرحمن الطريف',
      title: 'Assistant Minister of Finance for Financial Affairs',
      titleAr: 'مساعد وزير المالية للشؤون المالية',
      role: 'Board Member',
      roleAr: 'عضو مجلس الإدارة',
      image: '/assets/images/board-directors/هيثم الطريف.png',
    },
    {
      name: 'Dr. Abdulrahman bin Mohammed Al-Barrak',
      nameAr: 'سعادة د. عبدالرحمن بن محمد البراك',
      title: 'Board Member from the Private Sector',
      titleAr: 'عضو مجلس الإدارة من القطاع الأهلي',
      role: 'Board Member',
      roleAr: 'عضو مجلس الإدارة',
      image: '/assets/images/board-directors/عبدالرحمن البراك.png',
    },
    {
      name: 'Eng. Sami bin Abdulaziz Al-Makhdoub',
      nameAr: 'سعادة م. سامي بن عبدالعزيز المخضوب',
      title: 'Board Member from the Private Sector',
      titleAr: 'عضو مجلس الإدارة من القطاع الأهلي',
      role: 'Board Member',
      roleAr: 'عضو مجلس الإدارة',
      image: '/assets/images/board-directors/سامي.png',
    },
    {
      name: 'Eng. Majid bin Abdullah Al-Mubddil',
      nameAr: 'سعادة م. ماجد بن عبدالله المبدل',
      title: 'Ministry of Municipalities and Housing',
      titleAr: 'وزارة البلديات والإسكان',
      role: 'Board Member',
      roleAr: 'عضو مجلس الإدارة',
      image: '/assets/images/board-directors/ماجد المبدل.png',
    },
    {
      name: 'Dr. Sattam bin Fahd Al-Mojil',
      nameAr: 'سعادة د. سطام بن فهد المعجل',
      title: 'Ministry of Economy and Planning',
      titleAr: 'وزارة الاقتصاد والتخطيط',
      role: 'Board Member',
      roleAr: 'عضو مجلس الإدارة',
      image: '/assets/images/board-directors/سطام المعجل.png',
    },
  ];

  scrollToSection(sectionId: string, offset = 100, event: MouseEvent) {
    event.preventDefault();
    this.router.navigateByUrl('/').then(() => {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          const offsetPosition = element.offsetTop - offset;
          if (this.isBrowser) {
            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth',
            });
          }
        }
      }, 0);
    });
  }
}
