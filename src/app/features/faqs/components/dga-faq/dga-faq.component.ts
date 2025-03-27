import { CommonModule, isPlatformBrowser } from "@angular/common";
import { Component, OnInit, Inject, PLATFORM_ID } from "@angular/core";
import { RouterModule } from "@angular/router";
import { ILocalizedItem } from "../../../../_shared/_models/ILocalizedItem.interface";
import { MetaTagsService } from "../../../../_shared/_services/meta-tags.service";
import { IPreviousRoutes } from "../../../../_shared/components/page-container/IPreviousRoutes.interface";
import { DgaPageContainerComponent } from "../../../../_shared/dga-components/dga-page-container/dga-page-container.component";
import { accordionAnimation } from "./accordion-animation";
import { IFAQ } from "./IFAQ.interface";

@Component({
  selector: 'app-dga-faq',
  templateUrl: './dga-faq.component.html',
  styleUrls: ['./dga-faq.component.scss'],
  animations: [accordionAnimation],
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent]
})
export class DgaFAQComponent implements OnInit {
  language: string = $localize`:@@en:en`;
  isBrowser: boolean;

  description: ILocalizedItem = {
    en: 'This page offers a collection of frequently asked questions (FAQs) along with detailed answers regarding the Saudi Water Authority website. ',
    ar: 'تقدم هذه الصفحة مجموعة من الأسئلة الشائعة مع إجابات مفصلة حول موقع الهيئة العامة للمياه',
  };
  keywords: ILocalizedItem = {
    en: 'FAQ, Contact, Questions, Answers',
    ar: 'الأسئلة الشائعة، الاتصال، الأسئلة، الإجابات',
  };

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    { title: { en: 'Contact Us', ar: ' تواصل معنا' } },
  ];

  pageName: ILocalizedItem = {
    en: ' Frequent Questions',
    ar: ' الأسئلة الشائعة',
  };
  selectedId: number | null = null;
  faqs: IFAQ[] = [
    {
      //1
      question: {
        en: 'When can a consumer escalate a complaint to the Saudi Water Authority?',
        ar: 'متى يحق للمستهلك تصعيد الشكوى إلى "الهيئة السعودية للمياه"؟',
      },
      answer: {
        en: `<p>In the following cases:</p>
            <ol class="list-decimal list-inside ">
                <li class="my-2" >If the consumer is not satisfied with the action taken by the "service provider" within (30) working days from the date the complaint was closed.</li>
                <li class="my-2">If there is no response to the consumer's complaint from the service provider after (30) working days from the date the complaint was filed.</li>
            </ol>`,
        ar: ` <p >في الحالات التالية:</p>
              <ol class="list-decimal list-inside" >
               <li class="my-2">في حال عدم رضا المستهلك من إجراء "مقدم الخدمة" وذلك خلال (30) يوم عمل من تاريخ إغلاق الشكوى.</li>
               <li class="my-2">في حال عدم الرد على شكوى المستهلك من قبل مقدم الخدمة بعد (30) يوم عمل من رفع الشكوى.</li>
              </ol>`,
      },
    },
    {
      //2
      question: {
        en: 'When is it not allowed for a consumer to escalate a complaint to the Saudi Water Authority?',
        ar: 'متى لا يحق للمستهلك تصعيد الشكوى إلى "الهيئة السعودية للمياه"؟',
      },
      answer: {
        en: `<ul class="list-none">
              <li class="my-2">The complaint that was previously escalated to the "service provider" must carry the same reference number.</li>
              <li class="my-2">The complaint submitted to the "service provider" should not exceed (30) working days without any action.</li>
              <li class="my-2">The complainant must not be the consumer or the owner.</li>
              <li class="my-2">The account number for the complainant must not be available with the service provider.</li>
            </ul>`,
        ar: ` <ul class="list-none" >
                <li class="my-2">عند تصعيد شكوى سبق وان تم تصعيدها على "مقدم الخدمة"(تحمل نفس الرقم المرجعي ).</li>
                <li class="my-2">عدم تجاوز الشكوى المقدمة لـ “مقدم الخدمة" (30) يوم عمل دون اتخاذ إجراء. </li>
                <li class="my-2">ان لا يكون  مقدم الشكوى هو المستهلك او المالك.</li>
                <li class="my-2">عدم توفر رقم حساب لصاحب الشكوى لدى مقدم الخدمة.</li>
              </ul>`,
      },
    },
    {
      //3
      question: {
        en: 'What must the consumer do to ensure their request is handled via the Complaint Escalation platform?',
        ar: 'ماذا يجب على المستهلك ليضمن معالجة طلبه عبر منصة "تصعيد الشكاوى"؟',
      },
      answer: {
        en: 'Submit accurate, correct, and updated information to the Saudi Water Authority related to the complaint and attach the necessary documents.',
        ar: 'تقديم معلومات وبيانات صحيحة ودقيقة ومحدثة لـ "الهيئة السعودية للمياه" مرتبطة بالشكوى وارفاق المستندات اللازمة.',
      },
    },
    {
      //4
      question: {
        en: 'What is required for an escalated complaint to be accepted by the Saudi Water Authority?',
        ar: 'ما الذي يلزم لقبول الشكوى المصعدة إلى "الهيئة السعودية للمياه "؟',
      },
      answer: {
        en: `<p>Please ensure that the following conditions are met:</p>
            <ol class="list-decimal list-inside">
                <li class="my-2">The complaint submitted to the "service provider" has exceeded (30) working days without action.</li>
                <li class="my-2">The complaint must be escalated to the regulator within (30) working days from the date it was closed by the "service provider."</li>
                <li class="my-2">The complainant must be the consumer or the owner.</li>
                <li class="my-2">A account number for the complainant must be available with the service provider.</li>
            </ol>`,
        ar: ` <p >يجب التأكد من توافر الشروط التالية: </p>
        <ol class="list-decimal list-inside" >
         <li class="my-2">تجاوز الشكوى المقدمة لـ “مقدم الخدمة" (30) يوم عمل دون اتخاذ إجراء. </li>
         <li class="my-2">تصعد الشكوى للمنظم خلال (30) يوم عمل من تاريخ إغلاقها من قبل "مقدم الخدمة.</li>
         <li class="my-2">ان يكون مقدم الشكوى هو المستهلك او المالك.</li>
         <li class="my-2">توفر رقم حساب لصاحب الشكوى لدى مقدم الخدمة.</li>
        </ol>`,
      },
    },
    {
      //5
      question: {
        en: 'How can I access the latest version of the Water and Wastewater Services Guide?',
        ar: 'كيف يمكنني الاطلاع على دليل خدمات المياه والصرف الصحي بنسخته الأخيرة؟',
      },
      answer: {
        en: "You can view the guide by visiting the Saudi Water Authority's website.",
        ar: 'للاطلاع على دليل الخدمات من خلال زيارة موقع الهيئة السعودية للمياه.',
      },
    },
    {
      //6
      question: {
        en: 'If facing issues with escalation and needing assistance, how can I get help?',
        ar: 'في حال مواجهة مشكلة في التصعيد والرغبة في التواصل للمساعدة، كيف يمكنني ذلك؟',
      },
      answer: {
        en: 'If you encounter difficulty in escalation and need assistance, you can contact the Saudi Water Authority through their official website SWA.GOV.SA, social media accounts @swa_care, or by calling the unified number 01181188111 for inquiries.',
        ar: 'عند مواجهتك صعوبة في التصعيد وترغب في الحصول على مساعدة يمكنكم التواصل من خلال الموقع الرسمي SWA.GOV.SA أو حسابات التواصل الاجتماعي @swa_care أو عبر الاتصال على الرقم الموحد 01181188111 للإجابة على الاستفسارات.',
      },
    },
  ];

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaTagsService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );
  }
  toggleAccordion(itemId: number) {
    this.selectedId = this.selectedId == itemId ? null : itemId;
  }
}
