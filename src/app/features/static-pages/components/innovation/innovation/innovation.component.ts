import { Component } from '@angular/core';
import { ILocalizedItem } from '../../../../../_shared/_models/ILocalizedItem.interface';
import { DgaButtonComponent } from '../../../../../_shared/dga-components/dga-button/dga-button.component';
import { RouterModule } from '@angular/router';
import { DgaPageContainerComponent } from '../../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { IPreviousRoutes } from '../../../../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';
import { ContentComponent } from '../../../../../_shared/dga-components/components-list/content/content.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-innovation',
  standalone: true,
  imports: [
    CommonModule,
    DgaButtonComponent,
    RouterModule,
    DgaPageContainerComponent,
    ContentComponent,
  ],
  templateUrl: './innovation.component.html',
  styleUrl: './innovation.component.scss',
})
export class InnovationComponent {
  language = $localize`:@@en:en`;
  en: string = $localize`:@@en:en`;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Innovation', ar: 'عن الهيئة' },
      link: { path: '/innovation' },
    },
  ];

  headerContent: ILocalizedItem = {
    en: '',
    ar: '',
  };

  isInquiry: boolean = false;

  pageName: ILocalizedItem = {
    en: 'Innovation',
    ar: 'الابتكار',
  };

  // About Authority Section data
  aboutInnovation: ILocalizedItem = {
    en: 'About Innovation',
    ar: 'عن الابتكار',
  };

  innovationDescription: ILocalizedItem = {
    en: `Innovation stands at the heart of our priorities, driving sustainable development and elevating the efficiency of water services. Guided by this vision, our strategy focuses on building an integrated ecosystem that optimizes the use of water resources. We work to enhance the performance of water technologies through modernized applications, renewable energy integration, and advanced solutions for water reuse. These efforts contribute to shaping effective models that diversify and safeguard water resources. Today, we play a leading role in establishing a knowledge-driven, technology-enabled ecosystem supported by qualified national talent, an ecosystem that enhances service quality for beneficiaries and advances long-term water sustainability in alignment with the Saudi Vision 2030.`,
    ar: `إن الابتكار من أهم اولوياتنا ويعد محور ارتكاز جوهري لتحقيق التنمية المستدامة والارتقاء بكفاءة الخدمات المائية. وانطلاقاً من هذا التوجه، ترتكز استراتيجيتنا على تطوير منظومة عمل متكاملة تهدف إلى تعظيم الاستفادة من الموارد المائية المتاحة. ويتحقق ذلك عبر التركيز على تطوير تقنيات التحلية بأقل معدلات استهلاك للطاقة، وتحسين كفاءة الشبكات وتقليل الفاقد باستخدام الحلول الابتكارية، والتوسع فى إعادة استخدام المياه المعالجة، إلى جانب تبنّي نماذج جديدة للشراكة مع القطاع الخاص ودعم البحث والتطوير. ونسعى إلى التحول من إدارة المياه كمورد تقليدي إلى صناعة متقدمة قائمة على المعرفة والتقنية والموارد البشرية المؤهلة، بما يرتقي بجودة الخدمات المقدمة للمستفيدين، وتعزيز الأمن المائي  والحفاظ على استدامة الموارد المائية تماشيا مع رؤية المملكة 2030.`,
  };

  wtiiraTitle: ILocalizedItem = {
    en: 'Water Technologies Innovation Institute & Research Advancement',
    ar: 'معهد ابتكار تقنيات المياه والأبحاث المتقدمة',
  };

  wtiiraDescription: ILocalizedItem = {
    en: 'Established in 1987 as a national center of excellence for research and innovation, WTIIRA has served as a cornerstone for building a knowledge-based economy. It has strengthened the water sector by advancing breakthrough technologies and fostering integrated scientific development. The Institute continues to provide innovative solutions and cutting-edge research that support the evolution of water technologies across the Kingdom.',
    ar: `تأسس معهد وتيرا عام 1987 في مدينة الجبيل، كمعهد متخصص في البحث والابتكار، وجاء تأسيسه استجابة للحاجة المتزايدة إلى حلول متقدمة في قطاع المياه، والتعامل مع تعقيدات هذه الصناعة ونموها المتسارع. ومنذ انطلاقه، تميز المعهد بامتلاكه بنية تحتية فريدة من نوعها ومرافق بحثية متقدمة، ما أهّله ليكون مساهمًا رئيسيًا في تطوير تقنيات المياه على الصعيدين المحلي والدولي.`,
  };

  moreDetails: ILocalizedItem = {
    en: 'Learn More',
    ar: 'المزيد من التفاصيل',
  };

  saudiWaterInnovationCenterTitle: ILocalizedItem = {
    en: 'Saudi Water Innovation Center',
    ar: 'مركز الابتكار السعودي لتقنيات المياه',
  };

  saudiWaterInnovationCenterDescription: ILocalizedItem = {
    en: 'The Saudi Water Innovation Center was established to strengthen the national innovation ecosystem and advance entrepreneurship in water technologies. The center develops an enabling environment that supports growth, fosters innovative solutions, and drives the creation and development of emerging companies within the water sector.',
    ar: `أنشئ مركز الابتكار السعودي لتقنيات المياه لتفعيل منظومة الابتكار وريادة الأعمال في تقنيات المياه من خلال تطوير نظام ريادي يقوم على تعزيز البنية التحتية والمساعدة في خلق وتطوير الشركات الناشئة في قطاع المياه.`,
  };

  globalWaterInnovationPlatformTitle: ILocalizedItem = {
    en: 'Global Water Innovation Platform (GWIP)',
    ar: 'منصة الابتكار العالمية للمياه',
  };

  globalWaterInnovationPlatformDescription: ILocalizedItem = {
    en: 'The Global Water Innovation Platform serves as a dynamic hub that brings together the world’s leading water innovations. Its mission is to accelerate progress in the water sector by enabling, evaluating, and promoting creative solutions that contribute to transformative advancements. The platform offers a wide range of services designed for innovators, researchers, investors, companies, innovation centers, project owners, and beneficiaries across the water sector.',
    ar: `تعد منصة الابتكار العالمية للمياه محورًا حيويًا لمجتمع ابتكارات المياه، وتهدف إلى تسريع وتيرة الابتكار في قطاع المياه، من خلال تسهيل مشاركة ومناقشة وتقييم الأفكار الهادفة إلى تطوير حلول ابتكارية في قطاع المياه. توفر المنصة مجموعة من الخدمات المتنوعة التي تستهدف المبتكرين، والباحثين، والخبراء، والشركات، والمراكز، وأصحاب المصلحة، والمستثمرين.`,
  };

  waterResearchCommunityTitle: ILocalizedItem = {
    en: 'Water Research Community',
    ar: 'مجتمع أبحاث المياه',
  };

  waterResearchCommunityDescription: ILocalizedItem = {
    en: 'This initiative reflects SWA’s leadership in unifying national and global research efforts across universities and scientific centers, with the aim of generating innovative ideas and solutions across all water-related fields. The first edition was held in Al Khobar in 2023, and the upcoming sixth edition will be hosted by the University of Melbourne in 2026.',
    ar: `تأتي هذه المبادرة فى اطار دور الهيئة القيادي لتوحيد الجهود البحثية والعلمية للجامعات والمراكز البحثية محليا وعالميا، بهدف تقديم أفكار وحلول ابتكارية فى كافة مجالات المياه. وأقيمت النسخة الأولى فى مدينة الخبر عام 2023، من المقرر احتضان جامعة مانشستر للنسخة القادمة (السادسة) لعام 2026.`,
  };

  innovationResearchInNumbersTitle: ILocalizedItem = {
    en: 'Innovation and Water Technology Research in Numbers',
    ar: 'الابتكار وتطوير أبحاث تقنيات المياه في أرقام',
  };

  innovationResearchInNumbersList: Record<
    string,
    { number: string; text: string }[]
  > = {
    en: [
      {
        number: '74',
        text: 'Registered specialized patents',
      },
      {
        number: '339',
        text: 'Scientific publications and reports',
      },
      {
        number: '228',
        text: 'Applied research studies',
      },
      {
        number: '42',
        text: 'Research agreements',
      },
      {
        number: '23',
        text: 'Innovative projects',
      },
      {
        number: '419',
        text: 'Project diagnostics, error detection, and remediation',
      },
      {
        number: '366',
        text: 'Participation in scientific conferences',
      },
      {
        number: '122',
        text: 'Technology and materials evaluation projects',
      },
      {
        number: '750+',
        text: 'Ideas submitted from 20 countries around the world',
      },
      {
        number: '60+',
        text: 'Startups incubated and graduated',
      },
    ],
    ar: [
      {
        number: '42',
        text: 'اتفاقية بحثية',
      },
      {
        number: '228',
        text: 'الأبحاث التطبيقية',
      },
      {
        number: '339',
        text: 'التقارير والأوراق العلمية',
      },
      {
        number: '74',
        text: 'براءة اختراع موثقة محليًا',
      },
      {
        number: '122',
        text: 'مشاريع تقييم الشركات والمواد',
      },
      {
        number: '366',
        text: 'المشاركة في المؤتمرات البحثية',
      },
      {
        number: '419',
        text: 'استكشاف الأجهزة والمشاريع وتحليل المشاريع',
      },
      {
        number: '23',
        text: 'المشاريع التجارية',
      },
      {
        number: '60+',
        text: 'شركة شراكة لائحة من تجربة',
      },
      {
        number: '750+',
        text: 'فكرة مسجلة في 20 دولة حول العالم',
      },
    ],
  };

  researchOpportunitiesTitle: ILocalizedItem = {
    en: 'Research Opportunities',
    ar: 'الفرص البحثية',
  };

  // list of research opportunity cards (localized)
  researchOpportunities: {
    id: number;
    image?: string;
    title: ILocalizedItem;
    excerpt: ILocalizedItem;
    url?: string;
    lastModified?: string;
  }[] = [
    {
      id: 3,
      image: '/assets/images/innvation-assets/research-3.jpg',
      title: {
        en: 'Water and wastewater treatment technologies',
        ar: 'تقنيات معالجة المياه والمصرف الصحي',
      },
      excerpt: {
        en: '',
        ar: 'تطوير تقنيات متقدمة لمعالجة المياه ومخلفاتها وتحسين كفاءة الأنظمة.',
      },
      url: '/research/3',
      lastModified: '2025-11-25',
    },

    {
      id: 2,
      image: '/assets/images/innvation-assets/research-2.jpg',
      title: {
        en: 'Water quality (real-time monitoring and/or mitigation planning)',
        ar: 'جودة المياه (التحليلات في الوقت الحقيقي / أو خطة التحسين)',
      },
      excerpt: {
        en: '',
        ar: 'تحسين قدرات التحليل والمراقبة لضمان جودة المياه عبر حلول مبتكرة.',
      },
      url: '/research/2',
      lastModified: '2025-11-28',
    },
    {
      id: 1,
      image: '/assets/images/innvation-assets/research-1.jpg',
      title: {
        en: 'Expanding the water industry (agriculture, industrial process water, ultra-pure water, etc.)',
        ar: 'توسيع صناعة المياه (الزراعة، مياه العمليات الصناعية، المياه فائقة النقاء، الخ.)',
      },
      excerpt: {
        en: '',
        ar: 'توسيع مجالات استخدام المياه وتقنيات المعالجة لتلبية احتياجات القطاعات الصناعية والزراعية.',
      },
      url: '/research/1',
      lastModified: '2025-11-30',
    },
  ];
}

// constant Sections

// const
