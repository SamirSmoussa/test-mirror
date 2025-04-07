import { Component, OnInit } from '@angular/core';
import { MetaTagsService } from '../_shared/_services/meta-tags.service';
import { IPreviousRoutes } from '../_shared/components/page-container/IPreviousRoutes.interface';
import { ILocalizedItem } from '../_shared/_models/ILocalizedItem.interface';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PageContainerComponent } from "../_shared/components/page-container/page-container.component";

@Component({
  selector: 'app-media-center',
  templateUrl: './media-center.component.html',
  styleUrls: ['./media-center.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, PageContainerComponent]
})
export class MediaCenterComponent implements OnInit {
  language = $localize`:@@en:en`;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
  ];

  pageName: ILocalizedItem = {
    en: ' Media Center',
    ar: ' المركز الإعلامي ',
  };
  description: ILocalizedItem = {
    en: 'This page serves as the Media Center for the Saudi Water Authority, providing access to news, press releases, multimedia resources, and updates related to the water sector. It aims to keep stakeholders and the public informed about the latest developments and initiatives.',
    ar: 'تعمل هذه الصفحة كمركز إعلامي لهيئة المياه السعودية، حيث توفر الوصول إلى الأخبار والبيانات الصحفية، والموارد المتعددة الوسائط، والتحديثات المتعلقة بقطاع المياه. وتهدف إلى إبقاء الأطراف المعنية والجمهور على اطلاع بأحدث التطورات والمبادرات.',
  };
  keywords: ILocalizedItem = {
    en: 'media center, news, press releases, multimedia, water sector, updates',
    ar: 'المركز الإعلامي، الأخبار، البيانات الصحفية، الوسائط المتعددة، قطاع المياه، التحديثات',
  };
  private imageNames: string[] = ['photo-1', 'photo-2', 'photo-3', 'photo-4'];

  private borderColorMap: { [key: string]: string } = {
    news: 'border-[#1AD9C7]',
    photos: 'border-[#1971E5]',
    videos: 'border-[#5FC8FF]',
  };

  // Define the text color mappings for different card types
  private textColorMap: { [key: string]: string } = {
    news: 'text-[#1AD9C7]',
    photos: 'text-[#1971E5]',
    videos: 'text-[#5FC8FF]',
  };

  currentTab: number = 1; // 1 = All, 2 = News, 3 = Photos, 4 = Videos
  tabNames: string[] = ['All', 'News', 'Photos', 'Videos'];
  currentPage: number = 1;
  itemsPerPage: number = 9;
  totalPages!: number;
  paginatedCards: any[] = [];
  pages: number[] = [];
  showDotsBefore: boolean = false;
  showDotsAfter: boolean = false;

  cardData = [
    {
      id: 'news',
      title: this.language === 'ar' ? 'الأخبار' : 'News',
    },
    {
      id: 'photos',
      title: this.language === 'ar' ? 'الصور' : 'Photos',
    },
    {
      id: 'videos',
      title: this.language === 'ar' ? 'الفيديوهات' : 'Videos',
    },
    {
      id: 'news',
      title: this.language === 'ar' ? 'الأخبار' : 'News',
    },
    {
      id: 'photos',
      title: this.language === 'ar' ? 'الصور' : 'Photos',
    },
    {
      id: 'videos',
      title: this.language === 'ar' ? 'الفيديوهات' : 'Videos',
    },
    {
      id: 'videos',
      title: this.language === 'ar' ? 'الفيديوهات' : 'Videos',
    },
    {
      id: 'photos',
      title: this.language === 'ar' ? 'الصور' : 'Photos',
    },
    {
      id: 'news',
      title: this.language === 'ar' ? 'الأخبار' : 'News',
    },
    {
      id: 'news',
      title: this.language === 'ar' ? 'الأخبار' : 'News',
    },
    {
      id: 'photos',
      title: this.language === 'ar' ? 'الصور' : 'Photos',
    },
    {
      id: 'videos',
      title: this.language === 'ar' ? 'الفيديوهات' : 'Videos',
    },
    {
      id: 'news',
      title: this.language === 'ar' ? 'الأخبار' : 'News',
    },
    {
      id: 'photos',
      title: this.language === 'ar' ? 'الصور' : 'Photos',
    },
    {
      id: 'videos',
      title: this.language === 'ar' ? 'الفيديوهات' : 'Videos',
    },
    {
      id: 'videos',
      title: this.language === 'ar' ? 'الفيديوهات' : 'Videos',
    },
    {
      id: 'videos',
      title: this.language === 'ar' ? 'الفيديوهات' : 'Videos',
    },
    {
      id: 'news',
      title: this.language === 'ar' ? 'الأخبار' : 'News',
    },
    {
      id: 'news',
      title: this.language === 'ar' ? 'الأخبار' : 'News',
    },
    {
      id: 'photos',
      title: this.language === 'ar' ? 'الصور' : 'Photos',
    },
    {
      id: 'videos',
      title: this.language === 'ar' ? 'الفيديوهات' : 'Videos',
    },
    {
      id: 'news',
      title: this.language === 'ar' ? 'الأخبار' : 'News',
    },
    {
      id: 'photos',
      title: this.language === 'ar' ? 'الصور' : 'Photos',
    },
    {
      id: 'videos',
      title: this.language === 'ar' ? 'الفيديوهات' : 'Videos',
    },
    {
      id: 'videos',
      title: this.language === 'ar' ? 'الفيديوهات' : 'Videos',
    },
    {
      id: 'photos',
      title: this.language === 'ar' ? 'الصور' : 'Photos',
    },
  ];

  constructor(
    private metaService: MetaTagsService,
  ) {}

  ngOnInit(): void {
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );
    this.updatePagination();
    this.updateDisplayedCards();
  }


  getCurrentTabName(): string {
    return this.tabNames[this.currentTab - 1] || 'Unknown';
  }

  getPhotoImage(index: number): string {
    const imageName = this.imageNames[index % this.imageNames.length];
    return `../../assets/images/media-center/${imageName}.png`;
  }

  getCardImage(cardId: string, index: number): string {
    // Image names or paths based on card type

    return `assets/images/media-center/${
      {
        news: 'news-1.jpg', // You can set specific image paths if needed
        photos: `photo-${(index % 4) + 1}.png`, // Cycle through 4 photos
        videos: 'video-1.png', // Set a default or specific image
      }[cardId] || 'default.jpg'
    }`;
  }

  // Method to get the border color class based on card type
  getBorderColorClass(cardId: string): string {
    return this.borderColorMap[cardId] || 'border-[#000]'; // Default border color
  }

  // Method to get the text color class based on card type
  getTitleTextColorClass(cardId: string): string {
    return this.textColorMap[cardId] || 'text-[#000]'; // Default text color
  }

  getFilteredData(): any[] {
    switch (this.currentTab) {
      case 1:
        return this.cardData; // All
      case 2:
        return this.cardData.filter((card) => card.id === 'news'); // News
      case 3:
        return this.cardData.filter((card) => card.id === 'photos'); // Photos
      case 4:
        return this.cardData.filter((card) => card.id === 'videos'); // Videos
      default:
        return [];
    }
  }

  updatePagination(): void {
    const filteredData = this.getFilteredData();
    this.totalPages = Math.ceil(filteredData.length / this.itemsPerPage);

    this.pages = [];
    const half = Math.floor(5 / 2);
    let startPage = Math.max(2, this.currentPage - half);
    let endPage = Math.min(this.totalPages - 1, this.currentPage + half);

    if (this.currentPage <= half + 1) {
      endPage = Math.min(this.totalPages - 1, 5);
    }

    if (this.currentPage > this.totalPages - half) {
      startPage = Math.max(2, this.totalPages - 5 + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      this.pages.push(i);
    }

    this.showDotsBefore = startPage > 2;
    this.showDotsAfter = endPage < this.totalPages - 1;
  }

  updateDisplayedCards(): void {
    const filteredData = this.getFilteredData();
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    this.paginatedCards = filteredData.slice(start, end);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePagination();
      this.updateDisplayedCards();
    }
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePagination();
      this.updateDisplayedCards();
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePagination();
      this.updateDisplayedCards();
    }
  }

  get startItem(): number {
    return (this.currentPage - 1) * this.itemsPerPage + 1;
  }

  get endItem(): number {
    return Math.min(
      this.startItem + this.itemsPerPage - 1,
      this.getFilteredData().length
    );
  }

  resetPagination(): void {
    this.currentPage = 1;
    this.updateDisplayedCards();
    this.updatePagination();
  }

  switchTab(tabId: number): void {
    this.currentTab = tabId;
    this.resetPagination(); // Reset pagination when switching tabs
  }
}
