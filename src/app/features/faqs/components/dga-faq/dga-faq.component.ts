import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';
import { IPreviousRoutes } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { accordionAnimation } from './accordion-animation';
import { IFAQ } from './IFAQ.interface';
import { SearchInputComponent } from '../../../../_shared/_forms/search-input/search-input.component';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DgaBreadcrumbComponent } from '../../../../_shared/dga-components/dga-breadcrumb/dga-breadcrumb.component';
import { Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-dga-faq',
  templateUrl: './dga-faq.component.html',
  styleUrls: ['./dga-faq.component.scss'],
  animations: [accordionAnimation],
  standalone: true,
  imports: [CommonModule, RouterModule, DgaBreadcrumbComponent, DgaPageContainerComponent, SearchInputComponent, CommonModule,
    FormsModule,
    ReactiveFormsModule,],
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
  currentTab = 0;
  selectedCategory = 'all';
  searchTerm = '';

  // Forms
  form = this.fb.group({
    search: [''],
  });

  faqs: IFAQ[] = [
    {
      //1
      category: 'escalate',
      question: {
        en: 'When can a consumer escalate a complaint to the Saudi Water Authority?',
        ar: 'متى يحق للمستهلك تصعيد الشكوى إلى "الهيئة السعودية للمياه"؟',
      },
      answer: {
        en: `<p>In the following cases:</p>
            <ol class="list-decimal list-inside ">
                <li class="my-2" >If the consumer is not satisfied with the action taken by the "service provider" within (10) working days from the date the complaint was closed.</li>
                <li class="my-2">If there is no response to the consumer's complaint from the service provider after (10) working days from the date the complaint was filed.</li>
            </ol>`,
        ar: ` <p >في الحالات التالية:</p>
              <ol class="list-decimal list-inside" >
               <li class="my-2">في حال عدم رضا المستهلك من إجراء "مقدم الخدمة" وذلك خلال (10) يوم عمل من تاريخ إغلاق الشكوى.</li>
               <li class="my-2">في حال عدم الرد على شكوى المستهلك من قبل مقدم الخدمة بعد (10) يوم عمل من رفع الشكوى.</li>
              </ol>`,
      },
    },
    {
      //2
      category: 'escalate',
      question: {
        en: 'When is it not allowed for a consumer to escalate a complaint to the Saudi Water Authority?',
        ar: 'متى لا يحق للمستهلك تصعيد الشكوى إلى "الهيئة السعودية للمياه"؟',
      },
      answer: {
        en: `<ul class="list-none">
              <li class="my-2">The complaint that was previously escalated to the "service provider" must carry the same reference number.</li>
              <li class="my-2">The complaint submitted to the "service provider" should not exceed (10) working days without any action.</li>
              <li class="my-2">The complainant must not be the consumer or the owner.</li>
              <li class="my-2">The account number for the complainant must not be available with the service provider.</li>
            </ul>`,
        ar: ` <ul class="list-none" >
                <li class="my-2">عند تصعيد شكوى سبق وان تم تصعيدها على "مقدم الخدمة"(تحمل نفس الرقم المرجعي ).</li>
                <li class="my-2">عدم تجاوز الشكوى المقدمة لـ "مقدم الخدمة" (10) يوم عمل دون اتخاذ إجراء. </li>
                <li class="my-2">ان لا يكون  مقدم الشكوى هو المستهلك او المالك.</li>
                <li class="my-2">عدم توفر رقم حساب لصاحب الشكوى لدى مقدم الخدمة.</li>
              </ul>`,
      },
    },
    {
      //3
      category: 'escalate',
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
      category: 'escalate',
      question: {
        en: 'What is required for an escalated complaint to be accepted by the Saudi Water Authority?',
        ar: 'ما الذي يلزم لقبول الشكوى المصعدة إلى "الهيئة السعودية للمياه "؟',
      },
      answer: {
        en: `<p>Please ensure that the following conditions are met:</p>
              <ol class="list-decimal list-inside">
                  <li class="my-2">Submit a complaint to the service provider first through the available channels.</li>
                  <li class="my-2">You may escalate the complaint to the Saudi Water Authority if the service provider exceeds 10 working days without action.</li>
                  <li class="my-2">The escalation must not exceed 30 working days from the date the complaint was closed by the service provider.</li>
              </ol>`,
        ar: `<p>يجب التأكد من توافر الشروط التالية:</p>
              <ul class="list-disc list-inside">
                  <li class="my-2">التقدم بشكوى لمقدم الخدمة أولاً عبر القنوات المتاحة لمقدم الخدمة.</li>
                  <li class="my-2">تصعيد الشكوى لدى الهيئة السعودية للمياه في حال تجاوز مقدم الخدمة (10) يوم عمل دون اتخاذ إجراء.</li>
                  <li class="my-2">ألا تتجاوز فترة التصعيد عن (30) يوم من تاريخ إغلاق الشكوى من مقدم الخدمة.</li>
              </ul>`,
      },
    },
    {
      category: 'services',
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
      category: 'escalate',
      question: {
        en: 'If facing issues with escalation and needing assistance, how can I get help?',
        ar: 'في حال مواجهة مشكلة في التصعيد والرغبة في التواصل للمساعدة، كيف يمكنني ذلك؟',
      },
      answer: {
        en: 'If you encounter difficulty in escalation and need assistance, you can contact the Saudi Water Authority through their official website SWA.GOV.SA, social media accounts @swa_care, or by calling the unified number 0181188111 for inquiries.',
        ar: 'عند مواجهتك صعوبة في التصعيد وترغب في الحصول على مساعدة يمكنكم التواصل من خلال الموقع الرسمي SWA.GOV.SA أو حسابات التواصل الاجتماعي @swa_care أو عبر الاتصال على الرقم الموحد 0181188111 للإجابة على الاستفسارات.',
      },
    },
    {
      category: 'open-data',
      // 7
      question: {
        en: 'What is Freedom of Information?',
        ar: 'ماهي حرية المعلومات؟',
      },
      answer: {
        en: 'It is a set of provisions and procedures that regulate the exercise of the right to access or obtain public information related to the work of the entities. It also aims to promote the principles of transparency and free circulation of such information.',
        ar: 'مجموعة من الأحكام والإجراءات التي تنظم ممارسة حق الاطلاع على المعلومات العامة المتعلقة بأعمال الجهات أو الحصول عليها، وتعزيز مبدأ الشفافية وحرية تداول هذه المعلومات.',
      },
    },
    {
      // 8
      category: 'open-data',
      question: {
        en: 'Does an individual have the right to appeal if the request for public information is rejected?',
        ar: 'هل يحق للفرد طلب الاستئناف في حال رفض طلب الحصول على المعلومات العامة؟',
      },
      answer: {
        en: 'Yes, the individuals have the right to appeal in case their request is rejected, by submitting the appeal to the Data Management Office at the Authority.',
        ar: 'نعم يحق للفرد طلب الاستئناف في حال الرفض، إلى مكتب إدارة البيانات في الهيئة.',
      },
    },
    {
      category: 'open-data',
      // 9
      question: {
        en: 'How long does it take to process an information request?',
        ar: 'كم مدة معالجة طلب الحصول على المعلومات؟',
      },
      answer: {
        en: 'A decision regarding the information request shall be made within thirty (30) days of submitting the request.',
        ar: 'خلال (30) يوماً من تقديم الطلب يتم اتخاذ القرار في طلب الحصول على المعلومات.',
      },
    },
    {
      category: 'open-data',
      // 10
      question: {
        en: 'Who can request information?',
        ar: 'من يمكنه طلب المعلومات؟',
      },
      answer: {
        en: 'Everyone has the right to access public information that is non-confidential.',
        ar: 'لكل فرد الحق في الاطلاع على المعلومات العامة (غير المحمية).',
      },
    },
    {
      category: 'open-data',
      // 11
      question: {
        en: 'What types of information can be requested?',
        ar: 'ماهي المعلومات التي يمكن طلبها؟',
      },
      answer: {
        en: 'Non-confidential public information, regardless of its source, form, or nature. This includes paper records, emails, electronic files, audio recordings, videos, images, diagrams, maps, reports, or any other format as long as it is recorded.',
        ar: 'المعلومات العامة -غير المحمية- التي تنتجها الهيئة مهما كان مصدرها، أو شكلها أو طبيعتها، ويشمل ذلك السجلات الورقية، ورسائل البريد الإلكتروني، والمعلومات المخزنة على الحاسوب، أو أشرطة الصوت، أو الفيديو، أو الخرائط، أو الصور الفوتوغرافية، أو المخطوطات، أو الوثائق المكتوبة بخط اليد، أو أي شكل آخر من أشكال المعلومات المسجلة.',
      },
    },
    {
      category: 'open-data',
      // 12
      question: {
        en: 'What information must be included in a request application to access public information?',
        ar: 'ماهي المعلومات المطلوبة لتقديم طلب الوصول إلى المعلومات العامة؟',
      },
      answer: {
        en: `
          <ul class="list-disc list-inside">
            <li class="my-2">
Personal details of the applicant (full name, address, national ID number, email address).
          </li>
            <li class="my-2">
Purpose of the request.
            </li>
            <li class="my-2">
              Purpose of the data access request.
            </li>
            <li class="my-2">
Date of submission.            </li>
            <li class="my-2">
Description of the requested public information.            </li>
          </ul>
        `,
        ar: `
          <ul class="list-disc list-inside">
            <li class="my-2">
              المعلومات الشخصية لمقدم الطلب (الاسم الثلاثي، العنوان الوطني، رقم الهوية، البريد الإلكتروني).
            </li>
            <li class="my-2">
              الأساس القانوني.
            </li>
            <li class="my-2">
              الغرض من طلب الوصول إلى البيانات.
            </li>
            <li class="my-2">
              تاريخ تقديم الطلب.
            </li>
            <li class="my-2">
              وصف المعلومات العامة المطلوبة.
            </li>
          </ul>
        `,
      },
    },
    {
      category: 'bill-calculator',
      // 13
      question: {
        en: 'What is the Water Bill Calculator Service?',
        ar: 'ما خدمة حاسبة فاتورة المياه؟',
      },
      answer: {
        en: 'It is a free service provided by the Authority for citizens and residents, allowing them to calculate their water bill based on their consumption. The costs are calculated according to actual usage and applicable tariffs, helping users better manage their expenses.',
        ar: 'هي خدمة مجانية للمواطنين والمقيمين، مقدمة من الهيئة لحساب تكلفة فاتورة المياه، بناءً على استهلاكهم، حيث تحسب التكاليف، وفقًا للاستهلاك والتعريفات المطبقة، مما يسهل إدارة النفقات.',
      },
    },
    {
      category: 'quality-index',
      // 14
      question: {
        en: 'What is the Saudi Water Quality Index Service?',
        ar: 'ما خدمة مؤشر جودة المياه السعودي؟',
      },
      answer: {
        en: 'It is an advanced, free tool designed to assess water quality using scientific methodologies.',
        ar: 'أداة مجانية متقدمة لتقييم جودة المياه، باستخدام منهجيات علمية.',
      },
    },
    {
      category: 'quality-index',
      // 15
      question: {
        en: 'How to Use the Saudi Water Quality Index Service',
        ar: 'ما طرق استخدام خدمة مؤشر جودة المياه؟',
      },
      answer: {
        en: `
      <p>There are two ways to use the Saudi Water Quality Index service:</p>
      <ul class="list-disc list-inside">
        <li class="my-2">
          First method: Manual data entry
        </li>
        <li class="my-2">
          Second method: Uploading an Excel file
        </li>
      </ul>
    `,
        ar: `
      <p>توجد طريقتان لاستخدام خدمة مؤشر جودة المياه السعودي:</p>
      <ul class="list-disc list-inside">
        <li class="my-2">
          الطريقة الأولى: إدخال البيانات يدويًا.
        </li>
        <li class="my-2">
          الطريقة الثانية: رفع ملف إكسل.
        </li>
      </ul>
    `,
      },
    },
    {
      category: 'visit',
      // 16
      question: {
        en: 'Can I submit a request to meet with the President more than once?',
        ar: 'هل يمكن تكرار طلب مقابلة معالي رئيس الهيئة السعودية للمياه؟',
      },
      answer: {
        en: 'The system allows beneficiaries to request a meeting with H.E. the President of the Saudi Water Authority only once per month.',
        ar: 'يسمح النظام للمستفيد بتقديم طلب لقاء معالي الرئيس مرة واحدة شهريًا فقط',
      },
    },
    {
      category: 'visit',
      // 17
      question: {
        en: 'How long does it take to complete a request to meet with the President of the Saudi Water Authority?',
        ar: 'ما الفترة الزمنية لإنجاز خدمة طلب مقابلة معالي رئيس الهيئة السعودية للمياه؟',
      },
      answer: {
        en: 'A meeting date will be scheduled within no more than 10 business days from the date of the request submission.',
        ar: 'يتم تحديد موعد اللقاء خلال فترة لا تتجاوز 10 أيام عمل من تاريخ تقديم الطلب.',
      },
    },
  ];

  tabsLicense = [
    { titleAr: 'الكل', titleEn: 'All', isActive: true, value: 'all' },
    { titleAr: 'تصعيد الشكاوى', titleEn: 'Complaint Escalation', isActive: false, value: 'escalate' },
    { titleAr: 'الخدمات', titleEn: 'Services', isActive: false, value: 'services' },
    { titleAr: 'البيانات المفتوحة', titleEn: 'Open Data', isActive: false, value: 'open-data' },
    { titleAr: 'حاسبة فاتورة المياه', titleEn: 'Bill Calculator', isActive: false, value: 'bill-calculator' },
    { titleAr: 'مؤشر جودة المياه السعودي', titleEn: 'Saudi Water Quality Index', isActive: false, value: 'quality-index' },
    { titleAr: 'مقابلة معالي الرئيس ', titleEn: 'Visit President', isActive: false, value: 'visit' },
  ];

  dynamicTitle: ILocalizedItem = {
    en: this.pageName.en,
    ar: this.pageName.ar
  }
  dynamicdescription: ILocalizedItem = {
    en: this.description.en,
    ar: this.description.ar
  };

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaTagsService,
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private meta: Meta,

  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {

    console.log(this.selectedCategory)


    // Check for query parameters first (highest priority)
    this.route.queryParams.subscribe(params => {
      const categoryParam = params['category'];
      console.log('Query params:', params['category']);
      if (categoryParam) {
        console.log('Found category in query params:', categoryParam);
        this.setActiveTab(categoryParam);
        return;
      }

      // If no query params, check previous page
      // this.checkPreviousPage();
      this.metaService.setMetaTags(
        this.dynamicTitle,
        this.dynamicdescription,
        this.keywords,
        this.language
      );
      const existingCanonical = this.meta.getTag('rel="canonical"');
      if (existingCanonical) {
      this.meta.removeTagElement(existingCanonical);
    }

    this.meta.addTag({ 
      rel: 'canonical', 
      href: this.language === 'ar' ? 'https://www.swa.gov.sa/ar/faq' :'https://www.swa.gov.sa/en/faq' 
    });
    });

    // Subscribe to search form changes
    this.form.get('search')?.valueChanges.subscribe(value => {
      this.searchTerm = value || '';
      this.onSearch();
    });

  }

  // private checkPreviousPage(): void {
  //   if (this.isBrowser && document.referrer) {
  //     const referrerLower = document.referrer.toLowerCase();
  //     console.log('Checking referrer:', referrerLower);

  //     // Simple includes check for each category
  //     if (referrerLower.includes('escalate')) {
  //       this.setActiveTab('escalate');
  //     } else if (referrerLower.includes('service')) {
  //       this.setActiveTab('services');
  //     } else if (referrerLower.includes('open-data') || referrerLower.includes('opendata')) {
  //       this.setActiveTab('open-data');
  //     } else if (referrerLower.includes('bill') || referrerLower.includes('calculator')) {
  //       this.setActiveTab('bill-calculator');
  //     } else if (referrerLower.includes('quality') || referrerLower.includes('index')) {
  //       this.setActiveTab('quality-index');
  //     } else if (referrerLower.includes('visit') || referrerLower.includes('meeting')) {
  //       this.setActiveTab('visit');
  //     }
  //   }
  // }

  private setActiveTab(category: string): void {
    console.log('Setting active tab for category:', category);

    // Simple mapping for common variations
    let targetCategory = category.toLowerCase();

    if (targetCategory.includes('bill') || targetCategory.includes('calculator')) {
      targetCategory = 'bill-calculator';
      this.dynamicTitle = {
        en: this.pageName.en + ' - Bill Calculator',
        ar: this.pageName.ar + ' - حاسبة فاتورة المياه'
      }
      this.dynamicdescription = {
        en: this.description.en + ' - Bill Calculator',
        ar: this.description.ar + ' - حاسبة فاتورة المياه'
      }
    } else if (targetCategory.includes('quality') || targetCategory.includes('index')) {
      targetCategory = 'quality-index';
      this.dynamicTitle = {
        en: this.pageName.en + ' - Saudi Water Quality Index',
        ar: this.pageName.ar + ' - مؤشر جودة المياه السعودي'
      }
      this.dynamicdescription = {
        en: this.description.en + ' - Saudi Water Quality Index',
        ar: this.description.ar + ' - مؤشر جودة المياه السعودي'
      }
    } else if (targetCategory.includes('open') || targetCategory.includes('data')) {
      targetCategory = 'open-data';
      this.dynamicTitle = {
        en: this.pageName.en + ' - Open Data',
        ar: this.pageName.ar + ' - البيانات المفتوحة'
      }
      this.dynamicdescription = {
        en: this.description.en + ' - Open Data',
        ar: this.description.ar + ' - البيانات المفتوحة'
      }

    } else if (targetCategory.includes('escalate') || targetCategory.includes('complaint')) {
      targetCategory = 'escalate';
      this.dynamicTitle = {
        en: this.pageName.en + ' - Complaint Escalation',
        ar: this.pageName.ar + ' - تصعيد الشكاوى'
      }
      this.dynamicdescription = {
        en: this.description.en + ' - Complaint Escalation',
        ar: this.description.ar + ' - تصعيد الشكاوى'
      }
    } else if (targetCategory.includes('service')) {
      targetCategory = 'services';
      this.dynamicTitle = {
        en: this.pageName.en + ' - Services',
        ar: this.pageName.ar + ' - الخدمات'
      }
      this.dynamicdescription = {
        en: this.description.en + ' - Services',
        ar: this.description.ar + ' - الخدمات'
      }
    } else if (targetCategory.includes('visit') || targetCategory.includes('meeting')) {
      targetCategory = 'visit';
      this.dynamicTitle = {
        en: this.pageName.en + ' - Visit President',
        ar: this.pageName.ar + ' - مقابلة معالي الرئيس'

      },
        this.dynamicdescription = {
          en: this.description.en + ' - Visit President',
          ar: this.description.ar + ' - مقابلة معالي الرئيس'
        }
    }

    const tabIndex = this.tabsLicense.findIndex(tab => tab.value === targetCategory);

    if (tabIndex !== -1) {
      this.tabsLicense.forEach(tab => tab.isActive = false);
      this.tabsLicense[tabIndex].isActive = true;
      this.currentTab = tabIndex;
      this.selectedCategory = this.tabsLicense[tabIndex].value;
      this.selectedId = null;
      console.log('Active tab set to:', this.tabsLicense[tabIndex].titleEn);
    }
    this.metaService.setMetaTags(
      this.dynamicTitle,
      this.dynamicdescription,
      this.keywords,
      this.language
    );
    console.log("title" + this.dynamicTitle[this.language])
    console.log("description" + this.dynamicdescription[this.language])
  }

  toggleAccordion(itemId: number) {
    this.selectedId = this.selectedId == itemId ? null : itemId;
  }

  changeTab(index: number, tabs: any) {
    tabs.forEach((tab: any) => {
      tab.isActive = false;
    });

    tabs[index].isActive = true;
    this.currentTab = index;
    this.selectedCategory = tabs[index].value;
    this.selectedId = null;

  }

  get filteredFaqs(): IFAQ[] {
    let faqs = this.faqs;

    // Filter by category first
    if (this.selectedCategory !== 'all') {
      faqs = faqs.filter(faq => faq.category === this.selectedCategory);
    }

    // Then filter by search term
    if (this.searchTerm.trim()) {
      const searchLower = this.searchTerm.toLowerCase().trim();
      faqs = faqs.filter(faq => {
        const question = this.language === 'ar' ? faq.question.ar : faq.question.en;
        const answer = this.language === 'ar' ? faq.answer.ar : faq.answer.en;

        // Remove HTML tags from answer for searching
        const cleanAnswer = answer.replace(/<[^>]*>/g, '');

        return question.toLowerCase().includes(searchLower) ||
          cleanAnswer.toLowerCase().includes(searchLower);
      });
    }

    return faqs;
  }

  navigateToCategory(category: string): void {
    this.setActiveTab(category);
  }

  onSearch() {
    // Reset selected accordion item when searching
    this.selectedId = null;
  }

  clearSearch() {
    this.form.get('search')?.setValue('');
    this.searchTerm = '';
    this.selectedId = null;
  }

  get searchPlaceholder(): string {
    return this.language === 'ar' ? 'بحث في الأسئلة الشائعة...' : 'Search in FAQ...';
  }

  highlightSearchTerm(text: string, searchTerm: string): string {
    if (!searchTerm || !searchTerm.trim()) {
      return text;
    }

    const searchRegex = new RegExp(`(${searchTerm.trim()})`, 'gi');
    return text.replace(searchRegex, '<mark class="text-[var(--dga-black-text-color)] bg-[#fcf3bd] px-1 rounded">$1</mark>');
  }

  getPopularSearchTerms(): string[] {
    if (this.language === 'ar') {
      return [
        'شكوى',           // complaint - الأكثر تكراراً في البيانات
        'تصعيد',          // escalation - فئة كاملة مخصصة له
        'معلومات',        // information - متكرر في open-data
        'طلب',            // request - متكرر في عدة أسئلة
        'مقدم الخدمة',     // service provider - متكرر كثيراً
        'الهيئة',         // authority - في كل الأسئلة تقريباً
        'حاسبة',          // calculator - خدمة منفصلة
        'جودة المياه',     // water quality - فئة منفصلة
        'مقابلة',         // meeting - فئة الزيارات
      ];
    } else {
      return [
        'complaint',        // الأكثر تكراراً
        'escalation',       // فئة كاملة
        'information',      // متكرر في open-data
        'request',          // متكرر في عدة أسئلة
        'service provider', // متكرر كثيراً
        'authority',        // في كل الأسئلة تقريباً
        'calculator',       // خدمة منفصلة
        'water quality',    // فئة منفصلة
        'meeting',          // فئة الزيارات
      ];
    }
  }
}