import { Observable, of } from 'rxjs';
import { NewsService, NewsItem } from '../../features/news/services/news.service';
import { Injectable } from '@angular/core';
import { ILocalizedItem } from '../_models/ILocalizedItem.interface';

export interface IMediaItem {
  id?: number;
  title: ILocalizedItem;
  imageUrl: string;
  videoUrl?: string;
  mediaType: MediaType;
  date: ILocalizedItem;
  visitCount: number;
}

export enum MediaType {
  IMAGE = 1,
  VIDEO = 2,
  NEWS = 3,
}
export enum SortOrder {
  ASC = 1,
  DESC = 2,
}
export enum SortBy {
  DATE = 1,
  VISIT_COUNT = 2,
}
export interface IPaginate<T> {
  totalCount: number;
  list: T;
}
export interface IMediaFilterObject {
  mediaType?: MediaType;
  page: number;
  pageSize: number;
  sortBy?: SortBy;
  sortOrder?: SortOrder;
}
@Injectable({
  providedIn: 'root',
})
export class MediaCenterService {
  private _images: IMediaItem[] = [
    {
      imageUrl: 'assets/media-center/1.webp',
      mediaType: MediaType.IMAGE,
      title: { en: 'Image 1', ar: 'الصورة 1' },
      visitCount: 25,
      date: { en: 'May 7, 2024', ar: 'مايو 7, 2024' },
    },
    {
      imageUrl: 'assets/media-center/2.webp',
      mediaType: MediaType.IMAGE,
      title: { en: 'Image 2', ar: 'الصورة 2' },
      visitCount: 40,
      date: { en: 'May 8, 2024', ar: 'مايو 8, 2024' },
    },
    {
      imageUrl: 'assets/media-center/3.webp',
      mediaType: MediaType.IMAGE,
      title: { en: 'Image 3', ar: 'الصورة 3' },
      visitCount: 15,
      date: { en: 'May 9, 2024', ar: 'مايو 9, 2024' },
    },
    {
      imageUrl: 'assets/media-center/4.webp',
      mediaType: MediaType.IMAGE,
      title: { en: 'Image 4', ar: 'الصورة 4' },
      visitCount: 60,
      date: { en: 'May 10, 2024', ar: 'مايو 10, 2024' },
    },
    {
      imageUrl: 'assets/media-center/5.webp',
      mediaType: MediaType.IMAGE,
      title: { en: 'Image 5', ar: 'الصورة 5' },
      visitCount: 80,
      date: { en: 'May 11, 2024', ar: 'مايو 11, 2024' },
    },
    {
      imageUrl: 'assets/media-center/6.webp',
      mediaType: MediaType.IMAGE,
      title: { en: 'Image 6', ar: 'الصورة 6' },
      visitCount: 55,
      date: { en: 'May 12, 2024', ar: 'مايو 12, 2024' },
    },
    {
      imageUrl: 'assets/media-center/7.webp',
      mediaType: MediaType.IMAGE,
      title: { en: 'Image 7', ar: 'الصورة 7' },
      visitCount: 30,
      date: { en: 'May 13, 2024', ar: 'مايو 13, 2024' },
    },
    {
      imageUrl: 'assets/media-center/8.webp',
      mediaType: MediaType.IMAGE,
      title: { en: 'Image 8', ar: 'الصورة 8' },
      visitCount: 10,
      date: { en: 'May 14, 2024', ar: 'مايو 14, 2024' },
    },
    {
      imageUrl: 'assets/media-center/9.webp',
      mediaType: MediaType.IMAGE,
      title: { en: 'Image 9', ar: 'الصورة 9' },
      visitCount: 70,
      date: { en: 'May 15, 2024', ar: 'مايو 15, 2024' },
    },
    {
      imageUrl: 'assets/media-center/10.webp',
      mediaType: MediaType.IMAGE,
      title: { en: 'Image 10', ar: 'الصورة 10' },
      visitCount: 90,
      date: { en: 'May 16, 2024', ar: 'مايو 16, 2024' },
    },
  ];

