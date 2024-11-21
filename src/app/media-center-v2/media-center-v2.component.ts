import { Component, OnDestroy, OnInit } from '@angular/core';
import { MetaTagsService } from '../_shared/_services/meta-tags.service';
import { IPreviousRoutes } from '../_shared/components/page-container/IPreviousRoutes.interface';
import { ILocalizedItem } from '../_shared/_models/ILocalizedItem.interface';
import {
  IMediaFilterObject,
  MediaCenterService,
  IMediaItem,
  MediaType,
  SortOrder,
  SortBy,
  IPaginate,
} from '../_shared/_services/media-center.service';
import { Subject, takeUntil } from 'rxjs';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PageContainerComponent } from "../_shared/components/page-container/page-container.component";
import { MediaTypeToColorPipe } from './media-type-to-color.pipe';
import { MediaTypeToStringPipe } from './media-type-to-string.pipe';

export interface ITab {
  title: ILocalizedItem;
  mediaType?: MediaType;
}
@Component({
  selector: 'app-media-center-v2',
  templateUrl: './media-center-v2.component.html',
  styleUrls: ['./media-center-v2.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, PageContainerComponent, MediaTypeToColorPipe, MediaTypeToStringPipe]
})
export class MediaCenterV2Component implements OnInit, OnDestroy {
  private endSub$ = new Subject();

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

  tabs: ITab[] = [
    { title: { en: 'All', ar: 'الكل' } },
    { title: { en: 'News', ar: 'الأخبار' }, mediaType: MediaType.NEWS },
    { title: { en: 'Photos', ar: 'الصور' }, mediaType: MediaType.IMAGE },
    { title: { en: 'Videos', ar: 'الفيديوهات' }, mediaType: MediaType.VIDEO },
  ];

  // Media data
  mediaItems: IMediaItem[] = [];
  totalCount: number = 0;

  mediaType = MediaType;
  sortOrder = SortOrder;
  
  // filter object
  filterObject: IMediaFilterObject = {
    page: 1,
    pageSize: 9,
    sortBy: SortBy.DATE,
    sortOrder: SortOrder.DESC,
  };

  selectedTab!: ITab;

  startItem: number = 0;
  endItem: number = 0;
  lastPage: number = 0;
  pages: number[] = [1];
  constructor(
    private metaService: MetaTagsService,
    private mediaService: MediaCenterService
  ) {}

  ngOnInit(): void {
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );
    this.loadMedia();
  }

  loadMedia(): void {
    this.mediaService
      .getMedia(this.filterObject)
      .pipe(takeUntil(this.endSub$))
      .subscribe((media: IPaginate<IMediaItem[]>) => {
        this.mediaItems = media.list;
        this.totalCount = media.totalCount;

        this.startItem =
          (this.filterObject.page - 1) * this.filterObject.pageSize + 1;

        this.endItem =
          this.filterObject.page * this.filterObject.pageSize > this.totalCount
            ? this.totalCount
            : this.filterObject.page * this.filterObject.pageSize;

        this.lastPage = Math.ceil(this.totalCount / this.filterObject.pageSize);
        const length = this.lastPage;
        this.pages = Array.from({ length }, (_, index) => index + 1);
        console.log(this.pages);
      });
  }
  // filter function
  filterMediaByType(tab: ITab) {
    this.selectedTab = tab;

    tab.mediaType
      ? (this.filterObject.mediaType = tab.mediaType)
      : delete this.filterObject.mediaType;

    this.filterObject.page = 1;
    this.loadMedia();
  }
  // sort
  orderSortMedia() {
    this.filterObject.sortOrder =
      this.filterObject.sortOrder == SortOrder.ASC
        ? SortOrder.DESC
        : SortOrder.ASC;
    this.loadMedia();
  }
  getNext() {
    this.filterObject.page++;
    this.loadMedia();
  }
  getPrevious() {
    this.filterObject.page--;
    this.loadMedia();
  }
  goToPage(pageNumber: number) {
    this.filterObject.page = pageNumber;
    this.loadMedia();
  }
  ngOnDestroy(): void {
    this.endSub$.next(null);
    this.endSub$.complete();
  }
}
