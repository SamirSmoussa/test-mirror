import { CommonModule, isPlatformBrowser } from "@angular/common";
import { Component, Inject, PLATFORM_ID } from "@angular/core";
import { ReactiveFormsModule, FormBuilder } from "@angular/forms";
import { Meta, Title } from "@angular/platform-browser";
import { RouterModule } from "@angular/router";
import { UrlService } from "../../../../core/services/url.service";
import { DropdownInputComponent } from "../../../../_shared/_forms/dropdown-input/dropdown-input.component";
import { SearchInputComponent } from "../../../../_shared/_forms/search-input/search-input.component";
import { ILocalizedItem } from "../../../../_shared/_models/ILocalizedItem.interface";
import { IPreviousRoutes } from "../../../../_shared/components/page-container/IPreviousRoutes.interface";
import { DgaButtonComponent } from "../../../../_shared/dga-components/dga-button/dga-button.component";
import { DgaPageContainerComponent } from "../../../../_shared/dga-components/dga-page-container/dga-page-container.component";
import { PatentsService } from "../../services/patents.service";
import * as AOS from 'aos';

@Component({
  selector: 'app-dga-patients',
  templateUrl: './dga-patents.component.html',
  styleUrls: ['./dga-patents.component.scss'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, DgaPageContainerComponent, DropdownInputComponent, SearchInputComponent, DgaButtonComponent]
})
export class DgaPatentsComponent {
  language = $localize`:@@en:en`;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'About SWA', ar: 'عن الهيئة' },
    },
    {
      title: {
        en: 'The Water Technologies Innovation Institute and Research Advancements (WTIIRA)', ar: 'معهد ابتكار تقنيات المياه والأبحاث المتقدمة '
      },
      link: { path: '/wtiira' }

    },

  ];

  headerContent: ILocalizedItem = {
    en: 'The Water Technologies Innovation Institute and Research Advancements has achieved notable milestones in registering patents both locally and internationally, reflecting its commitment to research, innovation, and the development of new technologies that enhance the efficiency of water resource utilization.​It is also worth noting that several other patents are currently under the registration process, further demonstrating the Institute’s ongoing dedication to innovation and research.​​',
    ar: 'حقق معهد ابتكار تقنيات المياه والأبحاث المتقدمة إنجازات بارزة في تسجيل براءات الاختراع على مستويين المحلي والدولي، مما يعكس التزامه بالبحث والابتكار وتطوير تقنيات جديدة تعزز كفاءة استخدام الموارد المائية. بالإضافة إلى وجود مجموعة من براءات الاختراع الأخرى التي تخضع حاليًا لعملية التسجيل، مما يظهر توجه المعهد المستمر نحو البحث والابتكار.​',
  };
  pageName: ILocalizedItem = { en: 'Patents', ar: 'براءات الاختراع' };
  patentsList: any = []
  patentsListBackup: any = []
  currentPage = 1;
  itemsPerPage = 10;
  totalPages: any;
  pages: number[] = [];
  showDotsBefore = false;
  showDotsAfter = false;
  paginatedRules: any;
  totalCount: number = 0;
  selectedTab: string = 'Descending';


  form = this.fb.group({
    search: [''],
  });

  filter = this.fb.group({
    sort: [''],
    state: [''],
    years: [''],
  });
  sort = [
    {
      value: 'Descending',
      label:
        this.language === 'en' ? 'Descending' : 'تنازلي',
    },
    {
      value: 'Ascending',
      label:
        this.language === 'en'
          ? 'Ascending'
          : 'تصاعدي',
    },
  ];
  state = [

    {
      value: 'All',
      label:
        this.language === 'en'
          ? 'All'
          : 'الكل',
    },
  ];
  year = [

    {
      value: 'All',
      label: this.language === 'en' ? 'All' : 'الكل',
    },
  ];

  // filter
  sortOrder = [
    { id: 1, ar: 'تصاعدي', en: 'Ascending' },
    { id: 2, ar: 'تنازلي', en: 'Descending' },
  ];
  stateFilter = [{
    statusAr: 'الكل',
    statusEn: 'All',
  }
  ];
  filterByYears = null
  selectedState: null | string | undefined = null;
  selectedOrder: null | string | undefined = null;
  selectedYear: null | string | undefined = null;