  private _videos: IMediaItem[] = [
    {
      mediaType: MediaType.VIDEO,
      imageUrl: 'https://i3.ytimg.com/vi/yOq8XtBid9g/maxresdefault.jpg',
      videoUrl: 'https://www.youtube.com/watch?v=yOq8XtBid9g',
      title: {
        en: 'We celebrate our promising youth .. towards a bright future #InternationalYouthDay',
        ar: 'نحتفي بشبابنا الواعد .. نحو مستقبلٍ مشرق #اليوم_العالمي_للشباب',
      },
      visitCount: 125,
      date: { en: 'May 7, 2024', ar: 'مايو 7, 2024' },
    },
    {
      mediaType: MediaType.VIDEO,
      imageUrl: 'https://i3.ytimg.com/vi/XzO5QCJVmrc/maxresdefault.jpg',
      videoUrl: 'https://www.youtube.com/watch?v=XzO5QCJVmrc',
      title: {
        en: 'Pilgrims performing their Hajj rituals with ease and tranquility',
        ar: 'ضيوف الرحمن أثناء تأديتهم لمناسك الحج بكل #يسر_وطمأنينة',
      },
      visitCount: 80,
      date: { en: 'May 8, 2024', ar: 'مايو 8, 2024' },
    },
    {
      mediaType: MediaType.VIDEO,
      imageUrl: 'https://i3.ytimg.com/vi/agS4-cTU294/maxresdefault.jpg',
      videoUrl: 'https://www.youtube.com/watch?v=agS4-cTU294',
      title: {
        en: 'A glimpse of floating desalination plants contributing to water supply during the Hajj season',
        ar: 'لمحة عن المحطات العائمة لتحلية المياه، والتي تساهم في تعزيز إمدادات المياه خلال ⁧‫#موسم_الحج‬⁩',
      },
      visitCount: 95,
      date: { en: 'May 9, 2024', ar: 'مايو 9, 2024' },
    },
    {
      mediaType: MediaType.VIDEO,
      imageUrl: 'https://i3.ytimg.com/vi/yTlZBFook38/maxresdefault.jpg',
      videoUrl: 'https://www.youtube.com/watch?v=yTlZBFook38',
      title: {
        en: 'We asked the trainees about their experience in the Empowerment Program?',
        ar: 'سألنا المتدربين عن تجربتهم في #برنامج_تمكين؟',
      },
      visitCount: 50,
      date: { en: 'May 10, 2024', ar: 'مايو 10, 2024' },
    },
    {
      mediaType: MediaType.VIDEO,
      imageUrl: 'https://i3.ytimg.com/vi/Oj9PHaNYqqI/maxresdefault.jpg',
      videoUrl: 'https://www.youtube.com/watch?v=Oj9PHaNYqqI',
      title: {
        en: "The final meeting of the Empowerment Program 'Third Edition'",
        ar: 'اللقاء الختامي لـ#برنامج_تمكين "النسخة الثالثة"',
      },
      visitCount: 150,
      date: { en: 'May 11, 2024', ar: 'مايو 11, 2024' },
    },
    {
      mediaType: MediaType.VIDEO,
      imageUrl: 'https://i3.ytimg.com/vi/EqFAa2wrbyo/maxresdefault.jpg',
      videoUrl: 'https://www.youtube.com/watch?v=EqFAa2wrbyo',
      title: {
        en: 'Success of the water system during the Hajj season 1445 AH',
        ar: 'نجاح منظومة المياه خلال موسم حج 1445هـ',
      },
      visitCount: 200,
      date: { en: 'May 12, 2024', ar: 'مايو 12, 2024' },
    },
    {
      mediaType: MediaType.VIDEO,
      imageUrl: 'https://i3.ytimg.com/vi/cOsSsxXapvw/maxresdefault.jpg',
      videoUrl: 'https://www.youtube.com/watch?v=cOsSsxXapvw',
      title: {
        en: 'Saudi Water Authority at the Hajj Media Forum',
        ar: '#الهيئة_السعودية_للمياه في #ملتقى_إعلام_الحج',
      },
      visitCount: 175,
      date: { en: 'May 13, 2024', ar: 'مايو 13, 2024' },
    },
    {
      mediaType: MediaType.VIDEO,
      imageUrl: 'https://i3.ytimg.com/vi/YLhVrlNPgHk/maxresdefault.jpg',
      videoUrl: 'https://www.youtube.com/watch?v=YLhVrlNPgHk',
      title: {
        en: 'Part of the participation of the Saudi Water Authority in the Hajj Media Forum for the Hajj season 1445 AH',
        ar: 'جانب من مشاركة الهيئة السعودية للمياه في #ملتقى_إعلام_الحج لموسم حج 1445هـ',
      },
      visitCount: 90,
      date: { en: 'May 14, 2024', ar: 'مايو 14, 2024' },
    },
    {
      mediaType: MediaType.VIDEO,
      imageUrl: 'https://i3.ytimg.com/vi/dGAShTkInHc/maxresdefault.jpg',
      videoUrl: 'https://www.youtube.com/watch?v=dGAShTkInHc',
      title: {
        en: 'Water source in Makkah and the holy sites during Hajj season 1445 AH',
        ar: 'مصدر المياه في مكة المكرمة والمشاعر المقدسة، موسم حج 1445هـ',
      },
      visitCount: 30,
      date: { en: 'May 15, 2024', ar: 'مايو 15, 2024' },
    },
    {
      mediaType: MediaType.VIDEO,
      imageUrl: 'https://i3.ytimg.com/vi/_WAg8n1S9B4/maxresdefault.jpg',
      videoUrl: 'https://www.youtube.com/watch?v=_WAg8n1S9B4',
      title: {
        en: 'In all languages of the world and with different names, water is the secret of life',
        ar: 'بكل لغات العالم وباختلاف المسميات الماء سر الحياة',
      },
      visitCount: 60,
      date: { en: 'May 16, 2024', ar: 'مايو 16, 2024' },
    },
  ];
  private _news: IMediaItem[] = [];

