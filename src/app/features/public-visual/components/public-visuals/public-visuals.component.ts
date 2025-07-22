import { CommonModule } from '@angular/common';
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { SearchInputComponent } from '../../../../_shared/_forms/search-input/search-input.component';
import { DgaCardAiServiceComponent } from '../../../../_shared/dga-components/dga-card-ai-service/dga-card-ai-service.component';
import { DgaCardServiceComponent } from '../../../../_shared/dga-components/dga-card-service/dga-card-service.component';
import { DgaLoaderComponent } from '../../../../_shared/dga-components/dga-loader/dga-loader.component';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { DgaToggleButtonGroupComponent } from '../../../../_shared/dga-components/dga-toggle-button-group/dga-toggle-button-group.component';
import { SkeletonCardComponent } from '../../../../_shared/dga-components/skeleton-card/skeleton-card.component';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';
import { HttpClient } from '@angular/common/http';
import { Meta, Title } from '@angular/platform-browser';
import { UrlService } from '../../../../core/services/url.service';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';
import { PublicVisualsCardComponent } from '../public-visuals-card/public-visuals-card.component';
import { Organizational, PublicVisualsService } from '../../services/public-visuals.service';
import { DropdownInputComponent } from '../../../../_shared/_forms/dropdown-input/dropdown-input.component';

@Component({
  selector: 'app-public-visuals',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    DgaPageContainerComponent,
    DgaToggleButtonGroupComponent,
    SearchInputComponent,
    FormsModule,
    ReactiveFormsModule,
    SkeletonCardComponent,
    DgaCardServiceComponent,
    DgaCardAiServiceComponent,
    DgaLoaderComponent,
    PublicVisualsCardComponent,
    DropdownInputComponent
  ], templateUrl: './public-visuals.component.html',
  styleUrl: './public-visuals.component.scss'
})
export class PublicVisualsComponent {

  isBodyOverlapped: boolean = true;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: {
        en: 'Community Participation',
        ar: 'المشاركة المجتمعية'
      }, link: { path: '/community-participation' }
    },
  ];
  language: string = $localize`:@@en:en`;
  pageName: ILocalizedItem = {
    en: 'Public Visuals',
    ar: 'مرئيات العموم',
  };

  keywords: ILocalizedItem = {
    en: 'Public Participation, Community Engagement, Water Authority, Governance, Feedback Platform, Public Views, Saudi Water Authority',
    ar: 'مشاركة مجتمعية، حوكمة، الهيئة السعودية للمياه، مرئيات العموم، منصة تفاعلية، آراء الجمهور'
  };

  description: ILocalizedItem = {
    en: 'In line with the Saudi Water Authority’s commitment to governance and community engagement, this platform provides secure and interactive channels to exchange meaningful ideas and public input.',
    ar: 'حرصاً من الهيئة السعودية للمياه على تعزيز مبادئ الحوكمة والمشاركة المجتمعية، فإنها توفر قنوات تواصل إلكترونية آمنة وتفاعلية تتيح تبادل الأفكار الهادفة'
  };

  selctedType = 'All';

  showLogo = true;
  en = $localize`:@@en:en`;


  menuTab = [
    {
      value: 'All',
      label: this.en === 'en' ? 'All' : 'الكل',
    },
    {
      value: 'Organizational Documents',
      label: this.en === 'en' ? 'Organizational Documents' : 'الوثائق التنظيمية',
    },
    {
      value: 'Consultations',
      label: this.en === 'en' ? 'Consultations' : 'الاستشارات',
    },
  ];

  form = this.fb.group({
    search: [''],
  });

  filter = this.fb.group({
    type: [''],
  });

  // Sort options
  type = [
    {
      value: 'Active',
      label: this.en === 'en' ? 'Active' : 'سارية',
    },
    {
      value: 'Completed',
      label: this.en === 'en' ? 'Completed' : 'منتهية',
    },
    {
      value: 'Upcoming',
      label: this.en === 'en' ? 'Upcoming' : 'قادمة',
    },
  ];

  allData: Organizational[] = [];

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router,
    private metaService: MetaTagsService,
    private titleService: Title,
    private urlService: UrlService,
    private fb: FormBuilder,
    private publicVisualsService: PublicVisualsService,
    private http: HttpClient, // Inject HttpClient
  ) {

  }

  ngOnInit(): void {
    this.allData = this.publicVisualsService.organizationalList
    this.showLogo = false
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );
  }

  onSearch(event: Event) {
    const searchValue = (event.target as HTMLInputElement).value;
    this.allData = this.publicVisualsService.organizationalList.filter(item => item.title.en.toLowerCase().includes(searchValue.toLowerCase()) || item.title.ar.toLowerCase().includes(searchValue.toLowerCase()));

  }

  filterDataByTab(type: string) {
    this.selctedType = type;
    console.log(type);
    if (type === 'All') {
      this.allData = this.publicVisualsService.organizationalList;
    } else {
      this.allData = this.publicVisualsService.organizationalList.filter(item => item.category.en === type);
    }

  }
  selectedType: null | string | undefined = null;
  filterByType() {
    const type = this.filter.value.type;

    // Reset to all data if no type selected
    if (!type) {
      this.allData = this.publicVisualsService.organizationalList;
      return;
    }

    // Return if no change in selected type
    if (this.selectedType === type) return;
    this.selectedType = type;

    // Filter data by the selected type
    this.allData = this.publicVisualsService.organizationalList.filter(
      item => item.status?.en === type
    );
    console.log(this.allData);
  }



}