isBrowser:Boolean;
  constructor(
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService,
    private fb: FormBuilder,
    private patentsService: PatentsService,
    @Inject(PLATFORM_ID) private platformId: Object,
  ) { 
    this.isBrowser=isPlatformBrowser(platformId);
  }

  ngOnInit() {
    // if(this.isBrowser){
    this.patentsService.patents$.subscribe(data => {
      this.patentsList = data
      this.patentsList.map((d: any) => {
        this.state.push({
          label: this.language == 'en' ? d.statusEn : d.statusAr,
          value: d.statusEn,
        });

        this.year.push({
          label: d.date,
          value: d.date
        })
      });
      this.state = this.state.filter(this.onlyUnique);
      this.year = this.year.filter(this.onlyUnique);
      this.year.sort((a: any, b: any) => new Date(b.value).getTime() - new Date(a.value).getTime());
      this.patentsListBackup = data
    });
    this.sortPatents();
    this.setupPagination();
  // }
  this.setMetaTags();
  }
  ngAfterViewInit(): void {
    if(this.isBrowser){
    // Initialize AOS after the view is fully loaded
    AOS.init({
      duration: 400, // Duration of the animation
      easing: 'ease-in-out', // Easing for the animation
      once: true, // Animation happens only once on first load
    });
  }
  }


  filterPatents() {
    const { sort, state, years } = this.filter.value;

    // Reset the patents list to the backup list before applying filters
    this.patentsList = [...this.patentsListBackup];

    // Apply state filter if specified and not 'All'
    if (state && state !== 'All') {
      this.patentsList = this.patentsList.filter((d: any) => d.statusEn === state);
    }

    // Apply year filter if specified and not 'All'
    if (years && years !== 'All') {
      this.patentsList = this.patentsList.filter((d: any) => new Date(d.date).getFullYear() === parseInt(years));
    }

    // Apply sorting if specified
    if (sort && sort !== this.selectedOrder) {
      this.selectedOrder = sort;
      if (sort === 'Descending') {
        this.patentsList.sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime());
      } else if (sort === 'Ascending') {
        this.patentsList.sort((a: any, b: any) => new Date(a.date).getTime() - new Date(b.date).getTime());
      }
    }

    // Refresh pagination after filtering and sorting
    this.setupPagination();
    this.updatePageList();
    this.paginatedRules = this.patentsList.slice(0, this.itemsPerPage);
  }

  applyFilters() {
    this.filterPatents();
  }



  // filterFun

  sortPatents() {
    const sortOrder = this.filter.value.sort;

    // If selectedOrder is already applied or is null, set selectedOrder
    if (this.selectedOrder === sortOrder) return;
    this.selectedOrder = sortOrder;

    // Sort based on selectedOrder
    if (this.selectedOrder === 'Descending') {
      this.patentsList.sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime());
    } else if (this.selectedOrder === 'Ascending') {
      this.patentsList.sort((a: any, b: any) => new Date(a.date).getTime() - new Date(b.date).getTime());
    }
  }

  selectedOrderFun() {
    this.sortPatents();
    this.setupPagination();
    this.updatePageList();
    this.paginatedRules = this.patentsList.slice(0, this.itemsPerPage);
  }

  selectStateFun() {
    this.statePatents();
    this.setupPagination();
    this.updatePageList();
    this.paginatedRules = this.patentsList.slice(0, this.itemsPerPage);
  }

  statePatents() {
    this.selectedState = this.filter.value.state;

    // If no state is selected, exit function
    if (!this.selectedState) {
      return;
    }

    // If 'All' is selected, reset the patents list
    if (this.selectedState === 'All') {
      this.patentsList = [...this.patentsListBackup];
      return;
    }

    // Filter the list by selected state
    this.patentsList = this.patentsListBackup.filter((d: any) => d.statusEn === this.selectedState);
  }

  filterByYear() {
    this.selectedYear = this.filter.value.years;

    // If no year is selected, exit function
    if (!this.selectedYear) {
      return;
    }

    // If 'All' is selected, reset the patents list
    if (this.selectedYear === 'All') {
      this.patentsList = [...this.patentsListBackup];
      return;
    }

    // Filter the list by selected year
    this.patentsList = this.patentsListBackup.filter((d: any) => d.date == this.selectedYear);
  }

  selectYearFun() {
    this.filterByYear();
    this.setupPagination();
    this.updatePageList();
    this.paginatedRules = this.patentsList.slice(0, this.itemsPerPage);
  }



  searchByYears(value: any) {
    if (value.target.value == '') {
      this.patentsList = this.patentsListBackup
      this.updatePageList();
      this.paginatedRules = this.patentsList.slice(0, this.itemsPerPage);
    } else {
      this.patentsList = this.patentsListBackup
      this.filterByYears = value.target.value
      const substring = String(this.filterByYears); // Convert to string if necessary
      this.patentsList = this.patentsList.filter((patent: any) => patent.date.startsWith(substring));
      this.updatePageList();
      this.paginatedRules = this.patentsList.slice(0, this.itemsPerPage);
    }
  }

  get currentPageItemsStart(): number {
    return (this.currentPage - 1) * this.itemsPerPage + 1;
  }

  get currentPageItemsEnd(): number {
    return Math.min(
      this.currentPage * this.itemsPerPage,
      this.patentsList.length
    );
  }

  onlyUnique(value: any, index: number, self: any[]): boolean {
    // Check for uniqueness based on a combination of properties, like statusAr and statusEn
    return index === self.findIndex((item) =>
      item.label === value.label || item.label === value.label,
    );
  }
  setupPagination() {

    this.totalPages = Math.ceil(this.patentsList.length / this.itemsPerPage);
    this.totalCount = this.patentsList.length;
    this.updatePageList();
    this.paginatedRules = this.patentsList.slice(0, this.itemsPerPage);
  }

  updatePageList() {
    // If there are more than 5 pages, show only a few pages and dots
    const pageListSize = 3; // Adjust this number for how many pages to display
    if (this.totalPages <= pageListSize + 2) {
      this.pages = Array.from({ length: this.totalPages - 2 }, (_, i) => i + 2);
      this.showDotsBefore = this.showDotsAfter = false;
    } else {
      if (this.currentPage <= pageListSize) {
        this.pages = Array.from({ length: pageListSize }, (_, i) => i + 2);
        this.showDotsBefore = false;
        this.showDotsAfter = true;
      } else if (this.currentPage >= this.totalPages - pageListSize + 1) {
        this.pages = Array.from(
          { length: pageListSize },
          (_, i) => this.totalPages - pageListSize + i
        );
        this.showDotsBefore = true;
        this.showDotsAfter = false;
      } else {
        this.pages = Array.from(
          { length: pageListSize },
          (_, i) => this.currentPage - Math.floor(pageListSize / 2) + i
        );
        this.showDotsBefore = this.showDotsAfter = true;
      }
    }
  }

  goToPage(page: number) {
    this.currentPage = page;
    const startIndex = (page - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.paginatedRules = this.patentsList.slice(startIndex, endIndex);
    this.updatePageList();
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.goToPage(this.currentPage - 1);
    }
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.goToPage(this.currentPage + 1);
    }
  }

  setMetaTags() {
    const title =
      this.language === 'en'
        ? 'List of Patents | Saudi Water'
        : 'قائمة براءات الاختراع | السعودية للمياه';
    const description =
      this.language === 'en'
        ? 'Browse the list of patents related to water technologies, including innovations in water treatment, desalination, and more.'
        : 'تصفح قائمة براءات الاختراع المتعلقة بتقنيات المياه، بما في ذلك الابتكارات في معالجة المياه، وتحلية المياه، والمزيد.';
    const defaultImage =
      this.urlService.urlWithoutLang +
      'assets/images/default_patents_image.png';
    // Set the page title
    this.titleService.setTitle(title);

    // Set basic meta tags
    this.metaService.updateTag({
      name: 'keywords',
      content:
        this.language === 'language'
          ? 'Saudi Water Authority, SWA, Regulations'
          : 'الهيئة السعودية للمياه, SWA, أنظمة ,لوائح ,قرارات',
    });

    this.metaService.updateTag({ name: 'description', content: description });

    // Set Oplanguage Graph meta tags
    this.metaService.updateTag({
      property: 'og:type',
      contlanguaget: 'website',
    });
    this.metaService.updateTag({
      property: 'og:url',
      contlanguaget: this.urlService.fullUrl,
    });
    this.metaService.updateTag({ property: 'og:title', contlanguaget: title });
    this.metaService.updateTag({
      property: 'og:description',
      contlanguaget: description,
    });
    this.metaService.updateTag({
      property: 'og:image',
      contlanguaget: defaultImage,
    });

    // Set Twitter card meta tags
    this.metaService.updateTag({
      name: 'twitter:card',
      contlanguaget: 'summary_large_image',
    });
    this.metaService.updateTag({
      name: 'twitter:url',
      contlanguaget: this.urlService.fullUrl,
    });
    this.metaService.updateTag({ name: 'twitter:title', contlanguaget: title });
    this.metaService.updateTag({
      name: 'twitter:description',
      contlanguaget: description,
    });
    this.metaService.updateTag({
      name: 'twitter:image',
      contlanguaget: defaultImage,
    });
  }

  selectTab(tab: string) {
    this.selectedTab = tab;
    this.sortPatents();
    this.setupPagination();
  }



  toggleSortOrder() {
    // this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    this.sortPatents();
    this.setupPagination();
  }

  search(event: any): void {
    let kw = event.target.value?.toLowerCase();

    if (!!kw) {
      const filteredList = this.patentsList.filter((w: any) =>
        this.language === 'en'
          ? w.TitleEn?.toLowerCase()?.includes(kw)
          : w.TitleAr?.toLowerCase()?.includes(kw)
      );

      this.paginatedRules = filteredList;
      this.totalCount = filteredList.length;
    } else {
      this.setupPagination();
    }

    this.updatePageList();
  }
}