  constructor(private newsService: NewsService) {
    this.newsService.getAllNews().subscribe((news) => {
      news.forEach((item: NewsItem, i: number) => {
        this._news.push({
          title: { ar: item.titleAr, en: item.title },
          imageUrl: item.imageUrl,
          visitCount: this.getRandomNumber(1, 200),
          date: { en: item.dateEn, ar: item.date },
          mediaType: MediaType.NEWS,
        });
      });
    });
  }

  getRandomNumber(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  getMedia(
    filterObject: IMediaFilterObject = {
      page: 1,
      pageSize: 9,
    }
  ): Observable<IPaginate<IMediaItem[]>> {
    let filteredMedia = this.shuffleArray([
      ...this._images,
      ...this._news,
      ...this._videos,
    ]);

    // Filter by mediaType if provided
    if (filterObject.mediaType) {
      filteredMedia = filteredMedia.filter(
        (item) => item.mediaType === filterObject.mediaType
      );
    }

    // Sort by visitCount or date if provided
    if (filterObject.sortBy) {
      filteredMedia.sort((a, b) => {
        let comparison = 0;

        if (filterObject.sortBy === SortBy.VISIT_COUNT) {
          comparison = a.visitCount - b.visitCount;
        } else if (filterObject.sortBy === SortBy.DATE) {
          comparison =
            new Date(a.date.en).getTime() - new Date(b.date.en).getTime();
        }

        return filterObject.sortOrder === SortOrder.DESC
          ? -comparison
          : comparison;
      });
    }

    // Implement pagination
    const page = filterObject.page || 1;
    const pageSize = filterObject.pageSize || 9;
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    let totalCount = filteredMedia.length;
    const paginatedMedia = filteredMedia.slice(startIndex, endIndex);

    const result: IPaginate<IMediaItem[]> = {
      totalCount: totalCount,
      list: paginatedMedia,
    };
    return of(result);
  }

  shuffleArray(array: any[]): any[] {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1)); // Get a random index
      [array[i], array[j]] = [array[j], array[i]]; // Swap elements
    }
    return array;
  }
}
