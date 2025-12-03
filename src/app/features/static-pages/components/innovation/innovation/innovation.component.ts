import { Component } from '@angular/core';
import { ILocalizedItem } from '../../../../../_shared/_models/ILocalizedItem.interface';
import { DgaButtonComponent } from '../../../../../_shared/dga-components/dga-button/dga-button.component';
import { RouterModule } from '@angular/router';
import { DgaPageContainerComponent } from '../../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { IPreviousRoutes } from '../../../../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';
import { ContentComponent } from '../../../../../_shared/dga-components/components-list/content/content.component';

@Component({
  selector: 'app-innovation',
  standalone: true,
  imports: [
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
    en: '',
    ar: 'عن الابتكار',
  };

  innovationDescription: ILocalizedItem = {
    en: ``,
    ar: `إن الابتكار من أهم اولوياتنا ويعد محور ارتكاز جوهري لتحقيق التنمية المستدامة والارتقاء بكفاءة الخدمات المائية. وانطلاقاً من هذا التوجه، ترتكز استراتيجيتنا على تطوير منظومة عمل متكاملة تهدف إلى تعظيم الاستفادة من الموارد المائية المتاحة. ويتحقق ذلك عبر التركيز على تطوير تقنيات التحلية بأقل معدلات استهلاك للطاقة، وتحسين كفاءة الشبكات وتقليل الفاقد باستخدام الحلول الابتكارية، والتوسع فى إعادة استخدام المياه المعالجة، إلى جانب تبنّي نماذج جديدة للشراكة مع القطاع الخاص ودعم البحث والتطوير. ونسعى إلى التحول من إدارة المياه كمورد تقليدي إلى صناعة متقدمة قائمة على المعرفة والتقنية والموارد البشرية المؤهلة، بما يرتقي بجودة الخدمات المقدمة للمستفيدين، وتعزيز الأمن المائي  والحفاظ على استدامة الموارد المائية تماشيا مع رؤية المملكة 2030.`,
  };

  wtiiraTitle: ILocalizedItem = {
    en: '',
    ar: 'معهد ابتكار تقنيات المياه والأبحاث المتقدمة',
  };

  wtiiraDescription: ILocalizedItem = {
    en: '',
    ar: `تأسس معهد وتيرا عام 1987 في مدينة الجبيل، كمعهد متخصص في البحث والابتكار، وجاء تأسيسه استجابة للحاجة المتزايدة إلى حلول متقدمة في قطاع المياه، والتعامل مع تعقيدات هذه الصناعة ونموها المتسارع. ومنذ انطلاقه، تميز المعهد بامتلاكه بنية تحتية فريدة من نوعها ومرافق بحثية متقدمة، ما أهّله ليكون مساهمًا رئيسيًا في تطوير تقنيات المياه على الصعيدين المحلي والدولي.`,
  };

  moreDetails: ILocalizedItem = {
    en: '',
    ar: 'المزيد من التفاصيل',
  };

  saudiWaterInnovationCenterTitle: ILocalizedItem = {
    en: '',
    ar: 'مركز الابتكار السعودي لتقنيات المياه',
  };

  saudiWaterInnovationCenterDescription: ILocalizedItem = {
    en: '',
    ar: `أنشئ مركز الابتكار السعودي لتقنيات المياه لتفعيل منظومة الابتكار وريادة الأعمال في تقنيات المياه من خلال تطوير نظام ريادي يقوم على تعزيز البنية التحتية والمساعدة في خلق وتطوير الشركات الناشئة في قطاع المياه.`,
  };

  globalWaterInnovationPlatformTitle: ILocalizedItem = {
    en: '',
    ar: 'منصة الابتكار العالمية للمياه',
  };

  globalWaterInnovationPlatformDescription: ILocalizedItem = {
    en: '',
    ar: `تعد منصة الابتكار العالمية للمياه محورًا حيويًا لمجتمع ابتكارات المياه، وتهدف إلى تسريع وتيرة الابتكار في قطاع المياه، من خلال تسهيل مشاركة ومناقشة وتقييم الأفكار الهادفة إلى تطوير حلول ابتكارية في قطاع المياه. توفر المنصة مجموعة من الخدمات المتنوعة التي تستهدف المبتكرين، والباحثين، والخبراء، والشركات، والمراكز، وأصحاب المصلحة، والمستثمرين.`,
  };

  waterResearchCommunityTitle: ILocalizedItem = {
    en: '',
    ar: 'مجتمع أبحاث المياه',
  };

  waterResearchCommunityDescription: ILocalizedItem = {
    en: '',
    ar: `تأتي هذه المبادرة فى اطار دور الهيئة القيادي لتوحيد الجهود البحثية والعلمية للجامعات والمراكز البحثية محليا وعالميا، بهدف تقديم أفكار وحلول ابتكارية فى كافة مجالات المياه. وأقيمت النسخة الأولى فى مدينة الخبر عام 2023، من المقرر احتضان جامعة مانشستر للنسخة القادمة (السادسة) لعام 2026.`,
  };

  innovationResearchInNumbersTitle: ILocalizedItem = {
    en: '',
    ar: 'الابتكار وتطوير أبحاث تقنيات المياه في أرقام',
  };
}
