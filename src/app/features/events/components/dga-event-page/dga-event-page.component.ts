import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { ILocalizedItem } from "../../../../_shared/_models/ILocalizedItem.interface";
import { MetaTagsService } from "../../../../_shared/_services/meta-tags.service";
import { DgaButtonComponent } from "../../../../_shared/dga-components/dga-button/dga-button.component";
import { DgaCardInfoComponent } from "../../../../_shared/dga-components/dga-card-info/dga-card-info.component";

@Component({
  selector: 'app-dga-event-page',
  templateUrl: './dga-event-page.component.html',
  styleUrls: ['./dga-event-page.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, DgaCardInfoComponent, FormsModule, DgaButtonComponent]
})
export class DgaEventPageComponent {

  en = $localize`:@@en:en`;
  pageName: ILocalizedItem = { en: 'Water Research Community Event', ar: 'فعالية مجتمع أبحاث المياه' };
  keywords: ILocalizedItem = {
    en: 'Saudi Water Authority, SWA, Water Research, Water Conservation, Research Community',
    ar: 'الهيئة السعودية للمياه, SWA, أبحاث المياه, الحفاظ على المياه, مجتمع البحث'
  };
  description: ILocalizedItem = {
    en: 'Join the Water Research Community Event to explore the latest trends in water research and conservation.',
    ar: 'انضم إلى فعالية مجتمع أبحاث المياه لاستكشاف أحدث الاتجاهات في أبحاث المياه والحفاظ عليها.'
  };
  pillars = [
    {
      title: {
        en: 'A general discussion session accompanied by interactive workshops',
        ar: 'جلسة نقاشية عامة مصحوبة بورش عمل تفاعلية',
      },
      img: '../../assets/images/dga-icons/presentation-online.svg'
    },
    {
      title: {
        en: 'Divided sessions for in-depth discussions',
        ar: 'جلسات مقسمة لمناقشات معمقة',
      },
      img: '../../assets/images/dga-icons/user-group (1).svg'
    },
    {
      title: {
        en: 'Launching fruitful alliances and new research activities that transcend current disciplines and institutional boundaries.',
        ar: 'إطلاق تحالفات مثمرة وأنشطة بحثية جديدة تتجاوز التخصصات والحدود المؤسسية الحالية.',
      },
      img: '../../assets/images/dga-icons/clipboard.svg'
    }
  ];


  goals = [
    {
      title: {
        en: 'Establish collaboration between WTIIRA-SWA and universities for tangible economic impact.',
        ar: 'إنشاء تعاون بين الهيئة السعودية للمياه والجامعات والمراكز البحثية لتحقيق تأثير اقتصادي ملموس.',
      },
      img: '../../assets/images/dga-icons/agreement-01.svg'
    },
    {
      title: {
        en: 'Build a community for effective knowledge exchange between industrial arm and universities.',
        ar: 'تعزيز مجتمع لتبادل المعرفة الفعّال مع القطاع الصناعي والأكاديمي.',
      },
      img: '../../assets/images/dga-icons/user-group (1).svg'
    },
    {
      title: {
        en: 'Align research efforts across the water sector.',
        ar: 'تنسيق الجهود البحثية في قطاع المياه.',
      },
      img: '../../assets/images/dga-icons/document-validation.svg'
    }
  ];


  constructor(
    private metaService: MetaTagsService,
  ) { }

  ngOnInit() {
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.en
    );
  }

}

