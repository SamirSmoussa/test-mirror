import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ContentComponent } from '../../../../_shared/dga-components/components-list/content/content.component';
import { DgaCardInfoComponent } from '../../../../_shared/dga-components/dga-card-info/dga-card-info.component';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { IPreviousRoutes } from '../../../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';
import { title } from 'process';

@Component({
  selector: 'app-watira-services',
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent, ContentComponent, DgaCardInfoComponent],  templateUrl: './watira-services.component.html',
  styleUrl: './watira-services.component.scss'
})
export class WatiraServicesComponent {
    en = $localize`:@@en:en`;
    previousRoutes: IPreviousRoutes[] = [
        { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
        {
          title: { en: 'About SWA', ar: 'عن الهيئة' },
        },
        {
          title: {
            en: 'The Water Technologies Innovation Institute and Research Advancements (WTIIRA)', ar: 'معهد ابتكار تقنيات المياه والأبحاث المتقدمة '
          },
          link: { path: '/wtiira' },
        },
    
      ];
        pageName: ILocalizedItem = { en: 'WTIIRA’s Services', ar: 'خدمات معهد وتيرا' };


  description: ILocalizedItem = {
    en: 'WTIIRA is one of the well established institute in the region that is specialized in water industry research, possessing infrastructure for research, development, and innovation, including centralized laboratories equipped with the latest technologies for analysis and testing following global standards and methodologies. The infrastructure also includes pilot stations covering many water technologies for various research and industrial material evaluation purposes.​',
    ar: 'يُعتبر معهد وتيرا الجهة البحثية الوحيدة في المنطقة المتخصصة في أبحاث صناعة المياه. يمتلك المعهد بنية تحتية متكاملة لدعم البحث والتطوير والابتكار، تشمل مختبرات مركزية مزودة بأحدث التقنيات لإجراء التحاليل والاختبارات وفق أسس ومعايير عالمية. كما تحتوي البنية التحتية على محطات تجريبية تغطي مجموعة متنوعة من تقنيات المياه، مما يسمح بإجراء أبحاث وتقييمات شاملة للمواد الصناعية المختلفة.',
  };
  keywords: ILocalizedItem = {
  en: 'WTIIRA, WTIIRA’s Services, Saudi Water Authority, SWA, Vision 2030, water industry research, research and development, innovation, centralized laboratories, water technologies, industrial material evaluation, global standards, pilot stations, water analysis, water testing',
  ar: 'معهد وتيرا, خدمات وتيرا, الهيئة السعودية للمياه, SWA, الرؤية 2030, أبحاث صناعة المياه, البحث والتطوير, الابتكار, مختبرات مركزية, تقنيات المياه, تقييم المواد الصناعية, معايير عالمية, محطات تجريبية, تحليل المياه, اختبار المياه',
};

        constructor(    private metaService: MetaTagsService,
        ){}


        ngOnInit(): void {
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.en
    );

  
  }
     
  serviceType=[

    {
        title:{ar:' الخدمات البحثية والاستشارية ', en:' Research and Consulting Services '
        },
        link : {text :' (GWIP) ' , url :'https://www.waterinnovationplatform.com/'},
        icon:'../../assets/images/dga-icons/gwip.svg',
        list:[{ar:'طلب تعاون بحثي', en:'Research collaboration requests'},
          {ar:'تقييم المواد الصناعية', en:'Industrial material evaluation'},
          {ar:'الدراسات الاستشارية', en:'Consulting studies'}
        ]

    },
    {
        title:{ar:'خدمات المختبرات والمحطات التجريبية', 
          en:'Laboratory and Pilot Station Services'
        },
        link:null,
        icon:'../../assets/images/dga-icons/test-tube-01.svg',
        list:null

    }
  ]
}
