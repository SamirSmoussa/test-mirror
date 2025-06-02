import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { Observable, of } from 'rxjs';
import { environment } from '../../../../environments/environment';

export interface NewsItem {
  id: number;
  shortTitle: string;
  shortTitleAr: string;
  title: string;
  titleAr: string;
  imageUrl: string;
  contentImageUrl: string;
  location: string;
  dateEn: string;
  date: string;
  readTime: string;
  content: string;
  contentAr: string;
}

@Injectable({
  providedIn: 'root',
})
export class NewsService {
  en = $localize`:@@en:en`;
  private apiUrl = `https://e-services-api.swa.gov.sa/api/news`;


  private newsItems: NewsItem[] = [
    {
      id: 3,
      shortTitle: 'H.E. President of SWA Appreciates Kingdom’s Leadership, Highlights Water Sector Progress',
      shortTitleAr: 'العبدالكريم يشكر القيادة لتحويل التحلية لهيئة المياه',
      title:
        'H.E. President of SWA, Appreciates the Kingdom’s Leadership, Emphasizes a Remarkable Leap for the Future of the Water Sector',
      titleAr:
        'معالي العبدالكريم يشكر القيادة على تحويل "التحلية" إلى الهيئة السعودية للمياه',
      imageUrl: '../../assets/images/news/Governor.webp',
      location:
        this.en == 'ar'
          ? 'الرياض - المملكة العربية السعودية'
          : 'Riyadh - Saudi Arabia',
      dateEn: 'May 7, 2024',
      date: this.en == 'ar' ? 'مايو 7, 2024' : 'May 7, 2024',
      readTime: this.en == 'ar' ? 'دقيقتان للقراءة' : '2 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-1-image.webp',
      content: `<p>H. E. Eng. Abdullah bin Ibrahim Al-Abdulkarim, the President of the Saudi Water Authority, expressed his gratitude and appreciation to the Custodian of the Two Holy Mosques, King Salman bin Abdulaziz Al Saud, and H. R. H. Crown Prince, Mohammed bin Salman, for the approval of the Cabinet to transform the Saline Water Conversion Corporation (SWCC) into the Saudi Water Authority (SWA) and the approval of its regulatory arrangements.</p>
            </br>
            <p>He stated that "The Cabinet's approval to regulate SWA represents a significant step towards developing the water system in the Kingdom and enhancing its effectiveness to ensure water security, as well as maximizing its developmental and economic roles." He noted that this approval marks a qualitative leap in a journey spanning fifty years, culminating the continuous care provided to the water sector in the Kingdom by the wise leadership. He emphasized that this transformation clearly reflects their support for developing the water sector, benefiting from the capabilities of SWA and its previous global leadership in innovation, development, industrial localization, and patents under its previous name.</p>
            </br>
            <p>He further added in a statement to the Saudi Press Agency that SWA will build on previous global successes and records, including the Kingdom's ranking as the top producer of desalinated water by 11.5 million cubic meters, the development of production and strategic storage systems, and many significant achievements in the water sector locally and globally. SWA will move to a new stage of advancement and prosperity, relying on its highly efficient expertise, continuous passion for excellence, innovation, and contributing to realizing Saudi Vision goals in sustainability, quality of life, and economic diversification.</p>
            </br>
            <p>Additionally, Al-Abdulkarim highlighted that the future roles of the SWA will focus on maximizing its supervisory and strategic role in regulating and overseeing the water sector. This includes studying and approving the cost and price structures associated with providing services in the Kingdom, regulating commercial agreements with entities related to the water sector, managing water security, conducting a comprehensive assessment of the readiness and reliability of infrastructure, and supervising natural resource assets and strategic reserves.</p>
            </br>
            <p>He concluded his statement by affirming that the Saudi Water Authority will contribute to completing the development of the water sector to continue its global leadership and enhance it by encouraging innovation in the water sector, supporting research and studies in its areas of specialization, as well as representing the Kingdom in relevant international entities and organizations.</p>
            `,
      contentAr: `
            <p>رفع معالي رئيس الهيئة السعودية للمياه المهندس عبدالله بن إبراهيم العبدالكريم شكره وتقديره لمقام خادم الحرمين الشريفين الملك سلمان بن عبدالعزيز آل سعود، وسمو ولي عهده الأمين - حفظهما الله - بمناسبة صدور قرار مجلس الوزراء بالموافقة على تحويل المؤسسة العامة لتحلية المياه المالحة إلى الهيئة السعودية للمياه، والموافقة على ترتيباتها التنظيمية.</p>
            </br>
            <p>وقال معاليه "إنّ موافقة مجلس الوزراء على هذا التحوّل يمثل خطوة مهمة لمواصلة منظومة المياه في المملكة تطورها، وتعزيز فاعليتها لضمان الأمن المائي، وتعظيم دورها التنموي والاقتصادي"، مشيراً إلى أن هذا القرار يمثل نقلة نوعية في مسيرة المؤسسة العامة لتحلية المياه المالحة الممتدة منذ تأسيسها قبل خمسين عامًا، وتتوج الرعاية المستمرة التي حظي بها قطاع المياه في المملكة من القيادة الرشيدة، كون هذا التحول يعدُّ استمراراً لدعمها قطاع المياه، والاستفادة من الأصول والمقدرات والابتكارات والخبرات المعرفية والبشرية الحالية.</p>
            </br>
            <p>وأضاف معاليه إلى أن الهيئة ستكون امتدادًا لما تحقق من نجاحات عالمية وأرقام قياسية، تمثلت في ريادة المملكة عالمياً في إنتاج المياه المحلاة وصل إلى 11.5 مليون متر مكعب، وتطوير منظومات الإنتاج والخزن الاستراتيجي، مستندةً إلى ما تملكه من خبرات ذات كفاءات عالية، وشغف مستمر للإنجاز والتميّز والابتكار، لتساهم في مواكبة رؤية السعودية 2030، وتحقيق أهدافها في الاستدامة، وجودة الحياة، وتنوع الاقتصاد الوطني.</p>
            </br>
            <p>مضيفاً أن الهيئة السعودية للمياه، ستركز على تعظيم دورها الاستراتيجي في تنظيم وتطوير قطاع المياه، والتخطيط والمراقبة لتكامل وكفاءة سلاسل إمداد المياه، وإعداد تقييم شامل لجاهزية البنية التحتية، وكفاءة الخزن الاستراتيجي، والمصادر البديلة، بالاستفادة من مبادرات توطين الأبحاث، وامتلاك التقنيات، وتشجيع الابتكار، وخلق مزيد من فرص العمل، منوهاً بمساعي توحيد المعايير الهندسية بما يواءم متطلبات القطاعات الهندسية لتحقيق مستوى متقدم من الأداء المهني ورفع كفاءة الأداء.</p>
            </br>
            <p>وأشار معاليه إلى أن الهيئة ستعزز استراتيجيات التنظيم والتطوير لتزيد من مساهمة قطاع المياه في المملكة في التنمية الاقتصادية، ويعزز مكانتها كقائد لحلول المياه على المستوى العالمي، عبر تعظيم مشاركة القطاع الخاص، وتعزيز دوره في التوطين وزيادة مساهمته في الناتج المحلي الوطني.</p>
            </br>
            <p>وختم معالي رئيس الهيئة السعودية للمياه المهندس عبدالله العبدالكريم تصريحه بالتأكيد على أن الهيئة ستساهم في استكمال ريادة قطاع المياه بالمملكة، وتعزيز المعارف والتقنيات وتمكين القدرات والكفاءات والموارد المحلية، وتعزيز مساهمتها في إدارة رشيدة وعادلة للموارد المائية والبيئية، لتحقيق مستهدفات رؤية السعودية 2030.</p>
                        `,
    },

    {
      id: 2,
      shortTitle: 'H.E. MEWA Minister',
      shortTitleAr: 'الوزير "الفضلي"',
      title:
        'H.E. MEWA Minister Hails Cabinet Approval to Transform SWCC into the Saudi Water Authority',
      titleAr:
        'معالي الوزير "الفضلي" يُثمّن موافقة مجلس الوزراء على تحويل "التحلية" إلى الهيئة السعودية للمياه',
      // imageUrl: '../../assets/images/news/Minister.webp',
      imageUrl: '../../assets/images/news/minister-news-5.webp',
      location:
        this.en == 'ar'
          ? 'الرياض - المملكة العربية السعودية'
          : 'Riyadh - Saudi Arabia',
      dateEn: 'May 7, 2024',
      date: this.en == 'ar' ? 'مايو 7, 2024' : 'May 7, 2024',
      readTime: this.en == 'ar' ? 'دقيقتان للقراءة' : '2 mins Read Time',
      // contentImageUrl: '../../assets/images/news/minister-large.webp',
      contentImageUrl: '../../assets/images/news/minister-news-large-4.webp',
      content: `
            <p>Engineer Abdulrahman bin Abdulmohsen Al-Fadli, the Minister of Environment, Water, and Agriculture, applauded the commitment and support of the wise leadership towards developing the water sector in the Kingdom. He explained that the approval of the Cabinet to transform the Saline Water Conversion Corporation (SWCC) into the Saudi Water Authority (SWA) contributes to enhancing water security and developing the water system to achieve the targets of the National Water Strategy and the aspirations of Saudi Vision 2030.</p>
            </br>
            <p>Al-Fadli pointed out, in a statement to the Saudi Press Agency (SPA), that under the support and empowerment of the government of the Custodian of the Two Holy Mosques, the establishment of SWA represents a pivotal step leading to assuming strategic roles to enhance water management. This includes setting plans, policies, and regulations related to it, contributing to affirming the Kingdom's leading position globally in water security fields.</p>
            </br>
            <p>He further clarified that the upcoming phase will witness the restructuring of the water system in the Kingdom, enhancing work development and productivity. The authority will work on formulating and developing policies, plans, programs, and initiatives related to the water sector, in addition to setting necessary regulations and requirements for issuing licenses related to its areas of specialization.</p>
            </br>
            <p>Al-Fadli extended his appreciation to the Custodian of the Two Holy Mosques, King Salman bin Abdulaziz Al Saud, and to H. R. H Crown Prince Mohamed bin Salman, Prime Minister, for their attention and care for the water sector in the Kingdom. He also appreciated their efforts in ensuring water security for citizens, residents, and future generations.</p>
                    `,

      contentAr: `
            <p>رفع معالي المهندس عبدالرحمن بن عبدالمحسن الفضلي، وزير البيئة والمياه والزراعة، رئيس مجلس إدارة الهيئة السعودية للمياه أسمى آيات الشكر والعرفان إلى مقام خادم الحرمين الشريفين الملك سلمان بن عبدالعزيز، وصاحب السمو الملكي الأمير محمد بن سلمان بن عبدالعزيز ولي العهد رئيس مجلس الوزراء بمناسبة موافقة مجلس الوزراء على تحويل المؤسسة العامة لتحلية المياه المالحة إلى هيئة بمسمى (الهيئة السعودية للمياه)، واعتماد الترتيبات التنظيمية لها.</p>
            </br>
            <p>وأوضح معاليه أن موافقة مجلس الوزراء على تحويل المؤسسة العامة لتحلية المياه المالحة إلى الهيئة السعودية للمياه، تأتي في سياق الرعاية والاهتمام الذي تحظى به منظومة المياه من مقام خادم الحرمين الشريفين وسمو ولي عهده الأمين - حفظهما الله - مشيراً إلى المكتسبات التي تحققت في هذا المجال خلال الفترة الماضية.</p>
            </br>
            <p>مضيفاً معاليه أن هذا القرار يعزز الجهود الحثيثة الرامية إلى تطوير قطاع المياه على نحو يمكَّنه من مواصلة ريادته، والاستفادة من قدرات المؤسسة وما حققته في مجالات البحث والابتكار والتطوير وتوطين الصناعات وبراءات الاختراع؛ للانتقال إلى مرحلة أكثر تركيزاً وجدوى في سبيل استدامة أمن المياه وموثوقيته، بتقنيات آمنة وإمكانيات كبيرة وجهود بحثية تواكب متطلبات التنمية، وتعزز الدور الاقتصادي للمملكة ورؤيتها الطموحة، وذلك من خلال دعم جهود الهيئة السعودية للمياه، وتمكينها من تنظيم الأعمال والخدمات المتعلقة بأنشطة المياه والرقابة عليها وتطوير أساليبها؛ بما يُسهم في تحقيق أهداف الاستراتيجية الوطنية للمياه، ومستهدفات رؤية المملكة 2030.</p>
            </br>
            <p>وأشار معاليه إلى أنه ووفقاً للتنظيم الجديد فإن الهيئة السعودية للمياه تضطلع بأدوار استراتيجية وتنظيمية وتنفيذية تتمثل في قيادة تطبيق البرامج الاستراتيجية ووضع الضوابط والاشتراطات اللازمة، لما تصدره من تراخيص ذات صلة بالأنشطة المرتبطة بمجالات اختصاصها، فضلاً عن تطوير وتوحيد المعايير الفنية والهندسية المتعلقة بالأنشطة المرتبطة بمجالات المياه، والتحقق من مواءمتها مع معايير وسياسات المحتوى المحلي والاستدامة.</p>
            </br>
            <p>إضافةً إلى قيام الهيئة بإدارة عملية تخطيط سلسلة إمداد المياه في المملكة، ورفع التقارير والتوصيات والحلول الاستراتيجية والفنية للأداء العام لقطاع المياه، وتوطين الصناعة والخدمات المتصلة بالأنشطة المرتبطة بالقطاع، ورفع نسبة المحتوى المحلي، وتمثيل المملكة في الهيئات والمنظمات الدولية ذوات العلاقة مما سيسهم في تطوير قطاع المياه ليواصل ريادته على كافة المستويات.</p>
            </br>
            <p>وختم الفضلي تصريحه بالشكر لله تعالى ثم للقيادة الحكيمة على ما توليه من عناية وحرص في سبيل تقديم أفضل الخدمات للمواطنين في كافة أرجاء المملكة، سائلاً الله تعالى العون والتوفيق لجميع العاملين في القطاع.</p>
                        `,
    },
    {
      id: 1,
      shortTitle: 'Cabinet',
      shortTitleAr: 'مجلس الوزراء',
      title:
        'Saudi Cabinet Transforms Saline Water Conversion Corporation into the Saudi Water Authority',
      titleAr:
        'مجلس الوزراء: تحويل المؤسسة العامة لتحلية المياه المالحة إلى هيئة بمسمى "الهيئة السعودية للمياه"',
      // imageUrl: '../../assets/images/news/King.webp',
      imageUrl: '../../assets/images/news/king-news-4.webp',
      location:
        this.en == 'ar'
          ? 'الرياض - المملكة العربية السعودية'
          : 'Riyadh - Saudi Arabia',
      dateEn: 'May 7, 2024',
      date: this.en == 'ar' ? 'مايو 7, 2024' : 'May 7, 2024',
      readTime: this.en == 'ar' ? '4 دقائق للقراءة' : '4 mins Read Time',
      // contentImageUrl: '../../assets/images/news/king-large.webp',
      contentImageUrl: '../../assets/images/news/king-news-large-4.webp',
      content: `
            <p>The Saudi Cabinet, chaired by King Salman bin Abdulaziz Al Saud, has approved the transformation of the Saline Water Conversion Corporation (SWCC) into the Saudi Water Authority (SWA), along with the adoption of its organizational frameworks.</p>
            </br>
            <p>The Cabinet's approval aims to enhance and sustain water security in Saudi Arabia through the support and empowerment of SWA to facilitate its oversight over water-related activities, optimizing regulations, service management, and methodological development. This will further contribute to the sustainability of water resources and the achievement of the National Water Strategy, aligning with the objectives of Saudi Vision 2030.</p>
            </br>
            <p>Under the new regulations, SWA will be responsible for several crucial strategic roles. It will develop and refine policies, plans, programs, and initiatives related to the water sector, set the necessary standards and regulations for licensing related to its areas of jurisdiction, and unify the technical and engineering standards of the water sector to ensure compliance with local content and sustainability standards.</p>
            </br>
            <p>Furthermore, the Authority is tasked with managing the strategic planning of the Kingdom's water supply, elevating reports, recommendations, and strategic solutions to improve the overall performance of the water sector. It will also focus on localizing the industry and services related to water activities, increasing the percentage of local content.</p>
            </br>
            <p>H.E. Eng. Abdulrahman bin Abdulmohsen Al Fadley, Minister of Environment, Water, and Agriculture and Chairman of SWA, expressed his profound gratitude to The Custodian of the Two Holy Mosques, King Salman bin Abdulaziz Al Saud, and HRH Mohamed bin Salman, Crown Prince and Prime Minister, upon the Cabinet’s approval of the transformation of SWCC into the Saudi Water Authority, along with the adoption of its organizational frameworks.</p>
            </br>
            <p>He stated that the Cabinet's approval reflects the significant care the water sector receives from The Custodian of the Two Holy Mosques, King Salman bin Abdulaziz Al Saud, and HRH Mohamed bin Salman, Crown Prince and Prime Minister, highlighting the recent achievements of the sector.</p>
            </br>
            <p>Al Fadley added that this decision supports the ongoing efforts to develop the water sector, allowing it to maintain its leadership and utilizing SWCC’s capabilities in research, innovation, development, localization, and patents to advance towards a more focused, sustainable, and reliable water security. This includes implementing safe technologies and substantial research efforts that align with the Kingdom’s development needs while enhancing its economic role and ambitious vision through supporting the efforts of the Saudi Water Authority and enabling it to organize, monitor, and develop the water sector in a way that contributes to achieving the objectives of the National Water Strategy and the goals of the Saudi Vision 2030.</p>
            </br>
            <p>Additionally, Al Fadley outlined that under the new regulations, the Saudi Water Authority will play strategic, regulatory, and executive roles, focusing on applying strategic programs, developing necessary regulations and standards for the issued licenses, and ensuring the technical and engineering standards of water-related activities meet the local content and sustainability policies.</p>
            </br>
            <p>SWA will also manage planning the Saudi water supply chain, submitting reports, recommendations, and strategic and technical solutions for the overall performance of the water sector while localizing the water industry, raising the percentage of local content, and representing the Kingdom in relevant international bodies and organizations, which will contribute to the development of the water sector so that it continues its leadership at all levels.</p>
            </br>
            <p>Concluding his statement, Al Fadley thanked the state’s leadership for their diligent care in providing top-notch services to the citizens throughout the Kingdom, asking God for success for the entire workforce of the water sector.</p>
            </br>
            <p>On the other side, H.E. Eng. Abdullah bin Ibrahim Al Abdulkarim, President of the Saudi Water Authority, highlighted the significance of the Cabinet's approval to transform SWCC into the Saudi Water Authority, marking a pivotal step for the ongoing development of the Saudi water sector and the efforts towards achieving water security. This transformation, he noted, signifies a substantial shift in the long-standing institution, established over 50 years ago, and reflects the continuous support and guidance from the Kingdom's leadership to benefit from its current assets, capabilities, innovations, and human expertise.</p>
            </br>
            <p>Al Abdulkarim added that SWA would extend the Kingdom's global success and records with its global leadership in desalinated water production at 11.5 million cubic meters daily. He stated that the Authority would continue to build on this success by relying on its highly qualified expertise and constant passion for achievement, excellence, and innovation to contribute to keeping pace with Saudi Vision 2030 and achieving its goals in sustainability, quality of life, and diversification of the national economy.</p>
            </br>
            <p>Al Abdulkarim emphasized that SWA will focus on maximizing its strategic role in regulating and developing the water sector, improving the integration and efficiency of the water supply chain, assessing infrastructure readiness, and enhancing strategic storage and alternative sources. He added that this will be built on the initiatives to localize research, develop technologies, and encourage innovation to create more job opportunities, highlighting the efforts to unify engineering standards and requirements to raise professional performance and efficiency.</p>
            </br>
            <p>Moreover, Al Abdulkarim noted that SWA would enhance regulatory and development strategies to elevate the water sector's contribution to Saudi economic development, reinforcing its position as a global leader in water solutions. This involves increasing private sector participation, enhancing its role in localization, and boosting its contribution to the national GDP.</p>
            </br>
            <p>In conclusion, Al Abdulkarim reaffirmed SWA’s commitment to advancing the leadership of the water sector in the Kingdom, enhancing knowledge and technology, enabling capabilities and local resources, and contributing to the attentive and diligent management of water and environmental resources to achieve the objectives of Saudi Vision 2030.</p>
                                    `,

      contentAr: `
            <p>وافق مجلس الوزراء في جلسته المنعقدة اليوم الثلاثاء برئاسة <strong>خادم الحرمين الشريفين الملك سلمان بن عبدالعزيز آل سعود -يحفظه الله-</strong> على تحويل المؤسسة العامة لتحلية المياه المالحة إلى هيئة بمسمى (الهيئة السعودية للمياه) واعتماد الترتيبات التنظيمية لها.</p>
            </br>
            <p>وتأتي موافقة مجلس الوزراء بهدف تعزيز واستدامة الأمن المائي للمملكة، من خلال دعم جهود الهيئة السعودية للمياه وتمكينها من تنظيم الأعمال والخدمات المتعلقة بأنشطة المياه والرقابة عليها وتطوير أساليبها؛ بما يُسهم في تعزيز الاستدامة وتحقيق أهداف الاستراتيجية الوطنية للمياه ، وفقًا لتطلعات رؤية السعودية 2030، من خلال الإشراف على منظومة المياه.</p>
            </br>
            <p>ووفقًا للتنظيم الجديد فإن الهيئة السعودية للمياه تضطلع بأدوار استراتيجية مهمة تتمثل في وضع وتطوير السياسات والخطط والبرامج والمبادرات ذات الصلة بقطاع المياه، والضوابط والاشتراطات اللازمة، لما تصدره من تراخيص ذات صلة بالأنشطة المرتبطة بمجالات اختصاصها، فضلاً عن تطوير وتوحيد المعايير الفنية والهندسية المتعلقة بالأنشطة المرتبطة بمجالات المياه، والتحقق من مواءمتها مع معايير وسياسات المحتوى المحلي والاستدامة.</p>
            </br>
            <p>كما تقوم الهيئة بإدارة عملية تخطيط سلسة إمداد المياه في المملكة، ورفع التقارير والتوصيات والحلول الاستراتيجية والفنية للأداء العام لقطاع المياه، وتوطين الصناعة والخدمات المتصلة بالأنشطة المرتبطة بالقطاع ورفع نسبة المحتوى المحلي فيها.</p>
            </br>
            <p>ورفع معالي المهندس عبدالرحمن بن عبدالمحسن الفضلي، وزير البيئة والمياه والزراعة، رئيس مجلس إدارة الهيئة السعودية للمياه أسمى آيات الشكر والعرفان إلى مقام خادم الحرمين الشريفين الملك سلمان بن عبدالعزيز، وصاحب السمو الملكي الأمير محمد بن سلمان بن عبدالعزيز ولي العهد رئيس مجلس الوزراء بمناسبة موافقة مجلس الوزراء على تحويل المؤسسة العامة لتحلية المياه المالحة إلى هيئة بمسمى (الهيئة السعودية للمياه)، واعتماد الترتيبات التنظيمية لها.</p>
            </br>
            <p>وأوضح معاليه أن موافقة مجلس الوزراء على تحويل المؤسسة العامة لتحلية المياه المالحة إلى الهيئة السعودية للمياه، تأتي في سياق الرعاية والاهتمام الذي تحظى به منظومة المياه من مقام خادم الحرمين الشريفين وسمو ولي عهده الأمين - حفظهما الله - مشيراً إلى  المكتسبات التي تحققت في هذا المجال خلال الفترة الماضية.</p>
            </br>
            <p>مضيفاً معاليه أن هذا القرار يعزز الجهود الحثيثة الرامية إلى تطوير قطاع المياه على نحو يمكَّنه من مواصلة ريادته، والاستفادة من قدرات المؤسسة وما حققته في مجالات البحث والابتكار والتطوير وتوطين الصناعات وبراءات الاختراع؛ للانتقال إلى مرحلة أكثر تركيزاً وجدوى في سبيل استدامة أمن المياه وموثوقيته، بتقنيات آمنة وإمكانيات كبيرة وجهود بحثية تواكب متطلبات التنمية، وتعزز الدور الاقتصادي للمملكة ورؤيتها الطموحة، وذلك من خلال دعم جهود الهيئة السعودية للمياه، وتمكينها من تنظيم الأعمال والخدمات المتعلقة بأنشطة المياه والرقابة عليها وتطوير أساليبها؛ بما يُسهم في تحقيق أهداف الاستراتيجية الوطنية للمياه، ومستهدفات رؤية المملكة 2030.</p>
            </br>
            <p>وأشار معاليه إلى أنه ووفقاً للتنظيم الجديد فإن الهيئة السعودية للمياه تضطلع بأدوار استراتيجية وتنظيمية وتنفيذية تتمثل في قيادة تطبيق البرامج الاستراتيجية ووضع الضوابط والاشتراطات اللازمة، لما تصدره من تراخيص ذات صلة بالأنشطة المرتبطة بمجالات اختصاصها، فضلاً عن تطوير وتوحيد المعايير الفنية والهندسية المتعلقة بالأنشطة المرتبطة بمجالات المياه، والتحقق من مواءمتها مع معايير وسياسات المحتوى المحلي والاستدامة.</p>
            </br>
            <p>إضافةً إلى قيام الهيئة بإدارة عملية تخطيط سلسلة إمداد المياه في المملكة، ورفع التقارير والتوصيات والحلول الاستراتيجية والفنية للأداء العام لقطاع المياه، وتوطين الصناعة والخدمات المتصلة بالأنشطة المرتبطة بالقطاع، ورفع نسبة المحتوى المحلي، وتمثيل المملكة في الهيئات والمنظمات الدولية ذوات العلاقة مما سيسهم في تطوير قطاع المياه ليواصل ريادته على كافة المستويات.</p>
            </br>
            <p>وختم الفضلي تصريحه بالشكر لله تعالى ثم للقيادة الحكيمة على ما توليه من عناية وحرص في سبيل تقديم أفضل الخدمات للمواطنين في كافة أرجاء المملكة، سائلاً الله تعالى العون والتوفيق لجميع العاملين في القطاع.</p>
            </br>
            <p>من جانبه قال معالي رئيس الهيئة السعودية للمياه المهندس عبدالله بن إبراهيم العبدالكريم إنّ موافقة مجلس الوزراء على هذا التحوّل يمثل خطوة مهمة لمواصلة منظومة المياه في المملكة تطورها، وتعزيز فاعليتها لضمان الأمن المائي، وتعظيم دورها التنموي والاقتصادي"، مشيراً إلى أن هذا القرار يمثل نقلة نوعية في مسيرة المؤسسة العامة لتحلية المياه المالحة الممتدة منذ تأسيسها قبل خمسين عامًا، وتتوج الرعاية المستمرة التي حظي بها قطاع المياه في المملكة من القيادة الرشيدة، كون هذا التحول يعدُّ استمراراً لدعمها قطاع المياه، والاستفادة من الأصول والمقدرات والابتكارات والخبرات المعرفية والبشرية الحالية.</p>
            </br>
            <p>وأضاف معاليه إلى أن الهيئة ستكون امتدادًا لما تحقق من نجاحات عالمية وأرقام قياسية، تمثلت في ريادة المملكة عالمياً في إنتاج المياه المحلاة وصل إلى 11.5 مليون متر مكعب، وتطوير منظومات الإنتاج والخزن الاستراتيجي، مستندةً إلى ما تملكه من خبرات ذات كفاءات عالية، وشغف مستمر للإنجاز والتميّز والابتكار، لتساهم في مواكبة رؤية السعودية 2030، وتحقيق أهدافها في الاستدامة، وجودة الحياة، وتنوع الاقتصاد الوطني.</p>
            </br>
            <p>مضيفاً أن الهيئة السعودية للمياه، ستركز على تعظيم دورها الاستراتيجي في تنظيم وتطوير قطاع المياه، والتخطيط والمراقبة لتكامل وكفاءة سلاسل إمداد المياه، وإعداد تقييم شامل لجاهزية البنية التحتية، وكفاءة الخزن الاستراتيجي، والمصادر البديلة، بالاستفادة من مبادرات توطين الأبحاث، وامتلاك التقنيات، وتشجيع الابتكار، وخلق مزيد من فرص العمل، منوهاً بمساهي توحيد المعايير الهندسية بما يواءم متطلبات القطاعات الهندسية لتحقيق مستوى متقدم من الأداء المهني ورفع كفاءة الأداء.</p>
            </br>
            <p>وأشار معاليه إلى أن الهيئة ستعزز استراتيجيات التنظيم والتطوير لتزيد من مساهمة قطاع المياه في المملكة في التنمية الاقتصادية، ويعزز مكانتها كقائد لحلول المياه على المستوى العالمي، عبر تعظيم مشاركة القطاع الخاص، وتعزيز دوره في التوطين وزيادة مساهمته في الناتج المحلي الوطني.</p>
            </br>
            <p>وختم معالي رئيس الهيئة السعودية للمياه المهندس عبدالله العبدالكريم تصريحه بالتأكيد على أن الهيئة ستساهم في استكمال ريادة قطاع المياه بالمملكة، وتعزيز المعارف والتقنيات وتمكين القدرات والكفاءات والموارد المحلية، وتعزيز مساهمتها في إدارة رشيدة وعادلة للموارد المائية والبيئية، لتحقيق مستهدفات رؤية السعودية 2030.</p>
            `,
    },
    {
      id: 4,
      shortTitle: 'Inspection by H.E. President of SWA',
      shortTitleAr: 'معالي رئيس الهيئة',
      title:
        'H.E. President of SWA Inspects Water Sector Plans and Preparations for Hajj Season',
      titleAr:
        'معالي رئيس الهيئة السعودية للمياه يتفقد خطط واستعدادات قطاع المياه لموسم الحج',
      imageUrl: '../../assets/images/news/news4-1.webp',
      location:
        this.en == 'ar'
          ? 'مكة المكرمة - المملكة العربية السعودية'
          : 'Makkah - Saudi Arabia',
      dateEn: 'May 27, 2024',
      date: this.en == 'ar' ? 'مايو 27, 2024' : 'May 27, 2024',
      readTime: this.en == 'ar' ? 'دقيقتان للقراءة' : '2 mins Read Time',
      contentImageUrl: '../../assets/images/news/news4-1.webp',
      content: `
            <p>In line with ensuring the readiness of the environmental, water, and agricultural systems and services provided to the pilgrims, and continuing the inspection tours of H.E. Minister of Environment, Water, and Agriculture, Eng. Abdul Rahman bin Abdul Mohsen Al-Fadhli, H.E. President of the Saudi Water Authority, Eng. Abdullah bin Ibrahim Al-Abdulkarim, inspected the operational readiness of the water system in production, transportation, storage, and distribution to serve the pilgrims in the Hajj season of 1445 AH. He conducted field visits to water service projects and operational plans in the Makkah region and the holy sites, reviewing their plans, preparations, and operational readiness to meet water demands and improve services during the Hajj season. He visited the operational areas in the holy sites and Makkah.</p>
            </br>
            <p>During his tour today (Sunday), he inspected the progress of operational works, project readiness, and workers' preparedness. It is expected that this year's Hajj season will witness an increase in daily production capacities available for the Makkah region within the operational plan, enhancing the ability to meet additional supply demands when needed, and employing smart solutions and advanced technologies to improve service quality for pilgrims and workers during the Hajj season. </p>
            </br>
            <p>He reviewed the readiness of strategic and operational water storage systems in the region, transportation systems, and supply chains. Concluding his tour, he confirmed the readiness of the Kingdom's water system for this year's Hajj season according to its prepared plans, and the complete readiness of the sector and its workers to serve the pilgrims of the Holy Mosque, making every effort to ensure the sustainability and reliability of water supply, God willing.</p>
            </br>
            <p>He added that this inspection tour came as part of the water system's keenness in the Kingdom to contribute to serving the pilgrims, under the supervision and follow-up of H.E. Minister of Environment, Water, and Agriculture, Eng. Abdul Rahman bin Abdul Mohsen Al-Fadhli, and to enhance the integration of all efforts of governmental and private water sectors to improve service quality and delivery, in compliance with the wise leadership's directives - may God preserve them - to make all efforts to serve the pilgrims of the Holy Mosque and achieve Saudi Vision 2030 in ensuring pilgrims perform their rituals with peace and ease.</p>
            <div class="pt-5">
            <div class="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:grid-rows-2 sm:gap-x-6 lg:gap-6">
            <div class="group relative overflow-hidden rounded-lg sm:row-span-2 transition-all duration-300 ease-in-out hover:scale-105">
                <img src="../../assets/images/news/news4-2.webp" alt="image" class="h-full w-full object-cover object-center " />
                <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                <div class="absolute inset-0 flex items-end p-6">
                <div>
                    <h3 class="font-semibold text-white">
                    <a target="_blank" href="../../assets/images/news/news4-2.webp">
                        <span class="absolute inset-0"></span>
                    </a>
                    </h3>
                    <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                </div>
                </div>
            </div>
            <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                <img src="../../assets/images/news/news4-3.webp" alt="image" class="h-full w-full object-cover object-center " />
                <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                <div class="absolute inset-0 flex items-end p-6">
                <div>
                    <h3 class="font-semibold text-white">
                    <a href="#">
                        <span class="absolute inset-0"></span>
                    </a>
                    </h3>
                    <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                </div>
                </div>
            </div>
            <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                <img src="../../assets/images/news/news4-4.webp" alt="image" class="h-full w-full object-cover object-center  " />
                <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                <div class="absolute inset-0 flex items-end p-6">
                <div>
                    <h3 class="font-semibold text-white">
                    <a href="#">
                        <span class="absolute inset-0"></span>
                    </a>
                    </h3>
                    <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                </div>
                </div>
            </div>
            </div>
        </div>            `,
      contentAr: `
            <p>في إطار الوقوف على جاهزية منظومة البيئة والمياه والزراعة والخدمات المقدمة لضيوف الرحمن، وامتدادا للجولات التفقدية لمعالي وزير البيئة والمياه والزراعة المهندس عبد الرحمن بن عبد المحسن الفضلي، تفقد معالي رئيس الهيئة السعودية للمياه المهندس عبدالله بن إبراهيم العبدالكريم مستوى استعدادات منظومة المياه التشغيلية في الإنتاج والنقل والخزن والتوزيع لخدمة ضيوف الرحمن في موسم حج 1445هـ، ووقف ميدانيًا على المشاريع والخطط التشغيلية لخدمات المياه في منطقة مكة المكرمة والمشاعر المقدسة، واطلع على خططها واستعداداتها وجاهزيتها التشغيلية لمواكبة الاحتياج المائي والارتقاء بالخدمات في موسم الحج، وزار منطقة الأعمال في المشاعر المقدسة ومكة المكرمة.</p>
            </br>
            <p>ووقف خلال جولته اليوم (الأحد) على سير الأعمال التشغيلية وجاهزية المشاريع والعاملين، حيث يتوقع أن يشهد موسم حج هذا العام زيادة قدرات الإنتاج اليومية المتاحة لمنطقة مكة المكرمة خلال الخطة التشغيلية، وتعزيز قدرة تلبية الإمداد الإضافي عند الاحتياج أو الطلب، وتوظيف الحلول الذكية والتقنيات المتقدمة لتحسين جودة الخدمات للحجاج والعاملين في موسم الحج. </p>
            </br>
            <p>واطلع معاليه على جاهزية منظومات الخزن المائي الاستراتيجي والتشغيلي في المنطقة، ومنظومات النقل وسلاسل الإمداد. مؤكداً في ختام جولته، جاهزية منظومة المياه في المملكة لموسم حج هذا العام وفق خططها المعدة لها، واكتمال استعدادات القطاع والعاملين به لخدمة حجاج بيت الله الحرام، وبذل أقصى الجهود لضمان استدامة وموثوقية الإمداد المائي بإذن الله .</p>
            </br>
            <p>مضيفاً  أن هذه الجولة التفقدية جاءت انطلاقاً من حرص منظومة المياه في المملكة للمساهمة في خدمة ضيوف الرحمن، بإشراف ومتابعة من معالي وزير البيئة والمياه والزراعة المهندس عبد الرحمن بن عبد المحسن الفضلي، وتعزيزاً لتكامل كافة جهود قطاعات المياه الحكومية والخاصة للارتقاء بجودة الخدمات وإيصالها، إنفاذًا لتوجيهات القيادة الرشيدة -يحفظها الله- ببذل كافة الجهود لخدمة حجاج بيت الله الحرام، وتحقيق رؤية السعودية في ضمان أداء ضيوف الرحمن مناسكهم بطمأنينة ويسر.</p>
            <div class="py-5">
                <div class="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:grid-rows-2 sm:gap-x-6 lg:gap-6">
                <div class="group relative overflow-hidden rounded-lg sm:row-span-2 transition-all duration-300 ease-in-out hover:scale-105">
                    <img src="../../assets/images/news/news4-2.webp" alt="image" class="h-full w-full object-cover object-center " />
                    <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                    <div class="absolute inset-0 flex items-end p-6">
                    <div>
                        <h3 class="font-semibold text-white">
                        <a target="_blank" href="../../assets/images/news/news4-2.webp">
                            <span class="absolute inset-0"></span>
                        </a>
                        </h3>
                        <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                    </div>
                    </div>
                </div>
                <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                    <img src="../../assets/images/news/news4-3.webp" alt="image" class="h-full w-full object-cover object-center " />
                    <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                    <div class="absolute inset-0 flex items-end p-6">
                    <div>
                        <h3 class="font-semibold text-white">
                        <a href="#">
                            <span class="absolute inset-0"></span>
                        </a>
                        </h3>
                        <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                    </div>
                    </div>
                </div>
                <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                    <img src="../../assets/images/news/news4-4.webp" alt="image" class="h-full w-full object-cover object-center  " />
                    <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                    <div class="absolute inset-0 flex items-end p-6">
                    <div>
                        <h3 class="font-semibold text-white">
                        <a href="#">
                            <span class="absolute inset-0"></span>
                        </a>
                        </h3>
                        <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                    </div>
                    </div>
                </div>
                </div>
            </div>

            `,
    },
    {
      id: 5,
      shortTitle: 'Innovators Hackathon',
      shortTitleAr: 'هاكاثون مبتكرون',
      title:
        '293 Innovators Compete in "Mubtakeron" Hackathon to Find Creative Solutions in the Water Sector',
      titleAr:
        '293 مبتكراً تنافسوا في هاكاثون "مبتكرون" لإيجاد حلول إبداعية في قطاع المياه',
      imageUrl: '../../assets/images/news/news5-1.webp',
      location:
        this.en == 'ar'
          ? 'الرياض - المملكة العربية السعودية'
          : 'Riyadh - Saudi Arabia',
      dateEn: 'May 30, 2024',
      date: this.en == 'ar' ? 'مايو 30, 2024' : 'May 30, 2024',
      readTime: this.en == 'ar' ? 'دقيقتان للقراءة' : '2 mins Read Time',
      contentImageUrl: '../../assets/images/news/news5-1.webp',
      content: `
                <p>The Saudi Water Authority organized the "Mubtakeron" Hackathon from May 27 to 29, with 293 competitors representing 65 teams competing over three days in 5 different tracks to find creative solutions for developing the water sector in the Kingdom, enhancing its leadership and capabilities in facing global challenges.</p>
                </br>
                <p>The hackathon, which was launched under the title "SWA thon" in Riyadh, concluded after intense competition among innovators who presented approximately 5,500 creative ideas and 65 innovations within five practical tracks. These tracks included harnessing the Fourth Industrial Revolution and utilizing advanced technologies such as artificial intelligence and the Internet of Things, enhancing the experience of the beneficiaries of the Authority's services, operational excellence which includes achieving and maintaining operational excellence by improving the quality of the Authority's products and processes and simplifying work procedures, enhancing environmental solutions and sustainability by focusing on developing possible ideas and solutions to create an integrated and sustainable work environment in the Authority, in addition to the track of creating an innovation culture which focuses on building and developing creative initiatives and practices in the Authority.</p>
                </br>
                <p>The hackathon supports the Authority's goals in adopting creative talents, driving them towards innovation and entrepreneurship, creating a motivating success environment that encourages creativity in innovating pioneering technical projects, achieving a high level of professional performance, and raising performance efficiency, in line with the Authority's strategic role in organizing and developing the water sector and enhancing the Kingdom's global leadership.</p>
                <div class="py-5">
                    <div class="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:grid-rows-2 sm:gap-x-6 lg:gap-6">
                        <div class="group relative overflow-hidden rounded-lg sm:row-span-2 transition-all duration-300 ease-in-out hover:scale-105">
                            <img src="../../assets/images/news/news5-2.webp" alt="image" class="h-full w-full object-cover object-center" />
                            <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                            <div class="absolute inset-0 flex items-end p-6">
                                <div>
                                    <h3 class="font-semibold text-white">
                                        <a target="_blank" href="../../assets/images/news/news5-2.webp">
                                            <span class="absolute inset-0"></span>
                                        </a>
                                    </h3>
                                    <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                </div>
                            </div>
                        </div>
                        <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                            <img src="../../assets/images/news/news5-3.webp" alt="image" class="h-full w-full object-cover object-center" />
                            <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                            <div class="absolute inset-0 flex items-end p-6">
                                <div>
                                    <h3 class="font-semibold text-white">
                                        <a href="#">
                                            <span class="absolute inset-0"></span>
                                        </a>
                                    </h3>
                                    <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                </div>
                            </div>
                        </div>
                        <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                            <img src="../../assets/images/news/news5-4.webp" alt="image" class="h-full w-full object-cover object-center" />
                            <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                            <div class="absolute inset-0 flex items-end p-6">
                                <div>
                                    <h3 class="font-semibold text-white">
                                        <a href="#">
                                            <span class="absolute inset-0"></span>
                                        </a>
                                    </h3>
                                    <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                `,
      contentAr: `
            <p>نظمت الهيئة السعودية للمياه فعالية هاكاثون "مبتكرون" خلال الفترة من 27 إلى 29 مايو  الجاري، بمشاركة 293 متنافساً مثّلوا 65 فريقًا تنافسوا على مدار ثلاثة أيام في 5 مسارات مختلفة، لإيجاد الحلول الإبداعية لتطوير قطاع المياه في المملكة، وتعزيز ريادته وقدراته في مواجهات التحديات العالمية.</p>
            </br>
            <p>واختتم الهاكاثون فعالياته التي انطلقت بعنوان "SWA thon" في مدينة الرياض، بعد منافسة محمومة بين المبتكرين الذين استعرضوا ما يقارب 5500 فكرة إبداعية و65 ابتكارًا، ضمن المسارات العملية الخمسة، التي شملت تسخير الثورة الصناعية الرابعة والاستفادة من التقنيات المتقدمة مثل الذكاء الاصطناعي وانترنت الأشياء، وتعزيز تجربة المستفيد من خدمات الهيئة، والتميز التشغيلي الذي يتضمن تحقيق التميز التشغيلي والمحافظة عليه عن طريق تحسين جودة منتجات وعمليات الهيئة وتبسيط إجراءات العمل ، وتعزيز الحلول البيئية والاستدامة بالتركيز على تطوير الأفكار والحلول الممكنة لخلق بيئة عمل متكاملة ومستدامة في الهيئة، بالإضافة لمسار خلق ثقافة الابتكار والذي يركز على بناء وتطوير المبادرات والممارسات الإبداعية في الهيئة.</p>
            </br>
            <p>ويدعم  الهاكثون أهداف الهيئة في تبني الكوادر المبدعة ودفعها نحو الابتكار وريادة الأعمال، وخلق بيئة نجاح محفزة تشجع على الإبداع في ابتكار مشروعات ريادية تقنية، وتحقيق مستوى متقدم من الأداء المهني، ورفع كفاءة الأداء، بما يواكب دور الهيئة الاستراتيجي في تنظيم وتطوير قطاع المياه وتعزيز ريادة المملكة العالمية.</p>
            <div class="py-5">
                <div class="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:grid-rows-2 sm:gap-x-6 lg:gap-6">
                    <div class="group relative overflow-hidden rounded-lg sm:row-span-2 transition-all duration-300 ease-in-out hover:scale-105">
                        <img src="../../assets/images/news/news5-2.webp" alt="image" class="h-full w-full object-cover object-center" />
                        <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                        <div class="absolute inset-0 flex items-end p-6">
                            <div>
                                <h3 class="font-semibold text-white">
                                    <a target="_blank" href="../../assets/images/news/news5-2.webp">
                                        <span class="absolute inset-0"></span>
                                    </a>
                                </h3>
                                <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                            </div>
                        </div>
                    </div>
                    <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                        <img src="../../assets/images/news/news5-3.webp" alt="image" class="h-full w-full object-cover object-center" />
                        <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                        <div class="absolute inset-0 flex items-end p-6">
                            <div>
                                <h3 class="font-semibold text-white">
                                    <a href="#">
                                        <span class="absolute inset-0"></span>
                                    </a>
                                </h3>
                                <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                            </div>
                        </div>
                    </div>
                    <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                        <img src="../../assets/images/news/news5-4.webp" alt="image" class="h-full w-full object-cover object-center" />
                        <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                        <div class="absolute inset-0 flex items-end p-6">
                            <div>
                                <h3 class="font-semibold text-white">
                                    <a href="#">
                                        <span class="absolute inset-0"></span>
                                    </a>
                                </h3>
                                <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            `,
    },
    {
      id: 6,
      shortTitle: 'Tarwiyah Preparations',
      shortTitleAr: 'استعدادات موسم الحج',
      title:
        'Saudi Water Agencies Announce Full Readiness of Supply Systems for Hajj Season, Themed “Tarwiyah”',
      titleAr:
        'منظومة المياه تنهي استعداداتها لإمداد مكة المكرمة والمشاعر المقدسة بالمياه خلال موسم الحج تحت شعار "تروية"',
      imageUrl: '../../assets/images/news/news-6-small.webp',
      location:
        this.en == 'ar'
          ? 'مكة المكرمة - المملكة العربية السعودية'
          : 'Makkah - Saudi Arabia',
      dateEn: 'June 5, 2024',
      date: this.en == 'ar' ? 'يونيو 5, 2024' : 'June 5, 2024',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-6-2.webp',
      content: `
                <p>The Saudi Water Authority (SWA) has confirmed the readiness of the operational water system for the upcoming Hajj season for this year (1445/2024), including production, transmission, storage, and distribution, to meet the water demand and enhance water services. These efforts are in line with the guidance of the Saudi leadership to support pilgrims at the Holy Kaaba and fulfill the goals of Saudi Vision 2030 for seamless pilgrimage rituals.</p>
                </br>
                <p>SWA has increased the production capacity of desalinated water to more than 3.6 million cubic meters per day this year, through efforts exerted via its operational arm (Water Desalination) and the production systems of the Saudi Water Partnership Company and its partners in the private sector.</p>
                </br>
                <p>The Water Transmission and Technologies Company (WTTCO) has completed its operational readiness to supply the Makkah region with a daily supply capacity of up to 1.3 million cubic meters. This follows the initiation of operations in Al Maghmas reservoirs, which have a design capacity of over a million cubic meters, and the enhancement of pumping stations to operate at 125% of their designed limits. Moreover, operational storage levels have been raised to 98% of the design capacity, and effective business continuity plans are in place to ensure a high-quality and reliable water supply for the pilgrims.</p>
                </br>
                <p>Similarly, the National Water Company (NWC) is ready to execute its operational plan by supplying the required water amounts for distribution and pumping to Makkah and the holy sites during the Hajj season. Operational and strategic storage capacities are set to surpass 3.2 million cubic meters, with a daily average pumping volume exceeding 750,000 cubic meters, peaking at over a million cubic meters per day on Arafat Day and during Eid al-Adha.</p>
                </br>
                <p>The water system has enhanced capacities, readiness, and the performance of all operational aspects in production, transmission, storage, and distribution, under the guidance of the Saudi Water Authority and oversight of the Minister of Environment, Water, and Agriculture. These actions are part of pre-established strategies to fulfill the anticipated water demand, incorporating recent projects like the Shoaiba 5 Plant, which introduces a new production system capable of producing 600,000 cubic meters daily using RO technology.</p>
                </br>
                <p>Moreover, initiatives and projects have been executed to enhance the water supply through primary pipelines in Makkah and the holy sites, which will greatly improve services for pilgrims and reinforce the production, transmission, distribution, and strategic storage systems, ensuring the sustainability and reliability of water supply, with divine assistance.</p>
            `,
      contentAr: `
                <p>أكدت الهيئة السعودية للمياه, اكتمال جاهزية منظومة المياه التشغيلية في الإنتاج والنقل والخزن والتوزيع، لمواكبة الاحتياج المائي والارتقاء -بمشيئة الله تعالى- بالخدمات خلال موسم حج هذا العام 1445هـ، إنفاذاً لتوجيهات القيادة الرشيدة -حفظها الله- ببذل كل الجهود لخدمة حجاج بيت الله الحرام، وتحقيق مستهدفات رؤية المملكة 2030 لضمان أداء ضيوف الرحمن مناسكهم بكل طمأنينة ويسر.</p>
                </br>
                <p>وأكدت الهيئة رفع الطاقة الإنتاجية للمياه المحلاة لأكثر من 3.6 ملايين متر مكعب من المياه يومياً هذا العام، من خلال الجهود المبذولة عبر ذراعها التشغيلي المرحلي (تحلية المياه) ، ومنظومات الإنتاج في الشركة السعودية لشراكات المياه وشركائها في القطاع الخاص.</p>
                </br>
                <p>وأكملت شركة نقل وتقنيات المياه جاهزيتها التشغيلية لإمداد منطقة مكة المكرمة بقدرات إمداد تصل إلى 1.3 مليون متر مكعب يومياً؛ بعد دخول خزانات المغمس بكامل طاقتها التي تتجاوز قدرة خزنها التصميمية أكثر من مليون متر مكعب، وزيادة كفاءة محطات الضخ إلى ما يعادل 125% من سعة الضخ التصميمية، بجانب رفع كميات الخزن التشغيلي إلى ما يعادل 98% من سعة الخزن التصميمية، وتطبيق خطط استمرارية الأعمال بكفاءة عالية، لتلبية احتياجات حجاج بيت الله الحرام من المياه بأعلى جودة وموثوقية.</p>
                </br>
                <p>كما أتمت شركة المياه الوطنية استعداداتها لتنفيذ خطتها التشغيلية بتوفير كميات المياه اللازمة لتوزيعها وضخها إلى مكة المكرمة والمشاعر المقدسة في موسم الحج، بكميات خزن تشغيلي وإستراتيجي يتجاوز 3.2 ملايين متر مكعب، وبمتوسط كميات ضخ يومي يتجاوز 750 ألف متر مكعب يومياً، وضخ كميات تصل إلى أكثر من مليون متر مكعب يومياً في يوم عرفة، وأيام عيد الأضحى المبارك.</p>
                </br>
                <p>يُشار إلى أن منظومة المياه بقيادة الهيئة السعودية للمياه وبإشراف ومتابعة معالي وزير البيئة والمياه والزراعة، عملت على زيادة القدرات ورفع جاهزية وإسهام جميع مكوناتها التشغيلية في الإنتاج والنقل والخزن والتوزيع، وفق خططها المعدّة مسبقًا لمواكبة الطلب المتوقع على المياه، وذلك عبر الاستفادة من مشاريعها التنموية الجديدة التي نفذتها أخيراً، منها مشروع "الشعيبة 5" الذي يقوم على إنشاء منظومة إنتاج جديدة بسعة 600 ألف متر مكعب يومياً بتقنية التناضح العكسي.بالإضافة إلى مشاريع تدعيم الكميات بالخطوط الرئيسية في مكة المكرمة والمشاعر المقدسة والتي سيكون لها الأثر الكبير في رفع مستوى الخدمات المقدمة لضيوف الرحمن وتعزيز منظومات الإنتاج والنقل والتوزيع والخزن الاستراتيجي، بما يضمن استدامة وموثوقية الإمداد المائي بإذن الله.</p>
            `,
    },
    {
      id: 7,
      shortTitle: 'First Water Pump for Mecca Region During Hajj',
      shortTitleAr: 'تشغيل المضخة الأولى لمكة مع بدء موسم حج 1445',
      title:
        'First Water Pump For Mecca Region Launched To Support Supply During Hajj Season',
      titleAr: 'تشغيل المضخة الأولى لمحافظات منطقة مكة مع بدء موسم حج 1445هـ',
      imageUrl: '../../assets/images/news/news-7.webp',
      location:
        this.en == 'ar'
          ? 'الرياض - المملكة العربية السعودية'
          : 'Riyadh - Saudi Arabia',
      dateEn: 'June 8, 2024',
      date: this.en == 'ar' ? 'يونيو 8, 2024' : 'June 8, 2024',
      readTime: this.en == 'ar' ? '2 دقائق للقراءة' : '2 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-7.webp',
      content: `
                <p>The Saudi Water Authority (SWA) has overseen the successful initiation of the first pump at the second water pumping station in Al-Jumum governorate. The operation was led by the Water Transmission and Technologies Co. (WTTCO) and marked the start of the Hajj season 1445H.</p>
                </br>
                <p>This project is part of the "Rabigh-Jeddah-Mecca" water transmission system with an investment of over 4 billion SAR and a pipeline length of about 650 km.</p>
                </br>
                <p>The project aims to provide a reliable water supply to the areas in the Mecca region, in line with the objectives of Saudi Vision 2030.</p>
                </br>
                <p>WTTCO later confirmed its operational readiness to supply the Mecca region with up to 1.3 million cubic meters of water on a daily basis. This comes after the Al-Maghamis tanks reached their full operational capacity, surpassing the intended storage of over one million cubic meters, and the pumping stations improved efficiency to 125% of their design capacity.</p>
                </br>
                <p>Furthermore, storage levels have been raised to 98% of the design capacity, and high-efficiency plans are in place to ensure quality and reliable water supply for the pilgrims.</p>
                </br>
                <p>SWA has confirmed that the water system is ready for production, transmission, storage, and distribution operations to meet the expected water needs and improve services during this year's Hajj season.</p>
            `,
      contentAr: `
                <p>قامت الهيئة السعودية للمياه بالإشراف على تشغيل شركة نقل وتقنيات المياه للمضخة الأولى بمحطة الضخ الثانية بمحافظة الجموم، مع بدء موسم الحج 1445هـ، ضمن مشروع نظام نقل مياه "رابغ - جدة - مكة" وذلك بقيمة تفوق 4 مليارات ريال، وبإجمالي أطوال أنابيب نحو 650 كم.</p>
                </br>
                <p>ويأتي ذلك لضمان إمداد المياه للمحافظات والمراكز التابعة لمنطقة مكة المكرمة، ولتحقيق رؤية المملكة 2030؛ وفقاً لوكالة أنباء السعودية "واس"، اليوم السبت.</p>
                </br>
                <p>وأكملت شركة نقل وتقنيات المياه في وقت لاحق جاهزيتها التشغيلية لإمداد منطقة مكة المكرمة بقدرات إمداد تصل إلى 1.3 مليون متر مكعب يومياً؛ بعد دخول خزانات المغمس بكامل طاقتها التي تتجاوز قدرة خزنها التصميمية أكثر من مليون متر مكعب، وزيادة كفاءة محطات الضخ إلى ما يعادل 125 بالمائة من سعة الضخ التصميمية، بجانب رفع كميات الخزن التشغيلي إلى ما يعادل 98 بالمائة من سعة الخزن التصميمية، وتطبيق خطط استمرارية الأعمال بكفاءة عالية، لتلبية احتياجات حجاج بيت الله الحرام من المياه بأعلى جودة وموثوقية.</p>
                </br>
                <p>وأكدت الهيئة السعودية للمياه اكتمال جاهزية منظومة المياه التشغيلية في الإنتاج والنقل والخزن والتوزيع، لمواكبة الاحتياج المائي والارتقاء بالخدمات خلال موسم حج هذا العام 1445هـ.</p>
            `,
    },
    {
      id: 8,
      shortTitle: 'SWA Netherlands Tour',
      shortTitleAr: 'جولة الهيئة في هولندا',
      title:
        'SWA Concludes A Strategic Collaboration and Innovation Tour To the Netherlands',
      titleAr:
        'الهيئة السعودية للمياه تزور هولندا وتجتمع بنخبة من الجهات والمبتكرين لتطوير منظومة المياه في المملكة',
      imageUrl: '../../assets/images/news/news-8-1.webp',
      location:
        this.en == 'ar'
          ? 'الرياض - المملكة العربية السعودية'
          : 'Riyadh - Saudi Arabia',
      dateEn: 'June 9, 2024',
      date: this.en == 'ar' ? 'يونيو 9, 2024' : 'June 9, 2024',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-8-2.webp',
      content: `
                <p>The Saudi Water Authority (SWA), led by H.E. Eng. Abdullah bin Ibrahim Al Abdulkarim, concluded its tour in the Netherlands from June 5 to 6, 2024, to explore collaboration opportunities in water sector research, and discuss the global water transformation enabling sustainable growth.</p>
                </br>
                <p>SWA met with the Union of Water Boards to discover the Dutch experience in water sector management and discuss exchanging expertise and experiences in this field. SWA also engaged with the Deltaris Institute, known for hydraulic designs and data modeling in water management, to explore optimal strategic methods to enhance the sector's infrastructure.</p>
                </br>
                <p>Discussions included cooperation in research and development and exchanging expertise in innovative water management technologies with Delft University of Technology (TU Delft).</p>
                </br>
                <p>The tour included a visit to the Port of Rotterdam, Europe's largest green energy hub, where SWA explored opportunities to utilize green hydrogen solutions in the Kingdom's water sector and discussed possibilities for collaboration with DOT Company in renewable energy.</p>
                </br>
                <p>H.E. The President and SWA's personnel were briefed on the latest logistics technologies in the water and energy industries, as well as programs supporting entrepreneurship and innovation.</p>
                </br>
                <p>During a special meeting in the Netherlands, H.E. The President also discussed cooperation prospects in AI applications for Saudi Arabia's water sector with executive directors, innovators, and researchers.</p>
                </br>
                <p>The meeting covered topics such as leveraging innovations for digital water sector management, leading technologies for energy-efficient water supply chains, financial management, and innovative water service solutions to enhance the efficiency of the Kingdom's water system.</p>
                </br>
                <p>The visit also included tours and discussions with the Wetsus Center, specialized in environmental sustainability for water management; EWT, a Dutch wind energy technology developer and provider; the University of Twente and its research institute MESA+, specialized in water studies and research; and NX Filtration, known for purifying fresh water membranes and technology.</p>
                <div class="py-5">
                    <div class="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:grid-rows-2 sm:gap-x-6 lg:gap-6">
                        <div class="group relative overflow-hidden rounded-lg sm:row-span-2 transition-all duration-300 ease-in-out hover:scale-105">
                            <img src="../../assets/images/news/news-8-2.webp" alt="image" class="h-full w-full object-cover object-center" />
                            <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                            <div class="absolute inset-0 flex items-end p-6">
                                <div>
                                    <h3 class="font-semibold text-white">
                                        <a target="_blank" href="../../assets/images/news/news-8-2.webp">
                                            <span class="absolute inset-0"></span>
                                        </a>
                                    </h3>
                                    <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                </div>
                            </div>
                        </div>
                        <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                            <img src="../../assets/images/news/news-8-3.webp" alt="image" class="h-full w-full object-cover object-center" />
                            <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                            <div class="absolute inset-0 flex items-end p-6">
                                <div>
                                    <h3 class="font-semibold text-white">
                                        <a href="#">
                                            <span class="absolute inset-0"></span>
                                        </a>
                                    </h3>
                                    <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                </div>
                            </div>
                        </div>
                        <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                            <img src="../../assets/images/news/news-8-4.webp" alt="image" class="h-full w-full object-cover object-center" />
                            <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                            <div class="absolute inset-0 flex items-end p-6">
                                <div>
                                    <h3 class="font-semibold text-white">
                                        <a href="#">
                                            <span class="absolute inset-0"></span>
                                        </a>
                                    </h3>
                                    <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `,
      contentAr: `
                <p>اختتمت الهيئة السعودية للمياه برئاسة معالي المهندس عبدالله بن إبراهيم العبدالكريم جولتها في مملكة هولندا، في الفترة من 5 إلى 6 يونيو 2024 جرى خلالها استكشاف فرص التعاون والشراكات والتبادل البحثي والعلمي في مجال المياه مع عدة جهات ومراكز متخصصة، ومناقشة التحولات التي يشهدها هذا القطاع الحيوي على مستوى العالم، وسبل تحسينه وتطويره لتحقيق أهداف النمو والاستدامة.</p>
                </br>
                <p>واطلعت الهيئة خلال اجتماعها مع مع اتحاد مجالس المياه، على التجربة الهولندية في إدارة قطاع المياه، وناقشت إمكانية تبادل الخبرات والتجارب في هذا المجال.</p>
                </br>
                <p>كما بحثت مع معهد دلتاريس المتخصص في التصاميم الهيدروليكية ونمذجة البيانات في إدارة المياه، الأساليب الاستراتيجية المُثلى لتعزيز البنية التحتية للقطاع.</p>
                </br>
                <p>‏‎‏‎وناقشت آفاق التعاون في البحث والتطوير، وتبادل الخبرات في مجال التقنيات المبتكرة في إدارة قطاع المياه مع جامعة TU دلفت التقنية.</p>
                </br>
                <p>وشملت الجولة زيارة ميناء روتردام (أكبر مركز للطاقة الخضراء في أوروبا) وبحثت "الهيئة" فرص الاستفادة من حلول الهيدروجين الأخضر في قطاع المياه بالمملكة، كما بحثت سُبل التعاون مع شركة DOT في مجال الطاقة المتجددة.</p>
                </br>
                <p>واطلع معالي الرئيس ومنسوبو الهيئة على أحدث التقنيات اللوجستية ذات العلاقة بصناعة المياه والطاقة، وكذلك البرامج المفعلة لدعم ريادة الأعمال والابتكار والاستفادة منها.</p>
                </br>
                <p>من جانبه، ناقش معالي رئيس الهيئة خلال اجتماعه مع المديرين التنفيذيين والمبتكرين والباحثين آفاق التعاون في مجالات الذكاء الاصطناعي في قطاع المياه بالمملكة.</p>
                </br>
                <p>وتطرق اللقاء جملة من المواضيع على أساس التعاون المتبادل، منها تسخير‏‎ الابتكارات في تعزيز الإدارة الرقمية لقطاع المياه وخدماته في المملكة، والتقنيات الرائدة في تعزيز كفاءة الطاقة في سلاسل إمداد المياه، والإدارة المالية لقطاع المياه، والنماذج المبتكرة في حلول خدمات المياه لتعزيز الكفاءة لمنظومة المياه بالمملكة</p>
                </br>
                <p>وتضمنت الزيارة جولات ونقاشات مع  مركز ويتسوس المتخصص في الاستدامة البيئية لإدارة المياه، وشركة EWT الهولندية المتخصصة في مجال طاقة الرياح، وجامعة توينتي والمعهد البحثي التابع لها MESA+، المتخصصين في دراسات وأبحاث المياه، وشركة  NX Filtration المتخصصة في تقنيات أغشية تنقية المياه العذبة.</p>
                </br>
                <p>‏‎‏‎ناقشت الهيئة خلال زيارة لأكبر مركز بحثي في أوروبا لتقنية النانو، آفاق التعاون المعرفي والبحثي، وسُبل التعاون في مجالات التقنيات النانوية.</p>
                <div class="py-5">
                    <div class="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:grid-rows-2 sm:gap-x-6 lg:gap-6">
                        <div class="group relative overflow-hidden rounded-lg sm:row-span-2 transition-all duration-300 ease-in-out hover:scale-105">
                            <img src="../../assets/images/news/news-8-2.webp" alt="image" class="h-full w-full object-cover object-center" />
                            <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                            <div class="absolute inset-0 flex items-end p-6">
                                <div>
                                    <h3 class="font-semibold text-white">
                                        <a target="_blank" href="../../assets/images/news/news-8-2.webp">
                                            <span class="absolute inset-0"></span>
                                        </a>
                                    </h3>
                                    <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                </div>
                            </div>
                        </div>
                        <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                            <img src="../../assets/images/news/news-8-3.webp" alt="image" class="h-full w-full object-cover object-center" />
                            <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                            <div class="absolute inset-0 flex items-end p-6">
                                <div>
                                    <h3 class="font-semibold text-white">
                                        <a href="../../assets/images/news/news-8-3.webp">
                                            <span class="absolute inset-0"></span>
                                        </a>
                                    </h3>
                                    <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                </div>
                            </div>
                        </div>
                        <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                            <img src="../../assets/images/news/news-8-4.webp" alt="image" class="h-full w-full object-cover object-center" />
                            <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                            <div class="absolute inset-0 flex items-end p-6">
                                <div>
                                    <h3 class="font-semibold text-white">
                                        <a href="../../assets/images/news/news-8-4.webp">
                                            <span class="absolute inset-0"></span>
                                        </a>
                                    </h3>
                                    <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `,
    },
    {
      id: 9,
      shortTitle: 'One Billion Liters Pumped',
      shortTitleAr: 'ضخ مليار لتر من المياه',
      title:
        'One Billion Liters of Water Pumped into Mecca Region on Day of Tarwiyah',
      titleAr:
        'الهيئة السعودية للمياه تعلن عن ضخ ما يقارب مليار لتر من المياه في مكة المكرمة والمشاعر المقدسة في يوم التروية',
      imageUrl:
        this.en == 'ar'
          ? '../../assets/images/news/news-9 1.webp'
          : '../../assets/images/news/news-9 1en.webp',
      location:
        this.en == 'ar'
          ? 'مكة المكرمة - المملكة العربية السعودية'
          : 'Mecca - Saudi Arabia',
      dateEn: 'June 15, 2024',
      date: this.en == 'ar' ? 'يونيو 15, 2024' : 'June 15, 2024',
      readTime: this.en == 'ar' ? '2 دقائق للقراءة' : '2 mins Read Time',
      contentImageUrl:
        this.en == 'ar'
          ? '../../assets/images/news/news-9 2.webp'
          : '../../assets/images/news/news-9 2en.webp',
      content: `
                <p>The Saudi Water Authority (SWA) announced that about one billion liters of fresh water were pumped into Mecca and the Holy Sites during the Day of Tarwiyah, June 13th, as part of its operational plan to provide a secure and sustainable supply of water for pilgrims during Hajj season 1445 AH.</p>
                </br>
                <p>SWA is tirelessly working to meet the water supply needs during Hajj season and is ready to increase the supply even further for peak demand events like the Day of Arafah, Eid al-Adha, and the Days of Tashriq.</p>
                </br>
                <p>The entire water system is consistently ensuring the reliability of the water supply around the clock through trained teams and capabilities deployed in Mecca and the Holy Sites.</p>
            `,
      contentAr: `
                <p>أعلنت الهيئة السعودية للمياه عن ضخ ما يقارب مليار لتر من المياه في مكة المكرمة والمشاعر المقدسة خلال يوم التروية، في إطار خطتها التشغيلية لتأمين الإمداد لضيوف الرحمن وكافة المستفيدين في موسم الحج.</p>
                </br>
                <p>وتواصل «الهيئة» جهودها بتسخير كافة قدراتها وإمكاناتها وجهودها في الحج، وتستعد لمواكبة الاحتياج المائي ليوم عرفة وعيد الأضحى وأيام التشريق، بعدما أعلنت جاهزيتها برفع الإمداد إلى مستويات قياسية عن العام الماضي.</p>
                </br>
                <p>كما تواصل قطاعات منظومة المياه جهودها لضمان وموثوقية الإمداد على مدار الساعة وبشكل مستمر عبر فرقها وطواقمها وإمكاناتها في المشاعر المقدسة.</p>
            `,
    },
    {
      id: 10,
      shortTitle: 'Eid Al-Adha Greetings',
      shortTitleAr: 'تهنئة عيد الأضحى',
      title:
        'President of SWA Extends Eid Al-Adha Greetings to the Custodian of the Two Holy Mosques and HRH Crown Prince',
      titleAr:
        'رئيس الهيئة السعودية للمياه يرفع التهنئة لخادم الحرمين الشريفين وسمو ولي العهد بمناسبة عيد الأضحى المبارك',
      imageUrl: '../../assets/images/news/news-10.webp',
      location:
        this.en == 'ar'
          ? 'مكة المكرمة - المملكة العربية السعودية'
          : 'Mecca - Saudi Arabia',
      dateEn: 'June 16, 2024',
      date: this.en == 'ar' ? 'يونيو 16, 2024' : 'June 16, 2024',
      readTime: this.en == 'ar' ? '4 دقائق للقراءة' : '4 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-10.webp',
      content: `
                <p>H.E. President of the Saudi Water Authority (SWA), Eng. Abdullah bin Ibrahim Al-Abdulkarim, has extended his greetings to the Custodian of the Two Holy Mosques, King Salman bin Abdulaziz Al Saud, and to HRH Prince Mohammed bin Salman bin Abdulaziz, Crown Prince and Prime Minister on the occasion of Eid al-Adha.</p>
                </br>
                <p>Al-Abdulkarim prayed for their health and well-being, and success, prosperity, and security of the Kingdom and the Saudi people under their wise leadership and innovative vision known for consistent innovation across every aspect of life. He also blessed the efforts made by the state agencies, under the guidance and leadership of the Custodian of the Two Holy Mosques and HRH Crown Prince to serve the pilgrims and ensure a successful Hajj season with ease and tranquility.</p>
                </br>
                <p>Al-Abdulkarim highlighted the diligent work of the Kingdom's water system to meet the demand and ensure a sufficient supply in Mecca and the Holy Sites. This involved improving production capacity, maintaining strategic water storage systems, and managing transmission and supply chains to meet the higher demand during Hajj season.</p>
                </br>
                <p>He detailed the collaborative efforts of the water system agencies in creating and executing early preparedness plans for this year's Hajj. This was supported and guided by Eng. Abdulrahman Abdulmohsen AlFadley, Minister of Environment, Water, and Agriculture, with cooperation between the public and private water sector to offer high-quality service to the pilgrims, following the leadership's directives for their comfort, security, and ease during their rituals.</p>
                </br>
                <p>H.E. President of SWA highlighted the sectors' efforts to ensure the security and safety of the water supply by continuously pumping water around the clock during the Hajj season to the holy sites and the Mecca region with utmost reliability and efficiency. The supply capacity was also set to pump more water if needed, based on pre-established plans.</p>
                </br>
                <p>Al-Abdulkarim praised the substantial efforts in the holy sites and Mecca region by the employees and specialized workforce during the Hajj season. He congratulated them on serving the pilgrims and contributing to the success of this year's Hajj season with their dedication and commitment, praying for Allah to accept the pilgrims' Hajj and the workers' efforts, as well as for their safe return to their countries.</p>
            `,
      contentAr: `
                <p>رفع معالي رئيس الهيئة السعودية للمياه المهندس عبدالله بن إبراهيم العبدالكريم، التهنئة لمقام خادم الحرمين الشريفين الملك سلمان بن عبدالعزيز آل سعود، ولصاحب السمو الملكي الأمير محمد بن سلمان بن عبدالعزيز ولي العهد رئيس مجلس الوزراء  - يحفظهما الله - بمناسبة عيد الأضحى المبارك، سائلا الله - عز وجل - أن يمنَّ عليهما بموفور الصحة والعافية والسداد، وأن يديم على المملكة وشعبها الرخاء والازدهار والأمن في ظل قيادتها الحكيمة ورؤيتها الطموحة وريادتها المتجددة في مختلف المجالات وعلى كافة الأصعدة، وأن يبارك الجهود التي تبذلها الدولة بكافة أجهزتها وكفاءاتها، بتوجيهات وقيادة خادم الحرمين الشريفين وسمو ولي عهده -رعاهما الله- لخدمة ضيوف الرحمن وإنجاح موسم الحج بكل يسر وطمأنينة.</p>
                </br>
                <p>مشيراً إلى العمل الدؤوب والمتكامل الذي تقدمه منظومة المياه في المملكة، لتلبية الاحتياج وضمان الإمداد في مكة المكرمة والمشاعر المقدسة، والمتمثل في زيادة القدرات الإنتاجية ومواكبة أنظمة تخزين المياه الاستراتيجية والتشغيلية وأنظمة النقل وسلاسل التوريد للطلب المتزايد خلال موسم الحج.</p>
                </br>
                <p>موضحاً تكامل جهود قطاعات منظومة المياه في رسم خطط الاستعداد المبكر لحج هذا العام وتنفيذها،  بدعم وتوجيه معالي وزير البيئة والمياه والزراعة المهندس عبدالرحمن الفضلي، والتعاون بين قطاعي المياه الحكومي والخاص لخدمة حجاج بيت الله الحرام، بأعلى جودة، امتثالاً لتوجيهات القيادة الرشيدة ببذل كافة الجهود وتسخير الإمكانات لراحة وأمن وسهولة أداء الحجاج مناسكهم بيسر وطمأنينة.</p>
                </br>
                <p>لافتاً إلى جهود القطاعات في ضمان أمن وسلامة الإمداد عبر الضخ المتواصل من المياه وعلى مدار الساعة طيلة موسم الحج إلى المشاعر المقدسة ومنطقة المكرمة بكل موثوقية وكفاءة، وجاهزية قدرة الإمداد لضخ المزيد في حال الاحتياج الإضافي انطلاقاً من الخطط المعدة مسبقاً.</p>
                </br>
                <p>مشيداً بالجهود الميدانية الكبيرة المبذولة على أرض المشاعر المقدسة ومنطقة مكة المكرمة ومواقع قطاعات المنظومة من قبل الطواقم والفرق والبعثات العاملة في موسم الحج، مقدماً لهم التهنئة على شرف خدمة ضيوف الرحمن، وعلى إسهاماتهم في إنجاح موسم حج هذا العام بجهودهم وتفانيهم.</p>
                </br>
                <p>داعياً الله أن يتقبل من الحجاج حجهم، ومن العاملين عملهم، وأن يردهم سالمين غانمين.</p>
            `,
    },
    {
      id: 11,
      shortTitle: 'Hajj Media Forum',
      shortTitleAr: 'ملتقى إعلام الحج',
      title:
        'SWA Distributes the World’s First Bottled Desalinated Water at Hajj Media Forum 1445AH',
      titleAr:
        'في ملتقى إعلام الحج 1445 هـ .. "الهيئة السعودية للمياه" توزع أول مياه بحر محلاة معبأة في العالم',
      imageUrl: '../../assets/images/news/news-11.webp',
      location:
        this.en == 'ar'
          ? 'مكة المكرمة - المملكة العربية السعودية'
          : 'Mecca - Saudi Arabia',
      dateEn: 'June 11, 2024',
      date: this.en == 'ar' ? 'يونيو 11, 2024' : 'June 11, 2024',
      readTime: this.en == 'ar' ? '2 دقائق للقراءة' : '2 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-11.webp',
      content: `
                <p>The Saudi Water Authority (SWA) has participated in the 1445AH Hajj Media Forum, which continued its events for 6 days until the 10th of Dhu al-Hijjah, to highlight the readiness of the water sector for this year's Hajj season, and underscore its efforts to serve the pilgrims and ensure a sustainable water supply in the Mecca region and the Holy Sites, all while upholding the highest standards and employing environment-friendly technologies.</p>
                </br>
                <p>SWA’s pavilion received visitors, including journalists and officials from around the world, to highlight its responsibilities in enhancing water security and addressing the future challenges in the water sector.</p>
                </br>
                <p>The pavilion showcased the roles of various key systems within the Saudi water system and their contributions to the success of this year's Hajj season. It also offered daily updates on the activities of these sectors and provided the necessary information, data, and statistics to the media to cover their accomplishments in efforts to enrich the media content for this Hajj season. This reflects the efforts of the Saudi government and its commitment to the comfort, safety of the pilgrims, and smooth performance of the Hajj rituals.</p>
                </br>
                <p>SWA's participation included distributing bottles of the world's first batch of desalinated seawater. This water was produced by the Shuaibah 4 Desalination Plant and enriched with magnesium using nano-technology and ultra-fine membranes. The forum welcomed visitors and provided all media services daily from noon until 8 PM.</p>
            `,
      contentAr: `
                <p>تشارك الهيئة السعودية للمياه في ملتقى إعلام الحج 1445، الذي انطلقت أعماله أمس، ويستمر حتى العاشر من ذي الحجة، في إطار مواكبتها لتسليط الضوء على جاهزية قطاعات منظومة المياه في المملكة لموسم حج هذا العام، وتعزيزاً لجهودها في خدمة ضيوف الرحمن وضمان أمن الإمداد في منطقة مكة المكرمة والمشاعر المقدسة، وفق أعلى المعايير وأحدث التقنيات الصديقة للبيئة.</p>
                </br>
                <p>وبدأ جناح "الهيئة" في استقبال زائريه من إعلاميين ومسؤولين من كافة دول العالم، لتسليط الضوء على مسؤوليات الهيئة في تعزيز أمن المياه ومواجهة التحديات التي تواجه قطاع المياه، واستعراض أدوار قطاعات منظومة المياه في المملكة كافة، وإسهاماتها لإنجاح حج هذا العام، وتقديم تحديثات يومية عن أعمال قطاعات المنظومة، وتوفير كافة المعلومات والبيانات والإحصائيات لوسائل الإعلام والإعلامين لتغطية أنشطتها، وإثراء المحتوى الإعلامي لتغطية موسم حج هذا العام، بما يعكس جهود حكومة المملكة، وحرصها على راحة ضيوف الرحمن وأمن الحج وأداء المناسك بكل يسر وطمأنينة.</p>
                </br>
                <p>وشهدت مشاركة "الهيئة السعودية للمياه" توزيع عبوات من أول مياه بحر محلاة معبأة في العالم يتم إنتاجها من منظومة الشعيبة 4 مُعززة بعنصر "المغنيسيوم" المستخلص بتقنية النانو عبر أغشية متناهية الدقة، ويواصل الملتقى استقبال زائريه وتقديم كافة الخدمات الإعلامية لوسائل الإعلام يومياً من الثانية عشرة ظهراً وحتى الثامنة مساءً.</p>
            `,
    },
    {
      id: 12,
      shortTitle: 'New Pump for Mecca Region',
      shortTitleAr: 'تشغيل المضخة الأولى',
      title:
        'SWA Initiates A New Pump to Reinforce Water Supply to Mecca Region During Hajj Season 1445AH',
      titleAr:
        'الهيئة السعودية للمياه تُشغل المضخة الأولى لمحافظات منطقة مكة المكرمة مع بدء موسم حج 1445',
      imageUrl: '../../assets/images/news/news-12.webp',
      location:
        this.en == 'ar'
          ? 'مكة المكرمة - المملكة العربية السعودية'
          : 'Mecca - Saudi Arabia',
      dateEn: 'June 8, 2024',
      date: this.en == 'ar' ? 'يونيو 8, 2024' : 'June 8, 2024',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-12.webp',
      content: `
                <p>The Saudi Water Authority (SWA) has successfully initiated the first pump at the second pumping station in Al Jamoum Governorate, marking a significant milestone within the "Rabigh-Jeddah-Mecca" water transmission project.</p>
                </br>
                <p>The project, which is valued at over 4 billion SAR and spans approximately 650 kilometers of pipeline, is designed to ensure a reliable water supply to the provinces and urban centers in the Mecca region, aligning with Saudi Vision 2030's objectives.</p>
                </br>
                <p>The Water Transmission and Technologies Co. later finalized its operational readiness, now capable of supplying up to 1.3 million cubic meters of water daily to the Mecca region. This expansion followed the full activation of the Al Mughmas tanks, which exceeded their designed storage capacity by more than one million cubic meters.</p>
                </br>
                <p>Additionally, the efficiency of pumping stations was increased to 125% of their designed capacity, with operational storage levels raised to 98% of the design capacity. High-efficiency business continuity plans have been implemented to meet the water needs of the pilgrims with the utmost quality and reliability.</p>
                </br>
                <p>SWA has confirmed the readiness of its operational water system in production, transmission, storage, and distribution to meet the increased water demand and enhance services throughout this year's Hajj season. This effort is in accordance with the directives of the wise leadership to devote all efforts to serving the pilgrims of the Holy Mosque and achieving the goals of the Saudi Vision 2030 to ensure ease and tranquility for the pilgrims as they perform their rituals.</p>
            `,
      contentAr: `
                <p>قامت الهيئة السعودية للمياه بالإشراف على تشغيل شركة نقل وتقنيات المياه للمضخة الأولى بمحطة الضخ الثانية بمحافظة الجموم، مع بدء موسم الحج 1445هـ، ضمن مشروع نظام نقل مياه "رابغ-جدة-مكة" وذلك بقيمة تفوق 4 مليارات ريال، وبإجمالي أطوال أنابيب نحو 650 كم، لضمان إمداد المياه للمحافظات والمراكز التابعة لمنطقة مكة المكرمة، ولتحقيق رؤية المملكة 2030‬.</p>
                </br>
                <p>وأكملت شركة نقل وتقنيات المياه في وقت لاحق جاهزيتها التشغيلية لإمداد منطقة مكة المكرمة بقدرات إمداد تصل إلى 1.3 مليون متر مكعب يومياً؛ بعد دخول خزانات المغمس بكامل طاقتها التي تتجاوز قدرة خزنها التصميمية أكثر من مليون متر مكعب، وزيادة كفاءة محطات الضخ إلى ما يعادل 125% من سعة الضخ التصميمية، بجانب رفع كميات الخزن التشغيلي إلى ما يعادل 98% من سعة الخزن التصميمية، وتطبيق خطط استمرارية الأعمال بكفاءة عالية، لتلبية احتياجات حجاج بيت الله الحرام من المياه بأعلى جودة وموثوقية.</p>
                </br>
                <p>وأكدت الهيئة السعودية للمياه, اكتمال جاهزية منظومة المياه التشغيلية في الإنتاج والنقل والخزن والتوزيع، لمواكبة الاحتياج المائي والارتقاء بالخدمات خلال موسم حج هذا العام 1445هـ، إنفاذاً لتوجيهات القيادة الرشيدة -حفظها الله- ببذل كل الجهود لخدمة حجاج بيت الله الحرام، وتحقيق مستهدفات رؤية المملكة 2030 لضمان أداء ضيوف الرحمن مناسكهم بكل طمأنينة ويسر.</p>
            `,
    },
    {
      id: 13,
      shortTitle: 'Water Supply for Hajj Pilgrims',
      shortTitleAr: 'سقيا المياه لحجاج بيت الله الحرام',
      title: 'The Transformation Journey of Water Supply in Mecca',
      titleAr: 'سقيا المياه لحجاج بيت الله الحرام .. من الندرة إلى الوفرة',
      imageUrl: '../../assets/images/news/news-13.webp',
      location:
        this.en == 'ar'
          ? 'مكة المكرمة - المملكة العربية السعودية'
          : 'Mecca - Saudi Arabia',
      dateEn: 'June 15, 2024',
      date: this.en == 'ar' ? 'يونيو 15, 2024' : 'June 15, 2024',
      readTime: this.en == 'ar' ? '4 دقائق للقراءة' : '4 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-13.webp',
      content: `
                <p>The increasing number of pilgrims visiting Mecca and the surrounding Holy Sites each year has historically posed a challenge due to water scarcity, affecting the sacred journey of Hajj.</p>
                </br>
                <p>Over the centuries, the dry desert climate of the Arabian Peninsula only heightened the water shortage until the historic intervention of the "Ain Zubaida" project. Initiated by Zubaidah bint Jafar ibn Al-Mansur, wife of the Caliph Harun al-Rashid approximately 1200 years ago, this project facilitated water transportation from the Wadi Numan to Mecca, alleviating the pilgrims’ struggle for water.</p>
                </br>
                <p>Under the current government of Custodian of the Two Holy Mosques, King Salman bin Abdulaziz Al Saud, significant strides have been made in desalination technologies since the establishment of the first desalination unit in 1348 AH. This led to the development of major desalination plants on the Red Sea coast in Jeddah in 1401 AH, and later in Shuaibah in 1409 AH, marking a continuous effort to bolster the Kingdom's freshwater resources.</p>
                </br>
                <p>This year, the Saudi Water Authority (SWA) oversaw the initiation of the first pump at the second pumping station in Al Jamoum Governorate. This project is part of the "Rabigh-Jeddah-Mecca" water transmission project, costing over 4 billion SAR and featuring approximately 650 km of pipelines, to ensure a steady water supply for the Mecca region in line with the Saudi Vision 2030.</p>
                </br>
                <p>The Water Transmission and Technologies Co. later finalized its operational readiness, now capable of supplying up to 1.3 million cubic meters of water daily to the Mecca region. This expansion followed the full activation of the Al Mughmas tanks, which exceeded their designed storage capacity by more than one million cubic meters.</p>
                </br>
                <p>Additionally, the efficiency of pumping stations was increased to 125% of their designed capacity, with operational storage levels raised to 98% of the design capacity. High-efficiency business continuity plans have been implemented to meet the water needs of the pilgrims with the utmost quality and reliability.</p>
                </br>
                <p>SWA has confirmed the readiness of its operational water system in production, transmission, storage, and distribution to meet the increased water demand and enhance services throughout this year's Hajj season. This effort is in accordance with the directives of the wise leadership to devote all efforts to serving the pilgrims of the Holy Mosque and achieving the goals of the Saudi Vision 2030 to ensure ease and tranquility for the pilgrims as they perform their rituals.</p>
                </br>
                <p>SWA announced during the Hajj season that the water system successfully distributed approximately one billion liters in Mecca and the Holy Sites on the Day of Tarwiyah, as part of its operational plan to secure supplies for the pilgrims and all beneficiaries during the Hajj season, and also meeting the increased water demand for the Day of Arafah, Eid al-Adha, and the following days of Tashreeq, having boosted supply capacities to record highs compared to last year.</p>
            `,
      contentAr: `
                <p>مع قدوم أعداد كبيرة من الحجاج والمعتمرين القاصدين لمكة المكرمة والمشاعر المقدسة وقلة مصادر المياه معاناة خاصة في موسم الحج، والذين كانوا يواجهون صعوبات جمة من نقص المياه خلال رحلتهم خاصة وقت أداء شعيرة الحج.</p>
                </br>
                <p>وشهد تعاقب القرون ومرور الزمان في إزداد أعداد الحجاج القاصدين للمشاعر المقدسة في ظل المناخ الصحراوي الجاف الذي عرفت به الجزيرة العربية، فزادت مشكلة نقص المياه حتى جاء الحل بأنشاء مشروع "عين زبيدة" التي تنسب إلى زبيدة بنت جعفر بن المنصور زوجة الخليفة هارون الرشيد، حيث تم خلال هذا المشروع جرّ المياه من وادي "نعمان" إلى مكة المكرمة قبل نحو 1200 عام، لتنهي معاناة الناس وقتها في تأمين الماء أثناء أداء شعيرة الحج.</p>
                </br>
                <p>وفي عهد حكومة خادم الحرمين الشريفين الملك سلمان بن عبدالعزيز آل سعود -حفظه الله-، انطلقت مسيرة تحلية المياه منذ إنشاء وحدة تكثيف لتقطير مياه البحر، وذلك لدعم مصادر المياه العذبة عام 1348هـ، حتى إنشاء محطات التحلية على ساحل البحر الأحمر في جدة عام 1401 هـ والشعيبة 1409 هـ وما بعدها، قامت الهيئة السعودية للمياه بالإشراف على تشغيل شركة نقل وتقنيات المياه للمضخة الأولى بمحطة الضخ الثانية بمحافظة الجموم، مع بدء موسم الحج لهذا العام 1445هـ، ضمن مشروع نظام نقل مياه "رابغ - جدة - مكة" وذلك بقيمة تفوق 4 مليارات ريال، وبإجمالي أطوال أنابيب نحو 650 كم، لضمان إمداد المياه للمحافظات والمراكز التابعة لمنطقة مكة المكرمة، ولتحقيق رؤية المملكة 2030‬م.</p>
                </br>
                <p>وأكملت شركة نقل وتقنيات المياه في وقت لاحق جاهزيتها التشغيلية لإمداد منطقة مكة المكرمة بقدرات إمداد تصل إلى 1.3 مليون متر مكعب يومياً؛ بعد دخول خزانات المغمس بكامل طاقتها التي تتجاوز قدرة خزنها التصميمية أكثر من مليون متر مكعب، وزيادة كفاءة محطات الضخ إلى ما يعادل 125% من سعة الضخ التصميمية، بجانب رفع كميات الخزن التشغيلي إلى ما يعادل 98% من سعة الخزن التصميمية، وتطبيق خطط استمرارية الأعمال بكفاءة عالية، لتلبية احتياجات حجاج بيت الله الحرام من المياه بأعلى جودة وموثوقية.</p>
                </br>
                <p>وأكدت الهيئة السعودية للمياه, اكتمال جاهزية منظومة المياه التشغيلية في الإنتاج والنقل والخزن والتوزيع، لمواكبة الاحتياج المائي والارتقاء بالخدمات خلال موسم حج هذا العام 1445هـ، إنفاذاً لتوجيهات القيادة الرشيدة -حفظها الله- ببذل كل الجهود لخدمة حجاج بيت الله الحرام، وتحقيق مستهدفات رؤية المملكة 2030 لضمان أداء ضيوف الرحمن مناسكهم بكل طمأنينة ويسر.</p>
                </br>
                <p>وأعلنت الهيئة أمس، عن ضخ ما يقارب مليار لتر من المياه في مكة المكرمة والمشاعر المقدسة خلال يوم التروية، في إطار خطتها التشغيلية لتأمين الإمداد لضيوف الرحمن وكافة المستفيدين في موسم الحج، بتسخير كافة قدراتها وإمكاناتها وجهودها في الحج، وتستعد لمواكبة الاحتياج المائي ليوم عرفة وعيد الأضحى وأيام التشريق، بعدما أعلنت جاهزيتها برفع الإمداد إلى مستويات قياسية عن العام الماضي.</p>
            `,
    },
    {
      id: 14,
      shortTitle: 'Success of Hajj Water Plan',
      shortTitleAr: 'نجاح الخطة التشغيلية لموسم الحج',
      title:
        "President of SWA Announces Success of the Water Sector's Operational Plan During Hajj Season 1445AH",
      titleAr:
        'رئيس الهيئة السعودية للمياه يعلن نجاح الخطة التشغيلية لمنظومة المياه لموسم الحج 1445 هـ',
      imageUrl: '../../assets/images/news/news-14.webp',
      location:
        this.en == 'ar'
          ? 'مكة المكرمة - المملكة العربية السعودية'
          : 'Mecca - Saudi Arabia',
      dateEn: 'June 18, 2024',
      date: this.en == 'ar' ? 'يونيو 18, 2024' : 'June 18, 2024',
      readTime: this.en == 'ar' ? '4 دقائق للقراءة' : '4 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-14.webp',
      content: `
                <p>H.E. President of the Saudi Water Authority (SWA), Eng. Abdullah bin Ibrahim Al-Abdulkarim, has announced the successful implementation of the operational plan for the water system during the Hajj season 1445AH. He extended his congratulations to the Custodian of the Two Holy Mosques, King Salman bin Abdulaziz Al Saud, and to HRH Prince Mohammed bin Salman bin Abdulaziz, the Crown Prince and Prime Minister, praising the efforts of the Saudi government under their wise leadership, which ensured the comfort and service of the pilgrims performing their rituals with ease and tranquility, following Allah’s guidance.</p>
                </br>
                <p>Al-Abdulkarim highlighted the support that the water sector receives from the royal leadership and the supervision and guidance of H.E. the Minister of Environment, Water, and Agriculture, Eng. Abdulrahman bin Abdulmohsen Al-Fadley. He also noted the integration of various sectors and their joint commitment to deploying all efforts and resources to ensure the security and sustainability of the water supply, particularly during the Hajj season.</p>
                </br>
                <p>The President expressed his gratitude to all the employees and officials in the water sector for successfully carrying out their duties according to this season’s operational plans. He pointed out that the water system’s success in contributing to the Hajj came alongside the efforts of all sectors and agencies in the Kingdom to serve the pilgrims.</p>
                </br>
                <p>He particularly acknowledged the ability of the water system to increase the production, transmission, and distribution capacity of water in Mecca and the Holy Sites to nearly 5 billion liters from the day of Tarwiyah until the 12th day of Dhu al-Hijjah, with exceptional reliability and quality.</p>
                </br>
                <p>Al-Abdulkarim extended his gratitude to all field workers from various sectors, commending their effective efforts in serving the pilgrims and empowering the water sector to fulfill its responsibilities in successfully managing the Hajj season.</p>
                </br>
                <p>He prayed for Allah to bless these efforts, for the acceptance of the pilgrims’ Hajj, and for the security and prosperity of the Kingdom of Saudi Arabia, its leadership, and its people.</p>
            `,
      contentAr: `
                <p>رفع معالي رئيس الهيئة السعودية للمياه المهندس عبدالله بن إبراهيم العبدالكريم، التهنئة لمقام خادم الحرمين الشريفين الملك سلمان بن عبد العزيز آل سعود، وصاحب السمو الملكي الأمير محمد بن سلمان بن عبد العزيز، ولي العهد رئيس مجلس الوزراء - يحفظهما الله - بمناسبة نجاح موسم حج هذا العام 1445 هـ، سائلاً الله عزَّ و جل أن يجزيهما خير الجزاء على ما تقدمه حكومة المملكة العربية السعودية في ظل قيادتها الرشيدة من جهود لراحة وخدمة ضيوف الرحمن لأداء المناسك بكل يسر وطمأنينة بعد توفيق الله، مثمنًا الدعم الذي يلقاه قطاع المياه من لدّنهما رعاهما الله، والمتابعة والاشراف من معالي وزير البيئة والمياه والزراعة المهندس عبدالرحمن بن عبدالمحسن الفضلي، والتكامل بين جميع قطاعات الدولة، والحرص المشترك على بذل كافة الجهود وتسخير جلّ الإمكانات لضمان أمن الإمداد واستدامته في جميع الأوقات ومنها موسم الحج.</p>
                </br>
                <p>وقدم معاليه، الشكر لجميع العاملين والمسؤولين في قطاعات منظومة المياه خاصةً، على نجاحهم في أداء واجباتهم على أكمل وجه، وفق الخطط التشغيلية لهذا الموسم.</p>
                </br>
                <p>وأشار معالي رئيس الهيئة، إلى نجاح منظومة المياه في المساهمة في موسم الحج، أتى بالتوازي مع الجهود التي تبذلها كافة القطاعات والجهات في المملكة لخدمة الحجيج، بتكامل قطاعات المنظومة لتنفيذ الخطط التشغيلية لموسم الحج، لافتاً إلى تمكن منظومة المياه - بفضل الله- من رفع كميات الإنتاج والنقل والتوزيع للمياه في مكة المكرمة والمشاعر المقدسة إلى ما يقارب 5 مليار لتر بكل موثوقية وجودة ابتداءاً من يوم التروية وحتى نهاية اليوم الثاني عشر من شهر ذي الحجة.</p>
                </br>
                <p>مقدماً شكره لجميع العاملين في الميدان من فرق وطواقم من جميع القطاعات، ومثنياً على جهودهم الفعّالة في خدمة ضيوف الرحمن، التي ساهمت إيفاء المنظومة بمسؤولياتها في نجاح موسم الحج بحمدالله.</p>
                </br>
                <p>داعياً الله -عزَّ وجلَّ- أن يكلل هذه الجهود بالأجر والثواب، وأن يتقبل من ضيوف الرحمن حجهم، وأن يحفظ المملكة العربية السعودية قيادة وشعباً ويديم عليها الأمن والرخاء.</p>
            `,
    },
    {
      id: 15,
      shortTitle: 'Water Supply During Hajj',
      shortTitleAr: 'ضخ المياه خلال أيام الحج',
      title: '3 Billion Liters of Water Pumped into Mecca Region Over 3 Days',
      titleAr:
        'منظومة المياه تضخ أكثر من 3 مليار لتر من المياه العذبة خلال يومي التروية وعرفة واليوم الأول للعيد',
      imageUrl: '../../assets/images/news/news-15-1.webp',
      location:
        this.en == 'ar'
          ? 'مكة المكرمة - المملكة العربية السعودية'
          : 'Mecca - Saudi Arabia',
      dateEn: 'June 19, 2024',
      date: this.en == 'ar' ? 'يونيو 19, 2024' : 'June 19, 2024',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-15-1.webp',
      content: `
                <p>The Saudi Water Authority (SWA) announced that it has pumped over 3 billion liters of fresh water into Mecca and the sacred sites during the days of Tarwiyah, Arafah, and the first day of Eid al-Adha. This significant effort is part of its operational plan aimed at ensuring a sustainable supply through production, transmission, storage, and distribution systems to accommodate the pilgrims and all beneficiaries during this year's Hajj season, 1445 AH.</p>
                </br>
                <p>The components of the water system successfully reached this significant milestone through coordinated efforts and prepared plans. Water Desalination, the interim desalination arm of SWA, along with the production systems of the Saudi Water Partnerships Company and its partners in the private sector, managed to increase the production capacity to record levels. Simultaneously, the Water Transmission and Technologies Co. delivered the produced water to the National Water Company, which concluded the integrated efforts by distributing and pumping the required quantities of water to Mecca and the Holy Sites.</p>
                </br>
                <p>The water system continued to harness its collective capabilities and efforts to serve the pilgrims and personnel, in line with the wise leadership's directives to devote all efforts to serve the pilgrims of the Holy Mosque and achieve the objectives of the Saudi Vision 2030 to ensure ease and tranquility for the pilgrims as they perform their rituals.</p>
                <div class="py-5">
                    <div class="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-1 sm:grid-rows-2 sm:gap-x-6 lg:gap-6">
                        <div class="group relative overflow-hidden rounded-lg sm:row-span-2 transition-all duration-300 ease-in-out hover:scale-105">
                            <img src="../../assets/images/news/news-15.webp" alt="image" class="h-full w-full object-cover object-center" />
                            <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                            <div class="absolute inset-0 flex items-end p-6">
                                <div>
                                    <h3 class="font-semibold text-white">
                                        <a target="_blank" href="../../assets/images/news/news-15.webp">
                                            <span class="absolute inset-0"></span>
                                        </a>
                                    </h3>
                                    <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `,
      contentAr: `
                <p>أعلنت الهيئة السعودية للمياه، ضخ أكثر من 3 مليار لتر من المياه العذبة في مكة المكرمة والمشاعر المقدسة، خلال يومي التروية وعرفة وأول أيام عيد الأضحى المبارك، في إطار خطتها التشغيلية لتأمين الإمداد من كافة مكونات المنظومة التشغيلية في الإنتاج والنقل والخزن والتوزيع، لخدمة وراحة ضيوف الرحمن وكافة المستفيدين في موسم حج هذا العام 1445هـ.</p>
                </br>
                <p>وتمكنت مكونات المنظومة من خلال تضافر الجهود، ووفق الخطط والاستعدادات المعدة مسبقاً، من تحقيق هذا الإنجاز الاستثنائي، حيث استطاعت كلٌ من "تحلية المياه" الذراع التشغيلي المرحلي للهيئة السعودية للمياه، ومنظومات الإنتاج في الشركة السعودية لشراكات المياه وشركائها في القطاع الخاص من رفع الطاقة الإنتاجية للمياه إلى مستويات قياسية، فيما قامت شركة نقل وتقنيات المياه بإمداد المياه المنتجة لشركة المياه الوطنية التي أكملت الجهود التكاملية للمنظومة بتوزيع وضخ الكميات المعلنة إلى مكة المكرمة والمشاعر المقدسة.</p>
                </br>
                <p>وتواصل منظومة المياه تسخير قدراتها وإمكاناتها وجهودها كافة لخدمة ضيوف الرحمن والعاملين في الحج إنفاذاً لتوجيهات القيادة الرشيدة -حفظها الله- ببذل كل الجهود لخدمة حجاج بيت الله الحرام، وتحقيق مستهدفات رؤية المملكة 2030 لضمان أداء ضيوف الرحمن مناسكهم بكل طمأنينة ويسر.</p>
                <div class="py-5">
                    <div class="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-1 sm:grid-rows-2 sm:gap-x-6 lg:gap-6">
                        <div class="group relative overflow-hidden rounded-lg sm:row-span-2 transition-all duration-300 ease-in-out hover:scale-105">
                            <img src="../../assets/images/news/news-15.webp" alt="image" class="h-full w-full object-cover object-center" />
                            <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                            <div class="absolute inset-0 flex items-end p-6">
                                <div>
                                    <h3 class="font-semibold text-white">
                                        <a target="_blank" href="../../assets/images/news/news-15.webp">
                                            <span class="absolute inset-0"></span>
                                        </a>
                                    </h3>
                                    <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `,
    },
    {
      id: 16,
      shortTitle: '300 Inspection Rounds',
      shortTitleAr: '300 جولة تفتيشية',
      title:
        'The Saudi Water Authority conducts over 300 inspection and monitoring rounds to ensure the safety and improvement of services during Hajj',
      titleAr:
        'الهيئة السعودية للمياه تنفذ أكثر من 300 جولة تفتيشية ورقابية لضمان سلامة الإمداد والارتقاء بالخدمات في الحج',
      imageUrl: '../../assets/images/news/news-16-1.webp', // Assume the image URL
      location:
        this.en == 'ar'
          ? 'مكة المكرمة - المملكة العربية السعودية'
          : 'Mecca - Saudi Arabia',
      dateEn: 'June 12, 2024',
      date: this.en == 'ar' ? 'يونيو 12, 2024' : 'June 12, 2024',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-16-2.webp', // Assume the content image URL
      content: `
                <p>The Saudi Water Authority has intensified its oversight and inspection efforts on water supply service sites and facilities in Mecca region and the Holy Sites. These measures aim to ensure the safety and security of water supplies, enhance the quality of services provided to pilgrims during the Hajj season 1445 AH, monitor violations, and ensure the safety and readiness of the systems and feeding and distribution networks for all facilities and camps in the Holy Sites.</p>
                </br>
                <p>The Authority's teams have conducted numerous tours of various water system sites, including sources of production, transportation, and storage across several regions to verify their preparedness and reliability. This ensures the provision of high-quality water.</p>
                </br>
                <p>These tours involved visiting water service beneficiaries in camps, government agency centres, and service sectors, ensuring the readiness of all types of water networks (drinking water, cooling water, fire-fighting water, toilets, wastewater), and detecting and addressing any violations of water system regulations.</p>
                </br>
                <p>So far, the Authority has conducted over 25 daily inspection tours, aiming to reach 300 tours by the end of the Hajj season, facilitated by more than 12 teams and 30 inspectors and monitors to ensure the smooth operation of services.</p>
                </br>
                <p>These tours are part of the approved operational plan for the water system, designed to improve the quality of services for pilgrims, ensure the infrastructure's readiness, and maintain effective supply, transport, storage, and distribution chains.</p>
                </br>
                <p>The Authority confirms it will continue its inspections continuously through its personnel and in coordination with relevant authorities, emphasizing the readiness of all sectors to support the Hajj season and serve the pilgrims.</p>
            `,
      contentAr: `
                <p>كثفت الهيئة السعودية للمياه جهودها الرقابية التفتيشية على مواقع ومرافق خدمات إمداد المياه في منطقة مكة المكرمة والمشاعر المقدسة، للوقوف على ضمان وسلامة إمدادات المياه، والارتقاء بجودة الخدمات المقدمة لحجاج بيت الله الحرام خلال موسم حج هذا العام 1445 هـ، ورصد المخالفات والتأكد من سلامة وجاهزية الأنظمة وشبكات التغذية والتوزيع لجميع المرافق والمخيمات بالمشاعر المقدسة.</p>
                </br>
                <p>ونفذت فرق "الهيئة" سلسلة من الجولات على عدد من المواقع التابعة لمنظومة المياه، ومصادر الإنتاج والنقل والخزن في عدة مناطق، للاطمئنان على استعدادها وجاهزيتها لتلبية الاحتياج بكل يسر وموثوقية، وضمان وصول المياه بجودة عالية.</p>
                </br>
                <p>وشملت الجولات زيارة الجهات المستفيدة من خدمات المياه في المخيمات، ومراكز الجهات الحكومية والقطاعات الخدمية، والتأكد من جاهزية شبكات المياه بأنواعها (مياه الشرب، مياه التبريد، مياه مكافحة الحريق، دورات المياه، مياه الصرف الصحي)، وضمان عدم وجود ما يخالف نظام المياه ولوائحه، وضبط المخالفات لإستكمال الإجراءات النظامية.</p>
                </br>
                <p>وبلغ مجموع الجولات التي نفذتها الهيئة بشكل يومي حتى الآن أكثر من 25 جولة تفتيشية، وتستهدف الوصول إلى 300 جولة بنهاية موسم الحج، عبر أكثر من 12 فريقاً و 30 مفتشاً ومراقباً، للوقوف على سير الأعمال بكل انسيابية.</p>
                </br>
                <p>وتأتي هذه الجولات في سياق الخطة التشغيلية المعتمدة لمنظومة المياه، بهدف الارتقاء بجودة الخدمات المقدمة لحجاج بيت الله الحرام وضمان جاهزية البنية التحتية لمنظومة المياه، والتأكد من فاعلية سلاسل الإمداد والنقل والخزن والتوزيع.</p>
                </br>
                <p>وتؤكد الهيئة مواصلة جولاتها بشكل مستمر عبر كوادرها وأجهزتها، والتنسيق مع الجهات ذات العلاقة من كافة الجهات داخل منظومة المياه وخارجها، مشددة على جاهزية كافة القطاعات لمواكبة موسم الحج وخدمة ضيوف الرحمن.</p>
            `,
    },
    {
      id: 17,
      shortTitle: 'Tamkeen Program Conclusion',
      shortTitleAr: 'اختتام برنامج تمكين',
      title:
        "Saudi Water Authority Concludes Third Edition of 'Tamkeen' Program in Riyadh",
      titleAr:
        'الهيئة السعودية للمياه تختتم برنامج "تمكين" بنسخته الثالثة في الرياض',
      imageUrl: '../../assets/images/news/news-17.webp', // Assume the image URL
      location:
        this.en == 'ar'
          ? 'الرياض - المملكة العربية السعودية'
          : 'Riyadh - Saudi Arabia',
      dateEn: 'July 4, 2024',
      date: this.en == 'ar' ? 'يوليو 4, 2024' : 'July 4, 2024',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-17.webp', // Assume the content image URL
      content: `
                <p>Today, Thursday, the Saudi Water Authority concluded the third edition of the “Tamkeen” program aimed at qualifying recent graduates with bachelor's and master's degrees. The event was attended by His Excellency the President of the Saudi Water Authority, Engineer Abdullah bin Ibrahim Al-Abdulkarim, along with several leaders of the authority in Riyadh. The program successfully trained 150 young men and women specializing in administration, engineering, and scientific fields across 12 sectors of the water system. This initiative, conducted over more than six months, is part of the Authority’s efforts to develop national competencies, enhance human capabilities, and equip participants with the necessary skills, knowledge, and experience to enter the labor market.</p>
                </br>
                <p>His Excellency the Chairman of the Authority congratulated the program participants in his speech on this occasion, stating, "The Saudi Water Authority's dedication to training outstanding young men and women is part of a broader strategy to cultivate a new generation of workers across all sectors of the water system. This aligns with the goals of Saudi Vision 2030 and the National Water Strategy." He highlighted the excellence of the “Tamkeen” program participants who, after receiving comprehensive training, have acquired valuable knowledge and skills that enhance their professional lives and pave the way for their success. He emphasized that the program serves as a gateway to the labor market and a more prosperous future, enhancing job opportunities, meeting the water sector's talent needs, and empowering young professionals to contribute to sustainable development.</p>
                </br>
                <p>The "Tamkeen" program, initiated by the Authority several years ago, aims to prepare young talents for the labor market and equip them for the future in various specializations. These include business and project management, human resources, law, media and marketing, accounting, engineering, physics, biology, chemistry, and information technology. Participants receive practical on-the-job training using the latest methodologies and technologies, contributing to developing a generation capable of addressing future challenges in the water sector and fostering the growth and prosperity of the Kingdom.</p>
                </br>
                <p>The training areas concentrated on several key sectors, including water desalination and purification, sustainability, strategy and planning, and research and innovation. These vital sectors are pivotal in achieving sustainable development goals and enhancing the Kingdom's water security.</p>
            `,
      contentAr: `
                <p>اختتمت الهيئة السعودية للمياه اليوم الخميس برنامج "تمكين" لتأهيل حديثي التخرج من مرحلة البكالوريوس والماجستير في نسخته الثالثة، وذلك بحضور معالي رئيس الهيئة السعودية للمياه المهندس عبدالله بن إبراهيم العبدالكريم وعدد من قيادات الهيئة في الرياض، وأهًل البرنامج 150 شاب وشابة من الكفاءات الوطنية في 22 تخصصًا إداريًا وهندسيًا وعلميًا بـ 12 قطاع بمنظومة المياه امتدت لأكثر من 6 أشهر ، ضمن مبادرات الهيئة الهادفة إلى تطوير الكفاءات الوطنية وتنمية القدرات البشرية، وتزويدهم بالمهارات والمعارف والخبرات التي تؤهلهم للانخراط في سوق العمل.</p>
                </br>
                <p>وهنأ معالي رئيس الهيئة الملتحقين بالبرنامج خلال كلمة ألقاها بهذه المناسبة قائلاً:" إن التزام الهيئة السعودية للمياه بتدريب الكوادر المتميزة من الشباب والشابات نابع من استراتيجية رئيسية لصناعة جيل من العاملين في كافة قطاعات منظومة المياه، وهو ما يأتي انعكاساً لمستهدفات رؤية السعودية 2030 والاستراتيجية الوطنية للمياه"، منوهاً بتميّز الملتحقين بالبرنامج "تمكين" بعد تأهيلهم وتزويدهم بالمعارف والمهارات التي تحقق قيمة مضافة لحياتهم المهنية والعملية، وتمهد طريق النجاح أمامهم، في ظل ما يمثله البرنامج من بوابة للعبور نحو سوق العمل وتحقيق مستقبل أكثر ازدهاراً؛ نظراً لارتباطه بتعزيز فرص الحصول على الوظائف وتلبية احتياجات قطاع المياه من الكفاءات، وتعزيز دور الكوادر الشابة للمساهمة في تحقيق التنمية المستدامة".</p>
                </br>
                <p>يُشار إلى أن برنامج "تمكين" الذي أطلقته الهيئة منذ عدة سنوات يستهدف تأهيل الكفاءات الشابة لسوق العمل وإعدادهم للمستقبل في تخصصات متعددة تشمل إدارة الأعمال والمشاريع، الموارد البشرية، والقانون، والإعلام والتسويق، والمحاسبة، بالإضافة إلى الهندسة، والفيزياء، والأحياء، والكيمياء، وتقنية المعلومات؛ حيث يتم تدريبهم على رأس العمل تدريباً عملياً باستخدام أحدث المنهجيات والتقنيات، للمساهمة في بناء جيل قادر على مواجهة التحديات المستقبلية في قطاع المياه وتعزيز نمو وازدهار المملكة.</p>
                </br>
                <p>فيما تركزت مجالات التدريب في عدة قطاعات شملت تحلية وتنقية المياه، الاستدامة، الاستراتيجية والتخطيط، بالإضافة إلى الأبحاث والابتكار، وغيرها من القطاعات الحيوية التي تلعب دورًا محوريًا في تحقيق مستهدفات التنمية المستدامة، وتعزيز الأمن المائي للمملكة.</p>
            `,
    },
    {
      id: 18,
      shortTitle: 'Advanced Technology for Calcium Carbonate Production',
      shortTitleAr: 'تقنية متقدمة لإنتاج كربونات الكالسيوم',
      title:
        'The Saudi Water Authority Initiates Advanced Technology to Produce Calcium Carbonate with 97% Purity',
      titleAr:
        'الهيئة السعودية للمياه تبدأ تطبيق تقنية متقدمة لإنتاج كربونات الكالسيوم بنقاوة 97%',
      imageUrl: '../../assets/images/news/news-18-1.webp', // Assume the image URL
      location:
        this.en == 'ar'
          ? 'الرياض - المملكة العربية السعودية'
          : 'Riyadh - Saudi Arabia',
      dateEn: 'July 2, 2024',
      date: this.en == 'ar' ? 'يوليو 2, 2024' : 'July 2, 2024',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-18-2.webp', // Assume the content image URL
      content: `
                <p>The Saudi Water Authority has initiated the implementation of advanced technology to produce calcium carbonate with a purity of 97%. Represented by its research division, Water Technologies Innovation Institute & Research Advancement (WTIIRA), the Saudi Water Authority is pioneering an innovative technology to maximize the use of cement factory by-products (ash material) and desalination water discharge. This project aims to produce high-purity calcium carbonate (Vaterite) with up to 97% purity. The initiative contributes to environmental conservation, supports the circular economy, and aligns with the Saudi Green Initiative by reducing carbon emissions.</p>
                </br>
                <p>The calcium carbonate extraction project is a cornerstone of the Authority’s “Zero Liquid Discharge” technology strategy, which seeks to optimise wastewater use in water desalination production systems. By integrating cement factory by-products, which are typically harmful to the environment, with desalination water reflux, the project promotes environmental innovation and the development of sustainable technologies.</p>
                </br>
                <p>This project results from a research partnership established in 2022 between the Saudi Water Authority, represented by WTIIRA, the South Korean company Taehyung, and the South Korean National University. The partnership involved close collaboration in engineering design, research, and feasibility studies to activate the technology. The manufacturing unit was piloted in South Korea in 2023 and underwent extensive operational tests for six months, confirming its optimal performance.</p>
                </br>
                <p>Additionally, by extracting valuable metals and salts from the salty backwater in its desalination production systems, the Saudi Water Authority aims to generate an added value of 1.5 billion riyals annually by 2030. This includes producing high-quality drinking water and extracting bromine, high-purity sodium chloride, potassium, magnesium, and calcium sulfate utilized in the oil and gas, pharmaceuticals, construction, food, and various chemical industries.</p>
            `,
      contentAr: `
                <p>بدأت الهيئة السعودية للمياه ممثلة في ذراعها البحثي معهد ابتكار تقنيات المياه والأبحاث المتقدمة "وتيرا" تطبيق تقنية متقدمة، تهدف إلى تعظيم الاستفادة من النواتج الثانوية لمصانع الإسمنت (مادة الرماد) ورجيع مياه التحلية، لإنتاج مادة كربونات الكالسيوم من نوع (فاترايت) بنقاوة عالية تصل إلى 97%، من مشروعها الذي يعد الأول من نوعه في العالم، مما يساهم في الحفاظ على البيئة ويدعم تطبيق مفهوم الاقتصاد الدائري، وتحقيق أهداف مبادرة السعودية الخضراء من خلال خفض الانبعاثات الكربونية.</p>
                </br>
                <p>ويمثل مشروع استخراج كربونات الكالسيوم أحد أهم مشروعات تقنية "الصفر رجيع ملحي"، ضمن استراتيجية الهيئة لتعظيم الاستفادة من مياه الرجيع بمنظومات الإنتاج التابعة لـ"تحلية المياه"، الذراع التشغيلي المرحلي للهيئة، عن طريق دمج النواتج الثانوية لمصانع الأسمنت والتي تعتبر ضارة بالبيئة مع مياه الرجيع، مما يعزز الابتكار البيئي وتطوير التقنيات التي تدعم الاقتصاد المستدام.</p>
                </br>
                <p>كما يأتي المشروع تتويجًا للشراكة البحثية التي أُبرمت في العام 2022م بين الهيئة السعودية للمياه ممثلة في "وتيرا"، وشركة " تاكيونج" الكورية الجنوبية، وجامعة كوريا الجنوبية الوطنية، وشهدت تعاونًا وثيقًا في مجالات التصميم الهندسي والأبحاث ودراسة الجدوى لتفعيل هذه التقنية، أعقبه تصنيع الوحدة التجريبية في كوريا الجنوبية العام 2023م، وإخضاعها لاختبارات تشغيلية مكثفة لمدة 6 أشهر، تم خلالها التأكد من أدائها بالصورة المثلى.</p>
                </br>
                <p>يُشار إلى أن الهيئة السعودية للمياه تستهدف عبر تعدين مياه الرجيع الملحي واستخلاص المعادن الثمينة والأملاح من منظومات الإنتاج التابعة لذراع التشغيلي المرحلي "تحلية المياه"، تحقيق قيمة إضافية في الناتج المحلي تصل إلى 1.5 مليار ريال سنوياً في 2030، إضافة لإنتاج مياه محلاة صالحة للشرب بجودة عالية، واستخلاص معدن البرومين وكلوريد الصوديوم عالي النقاوة  والبوتاسيوم والمغنيسيوم وكبريتات الكالسيوم على مراحل مختلفة، والتي تستخدم في صناعه النفط والغاز والأدوية والإنشاءات والصناعات الغذائية والصناعات الكيميائية المختلفة.</p>
            `,
    },
    {
      id: 19,
      shortTitle:
        'The Saudi Water Authority and the World Bank Sign Joint Cooperation Agreement',
      shortTitleAr:
        'الهيئة السعودية للمياه والبنك الدولي يوقعان اتفاقية تعاون مشترك',
      title:
        'The Saudi Water Authority and the World Bank Sign Joint Cooperation Agreement',
      titleAr:
        'الهيئة السعودية للمياه والبنك الدولي يوقعان اتفاقية تعاون مشترك',
      imageUrl: '../../assets/images/news/news-19-1.webp', // Assume the image URL
      location:
        this.en == 'ar'
          ? 'الرياض - المملكة العربية السعودية'
          : 'Riyadh - Saudi Arabia',
      dateEn: 'July 10, 2024',
      date: this.en == 'ar' ? 'يوليو 10, 2024' : 'July 10, 2024',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-19-1.webp', // Assume the content image URL
      content: `
            <p>The Saudi Water Authority, represented by His Excellency Engineer Abdullah bin Ibrahim Al-Abdulkarim, has signed a cooperation agreement with the World Bank. This partnership is part of the Ministry of Finance's program for technical cooperation with the World Bank and aims to leverage the Authority’s expertise in developing the water sector and managing water resources to reduce the operational costs of water facilities. The agreement also focuses on investing in accumulated research and engineering expertise to enhance water security through knowledge transfer, experience exchange, and strategic cooperation, contributing to water sustainability goals and sharing its unique experiences with less developed countries.</p>
                </br>
                <p>Key elements of the agreement include documenting the development journey of the water sector in the Kingdom and utilising the capabilities of the Water Technology Innovation Institute and Research Advancement (WTIIRA) to undertake research projects aimed at improving industry economics and reducing long-term environmental impacts. Additionally, the Saudi Water Authority and the World Bank will collaborate to assess the demand for specialised training regionally and internationally, aiming to benefit from the Authority’s capacity to build the skills of personnel working in water facilities.</p>
                </br>
                <p>This agreement underscores the Kingdom’s commitment to achieving sustainable development goals, including “United Nations Goal Six: Clean Water and Sanitation,” by supporting research and innovation efforts to enhance the sustainability of water supplies.</p>
                </br>
            `,
      contentAr: `
            <p> وقعت الهيئة السعودية للمياه ممثلة بمعالي الرئيس المهندس عبدالله بن إبراهيم العبدالكريم، اتفاقية تعاون مع البنك الدولي ضمن برنامج وزارة المالية للتعاون الفني مع البنك الدولي، للاستفادة من خبرات الهيئة في تطوير قطاع المياه والاستفادة من تجربتها في إدارة وتخطيط الموارد المائية، بخفض التكلفة التشغيلية لمرافق المياه، واستثمار الخبرات البحثية والهندسية المتراكمة لتعزيز الأمن المائي، من خلال نقل المعرفة وتبادل الخبرات والتعاون الاستراتيجي، للمساهمة في تحقيق مستهدفات الاستدامة المائية، وتعميم تجاربها المميزة، وإتاحتها للدول الأقل نمواً.</p>
            </br>
            <p> وشملت الاتفاقية عدة بنود من ضمنها توثيق رحلة تطور قطاع المياه في المملكة، وتوظيف إمكانات الذراع البحثي للهيئة، معهد ابتكار تقنيات المياه والأبحاث المتقدمة(WTIIRA)، للقيام بمشاريع بحثية من شأنها تحسين اقتصاديات الصناعة وتقليل التأثيرات البيئية التراكمية طويلة المدى، بالإضافة إلى التعاون بين الهيئة السعودية للمياه والبنك الدولي لتحديد حجم الطلب على التدريب التخصصي إقليمياً ودولياً للاستفادة من إمكانات الهيئة في بناء القدرات للكوادر العاملة بمرافق المياه.</p>
                </br>
                <p>وتأتي هذه الاتفاقية تأكيداً لريادة المملكة نحو تحقيق أهداف التنمية المستدامة ومن ضمنها "الهدف السادس لهيئة الأمم المتحدة: المياه النظيفة والنظافة الصحية" عن طريق دعم جهود البحث والابتكار لجعل إمدادات المياه أكثر استدامة.</p>
            `,
    },
    {
      id: 20,
      shortTitle:
        "Saudi Water Authority Opens Registration for 'Tamkeen' Program",
      shortTitleAr: "الهيئة السعودية للمياه تعلن بدء التسجيل في برنامج 'تمكين'",
      title:
        "Saudi Water Authority Opens Registration for the Fourth Edition of the 'Tamkeen' Program",
      titleAr:
        "الهيئة السعودية للمياه تعلن بدء التسجيل في النسخة الرابعة من برنامج 'تمكين'",
      imageUrl: '../../assets/images/news/news-20.webp',
      location: 'Riyadh - Saudi Arabia',
      dateEn: 'August 5, 2024',
      date: 'August 5, 2024',
      readTime: '4 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-20.webp',
      content: `
                <p>The Saudi Water Authority has announced the beginning of registration for the fourth edition of the "Tamkeen" fresh graduate qualification program. This initiative provides recent graduates with bachelor's and master's degrees the opportunity to enhance their professional and personal skills through on-the-job training. Participants will enjoy benefits such as a monthly stipend, medical and social insurance, and paid leave.</p>
                </br>
                <p>Applicants must meet the eligibility criteria, including a minimum GPA of 4 out of 5, 3 out of 4, or 80%, and must successfully pass all personal interviews and designated tests. Registration will remain open until August 17, 2024.</p>
                </br>
                <p>The "Tamkeen" program is a key initiative by the Authority to enrich the water sector with highly qualified and specialised personnel. It aims to attract top talent among recent graduates, offering rewarding career opportunities for those capable of making a significant impact in their fields. The program also supports the Authority's strategic goal of empowering a generation of distinguished young professionals for future leadership.</p>
                </br>
                <p>The program covers various tracks, including artificial intelligence and data, sustainability and environment, talent management, systems and legislation, beneficiary care, water desalination, marketing and communication, research and innovation, information technology and digital transformation, cybersecurity, strategic project management and planning, business continuity and risk management, financial management, supply chains, and creative design.</p>
                </br>
                <p>The previous edition witnessed 150 trainees graduate from universities across the Kingdom, spanning 15 fields and 22 sectors. Interested candidates can register for the new edition of the program through the Authority's website at the following link: https://www.swa.gov.sa/en/tamkeen.</p>
              `,
      contentAr: `
                <p>أعلنت الهيئة السعودية للمياه، بدء التسجيل في النسخة الرابعة من برنامج تأهيل حديثي التخرج "تمكين" الذي يتيح للملتحقين به من حملة البكالوريوس والماجستير، الحصول على فرص تطويرية على المستوى المهني والشخصي بالتدريب على رأس العمل؛ تمكنهم من التمتع بالمزايا والحوافز التي تشمل: مكافأةً شهريةً، وتأميناً طبياً واجتماعياً، وإجازة مدفوعة الأجر.</p>
                </br>
                <p>وحددت الهيئة شروط التقديم الذي يستمر حتى السابع عشر من أغسطس 2024، بالحصول على معدل لا يقل عن 4 من 5، أو 3 من 4، أو نسبة 80%، واجتياز جميع المقابلات الشخصية والاختبارات المخصصة لها.</p>
                </br>
                <p>ويشكل البرنامج إحدى المبادرات المهمة التي تتبناها الهيئة لرفد قطاع العمل في مجال المياه بالكوادر المؤهلة والمتخصصة، واستقطاب أفضل الكفاءات من حديثي التخرج، ضمن توجهاتها الاستراتيجية في اجتذاب القدرات المميزة، وخلق فرص مهنية مجزية ومغرية للموظفين القادرين على صناعة الفارق، وإحداث البصمة المؤثرة والابتكار في مجال عملهم، وتفعيل دورها الأكاديمي في تمكين جيل من الكفاءات الشابة المميزة للقيادة الناجحة مستقبلاً.</p>
                </br>
                <p>وتشمل مسارات البرنامج: الذكاء الاصطناعي والبيانات، والاستدامة والبيئة، وإدارة المواهب، والأنظمة والتشريعات، والعناية بالمستفيدين، وتحلية المياه، والتسويق والتواصل، والأبحاث والابتكار، وتقنية المعلومات والتحول الرقمي، والأمن السيبراني، وإدارة المشاريع الاستراتيجية والتخطيط، واستمرارية الأعمال وإدارة المخاطر، والإدارة المالية، وسلاسل الإمداد، والتصميم الإبداعي.</p>
                </br>
                <p>وشهدت النسخة الماضية من البرنامج، تخريج 150 متدرباً ومتدربةً من جامعات المملكة كافة، في 15 مجالاً و22 قطاعاً. يمكن التسجيل في النسخة الجديدة من البرنامج عبر موقع الهيئة، من خلال الرابط التالي: https://www.swa.gov.sa/ar/tamkeen</p>
              `,
    },
    {
      id: 21,
      shortTitle: 'Water System Enhances Production in 6 Regions',
      shortTitleAr: 'منظومة المياه تعزز الإنتاج في 6 مناطق',
      title:
        'Water System Enhances Production, Pumping, and Storage in 6 Regions During First Half of 2024',
      titleAr:
        'منظومة المياه تعزز الإنتاج والضخ والخزن في 6 مناطق خلال النصف الأول من 2024م',
      imageUrl: '../../assets/images/news/news-21.webp',
      location: 'Riyadh - Saudi Arabia',
      dateEn: 'August 4, 2024',
      date: this.en == 'ar' ? 'أغسطس 4, 2024' : 'August 4, 2024',

      readTime: '3 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-21.webp',
      content: `
                <p>The Saudi Water Authority has announced significant progress in the water system during the first half of 2024. This includes increased production capacities, enhanced pumping operations, and expanded storage capacities across various regions, achieved through the implementation of new strategic projects aimed at ensuring sustainability and the quality and safety of the water supply.</p>
                </br>
                <p>Production has increased in six key regions: Riyadh, Mecca, the Eastern Region, the Northern Borders, Najran, Qassim, and Tabuk. This was accomplished through 12 purification stations, with daily production capacities exceeding 130,000 cubic meters. The average pumping hours in 12 sub-regions increased to over 2.6 hours, and outages decreased in 11 sub-regions.</p>
                </br>
                <p>This period also saw the commissioning of the Shuaiba production system (phase five), with a production capacity of over 600,000 cubic meters per day of desalinated water. Also, 26 water transfer projects were established, utilizing pipelines with a total length exceeding 1,700 kilometers. The launch and operation of 81 new tanks increased the strategic storage capacity to over 10.8 million cubic meters.</p>
                </br>
                <p>These achievements are part of the Authority's ongoing efforts to enhance the quality and sustainability of water supplies, ensuring continuous availability around the clock to beneficiaries throughout the Kingdom. The Authority remains committed to achieving the highest levels of reliability in water supply security.</p>
              `,
      contentAr: `
                <p>أعلنت الهيئة السعودية للمياه عن تحقيق منظومة المياه تقدماً خلال النصف الأول من عام 2024؛ من خلال زيادة سعات الإنتاج، وتعزيز عمليات الضخ، وتوسيع قدرات الخزن في مختلف المناطق، وذلك من خلال تنفيذ مشاريع استراتيجية جديدة، تهدف إلى تحقيق الاستدامة، وضمان جودة وأمان الإمداد المائي.</p>
                </br>
                <p>وشهدت المنظومة زيادةً في الإنتاج في ست مناطق رئيسية؛ (الرياض، ومكة المكرمة، والمنطقة الشرقية، والحدود الشمالية، ونجران، والقصيم، وتبوك)، عبر 12 محطة تنقية، حيث تجاوزت سعات الإنتاج اليومي أكثر من 130 ألف متر مكعب. وارتفاع متوسط ساعات الضخ في 12 منطقة فرعية إلى أكثر من 2.6 ساعة، وانخفاض الانقطاعات في 11 منطقة فرعية.</p>
                </br>
                <p>كما شهدت هذه الفترة دخول منظومة إنتاج الشعيبة (المرحلة الخامسة) في الخدمة بسعة إنتاج تقدر بأكثر من 600 ألف متر مكعب يومياً من المياه المحلاة؛ وإنشاء 26 مشروعاً لنقل المياه، عبر خطوط أنابيب تجاوزت أطوالها الإجمالية 1700 كيلومتر، بالإضافة إلى تدشين وتشغيل 81 خزاناً جديداً، مما زاد من سعة التخزين الاستراتيجي إلى أكثر من 10.8 مليون متر مكعب.</p>
                </br>
                <p>تأتي هذه النتائج، في سياق جهود الهيئة لتعزيز جودة واستدامة إمدادات المياه، وضمان توفرها على مدار الساعة للمستفيدين في كافة أنحاء المملكة، لتواصل العمل على تحقيق أعلى مستويات الموثوقية في أمن إمدادات المياه.</p>
              `,
    },
    {
      id: 22,
      shortTitle: 'SWA Board Meeting',
      shortTitleAr: 'اجتماع مجلس إدارة الهيئة السعودية للمياه',
      title:
        'SWA Board Holds Inaugural Meeting Led by Minister of Environment, Water, and Agriculture',
      titleAr:
        'مجلس إدارة الهيئة السعودية للمياه يعقد اجتماعه الأول برئاسة معالي وزير البيئة والمياه والزراعة',
      imageUrl: '../../assets/images/news/news-22-1.webp',
      location:
        this.en == 'ar'
          ? 'الرياض - المملكة العربية السعودية'
          : 'Riyadh - Saudi Arabia',
      dateEn: 'August 21, 2024',
      date: this.en == 'ar' ? 'أغسطس 21, 2024' : 'August 21, 2024',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-22-1.webp',
      content: `
                    <p>The Saudi Water Authority (SWA) Council held its first meeting, Wednesday, chaired by His Excellency Eng. Abdulrahman Abdulmohsen AlFadley, Minister of Environment, Water, and Agriculture.</p>
                    </br>
                    <p>The meeting set the stage for defining SWA's future direction, with a sharp focus on transforming the water sector into a global benchmark for sustainable management, service quality enhancement, and national capability development.</p>
                    </br>
                    <p>During this pivotal gathering, the Council ratified SWA's strategic orientations, encapsulating 43 initiatives aimed at excelling across various facets of the water sector. These initiatives include regulatory supervision, beneficiary interests, supply security, compliance, capacity building, economic development, digital transformation, and innovation.</p>
                    </br>
                    <p>The session also covered a comprehensive review of the general and operational performance indicators of both the Council and the executive management. It assessed ongoing models and initiatives that are instrumental in the sector's progress.</p>
                    </br>
                    <p>H.E. AlFadley underscored the transformative strides being made in the water sector and emphasized the need to keep pace with these changes. He highlighted that advancing sustainability and innovation is crucial for aligning with the Saudi Vision 2030.</p>
                    </br>
                    <p>His Excellency Eng. Abdullah bin Ibrahim Al-Abdulkarim, the President of SWA, extended his gratitude to His Excellency the Chairman and the distinguished Council members for their endorsement of the strategic directions, along with its objectives, initiatives, and development models for the water sector in Saudi Arabia.</p>
                    </br>
                    <p>H.E. Al-Abdulkarim noted that these initiatives and objectives reflect the values of sustainability, innovation, responsibility, governance, initiative, and integration, aiming to reshape policies, activate regulations, and safeguard beneficiaries' rights. H.E. stressed the importance of continued efforts to elevate the sector and achieve sustainable objectives that contribute to the Saudi Arabia's vision for citizens well-being and security.</p>
                    <div class="py-5">
                        <div class="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:grid-rows-2 sm:gap-x-6 lg:gap-6">
                            <div class="group relative overflow-hidden rounded-lg sm:row-span-2 transition-all duration-300 ease-in-out hover:scale-105">
                                <img src="../../assets/images/news/news-22-3.webp" alt="image" class="h-full w-full object-cover object-center" />
                                <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                                <div class="absolute inset-0 flex items-end p-6">
                                    <div>
                                        <h3 class="font-semibold text-white">
                                            <a target="_blank" href="../../assets/images/news/news-22-3.webp">
                                                <span class="absolute inset-0"></span>
                                            </a>
                                        </h3>
                                        <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                    </div>
                                </div>
                            </div>
                            <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                                <img  src="../../assets/images/news/news-22-2.webp" alt="image" class="h-full w-full object-cover object-center" />
                                <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                                <div class="absolute inset-0 flex items-end p-6">
                                    <div>
                                        <h3 class="font-semibold text-white">
                                            <a target="_blank" href="../../assets/images/news/news-22-2.webp">
                                                <span class="absolute inset-0"></span>
                                            </a>
                                        </h3>
                                        <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                    </div>
                                </div>
                            </div>
                            <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                                <img  src="../../assets/images/news/news-22-4.webp" alt="image" class="h-full w-full object-cover object-center" />
                                <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                                <div class="absolute inset-0 flex items-end p-6">
                                    <div>
                                        <h3 class="font-semibold text-white">
                                            <a target="_blank" href="../../assets/images/news/news-22-4.webp">
                                                <span class="absolute inset-0"></span>
                                            </a>
                                        </h3>
                                        <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                `,
      contentAr: `
                    <p>عقد مجلس إدارة الهيئة السعودية للمياه اليوم (الأربعاء) اجتماعه الأول، برئاسة معالي وزير البيئة والمياه والزراعة رئيس مجلس الإدارة المهندس عبدالرحمن بن عبدالمحسن الفضلي.</p>
                    </br>
                    <p>واستعرض المجلس جملةً من الموضوعات المرتبطة بالمرحلة المستقبلية للهيئة، وتوجهاتها الاستراتيجية لتطوير قطاع المياه، وتمكينها من القيام بأدوارها ومسؤولياتها، بما يتماشى مع رؤيتها في تقديم نموذج متميز عالميًا في الإدارة المستدامة للمياه، وتحسين جودة الخدمات، وتعزيز القدرات الوطنية، والمساهمة في النمو الاقتصادي.</p>
                    </br>
                    <p>شهد الاجتماع اعتماد التوجهات الاستراتيجية للهيئة، متضمنة 43 مبادرة، تهدف إلى تحقيق رسالتها بالتميز في قطاع المياه، في عدة محاور، تشمل: الإشراف التنظيمي، مصالح المستفيدين، أمن الإمدادات، الالتزام والامتثال، بناء القدرات، تمكين التنمية الاقتصادية، الرقمنة والابتكار.</p>
                    </br>
                    <p>كما استعرض المجلس خلال انعقاده، مؤشرات الأداء العام للمجلس والإدارة التنفيذية والأداء التشغيلي، والنماذج والمبادرات التي يجري العمل عليها.</p>
                    </br>
                    <p>ونوّه معالي رئيس المجلس بالتحول الذي يشهده قطاع المياه في المملكة، وأكد أهمية مواكبته، بما يمكّن من المضي قُدماً نحو تعزيز أهداف الاستدامة والابتكار ومواكبة رؤية السعودية 2030.</p>
                    </br>
                    <p>ووجه معالي رئيس الهيئة السعودية للمياه المهندس عبدالله بن إبراهيم العبدالكريم الشكر لمعالي رئيس مجلس الإدارة وأصحاب السعادة أعضاء المجلس على اعتماد التوجهات الاستراتيجية للهيئة السعودية للمياه، وما تضمنته من أهداف ومبادرات ونماذج لتطوير قطاع المياه والارتقاء بخدماته، انطلاقًا من قيم الاستدامة والابتكار والمسؤولية والمبادرة والحوكمة والتكامل، نحو أهداف استراتيجية تتمحور حول تطوير السياسات، وتفعيل اللوائح والإجراءات، وحماية حقوق المستفيدين ، مؤكدًا الحرص على مواصلة العمل والمبادرات التي تساهم في الارتقاء بالقطاع، وتحقيق أهداف الاستدامة ومواكبة تطلعات القيادة الرشيدة في أمن ورفاه المواطن.</p>
                    <div class="py-5">
                        <div class="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:grid-rows-2 sm:gap-x-6 lg:gap-6">
                            <div class="group relative overflow-hidden rounded-lg sm:row-span-2 transition-all duration-300 ease-in-out hover:scale-105">
                                <img src="../../assets/images/news/news-22-3.webp" alt="image" class="h-full w-full object-cover object-center" />
                                <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                                <div class="absolute inset-0 flex items-end p-6">
                                    <div>
                                        <h3 class="font-semibold text-white">
                                            <a target="_blank" href="../../assets/images/news/news-22-3.webp">
                                                <span class="absolute inset-0"></span>
                                            </a>
                                        </h3>
                                        <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                    </div>
                                </div>
                            </div>
                            <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                                <img src="../../assets/images/news/news-22-2.webp" alt="image" class="h-full w-full object-cover object-center" />
                                <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                                <div class="absolute inset-0 flex items-end p-6">
                                    <div>
                                        <h3 class="font-semibold text-white">
                                            <a target="_blank" href="../../assets/images/news/news-22-2.webp">
                                                <span class="absolute inset-0"></span>
                                            </a>
                                        </h3>
                                        <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                    </div>
                                </div>
                            </div>
                            <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                                <img src="../../assets/images/news/news-22-4.webp" alt="image" class="h-full w-full object-cover object-center" />
                                <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                                <div class="absolute inset-0 flex items-end p-6">
                                    <div>
                                        <h3 class="font-semibold text-white">
                                            <a target="_blank" href="../../assets/images/news/news-22-4.webp">
                                                <span class="absolute inset-0"></span>
                                            </a>
                                        </h3>
                                        <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                `,
    },
    {
      id: 23,
      shortTitle: 'SWA Workshop on Water Transportation',
      shortTitleAr: 'ورشة عمل الهيئة السعودية للمياه حول نقل المياه',
      title:
        'SWA Organizes a Workshop on Developing Water Transportation Services',
      titleAr: 'الهيئة السعودية للمياه تنظم ورشة عمل لتطوير خدمات نقل المياه',
      imageUrl: '../../assets/images/news/news-23-3.webp',
      location:
        this.en == 'ar'
          ? 'الرياض - المملكة العربية السعودية'
          : 'Riyadh - Saudi Arabia',
      dateEn: 'August 22, 2024',
      date: this.en == 'ar' ? 'أغسطس 22, 2024' : 'August 22, 2024',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-23-3.webp',
      content: `
        <p>The Saudi Water Authority (SWA) organized a workshop today in Riyadh to develop water transportation services, focusing on opportunities and solutions for water tankers and distribution points. The event was attended by the National Water Company, private sector partners, and the H.E. the President of the Saudi Water Authority, Engineer Abdullah bin Ibrahim Al-Abdulkareem, along with several leaders from relevant entities.</p>
        </br>
        <p>The workshop aimed to integrate and coordinate ongoing efforts among all sector entities to improve water transportation services in the Kingdom. It also sought to enhance the regulatory framework, coordinate with relevant government agencies, and activate digital technologies and the Internet of Things (IoT) to improve the beneficiary experience. Additionally, it focused on leveraging best practices both locally and internationally.</p>
        </br>
        <p>The workshop also reviewed several roles of the Authority in regulating the water sector and developing services in line with its strategic priorities and directions, from which several supervisory and regulatory initiatives have emerged to ensure water supply and its sustainable management.</p>
        <div class="py-5">
            <div class="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:grid-rows-2 sm:gap-x-6 lg:gap-6">
                <div class="group relative overflow-hidden rounded-lg sm:row-span-2 transition-all duration-300 ease-in-out hover:scale-105">
                    <img src="../../assets/images/news/news-23-3.webp" alt="image" class="h-full w-full object-cover object-center" />
                    <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                    <div class="absolute inset-0 flex items-end p-6">
                        <div>
                            <h3 class="font-semibold text-white">
                                <a target="_blank" href="../../assets/images/news/news-23-3.webp">
                                    <span class="absolute inset-0"></span>
                                </a>
                            </h3>
                            <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                        </div>
                    </div>
                </div>
                <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                    <img src="../../assets/images/news/news-23-1.webp" alt="image" class="h-full w-full object-cover object-center" />
                    <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                    <div class="absolute inset-0 flex items-end p-6">
                        <div>
                            <h3 class="font-semibold text-white">
                                <a target="_blank" href="../../assets/images/news/news-23-1.webp">
                                    <span class="absolute inset-0"></span>
                                </a>
                            </h3>
                            <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                        </div>
                    </div>
                </div>
                <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                    <img src="../../assets/images/news/news-23-2.webp" alt="image" class="h-full w-full object-cover object-center" />
                    <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                    <div class="absolute inset-0 flex items-end p-6">
                        <div>
                            <h3 class="font-semibold text-white">
                                <a target="_blank" href="../../assets/images/news/news-23-2.webp">
                                    <span class="absolute inset-0"></span>
                                </a>
                            </h3>
                            <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      `,
      contentAr: `
        <p>نظمت الهيئة السعودية للمياه، اليوم بالرياض، ورشة عمل لتطوير خدمات نقل المياه: الفرص والحلول للصهاريج وأشياب المياه، بمشاركة شركة المياه الوطنية وشركاء القطاع الخاص، وبحضور معالي رئيس الهيئة السعودية للمياه المهندس عبدالله بن إبراهيم العبدالكريم، وعدد من قيادات الجهات ذات العلاقة.</p>
        </br>
        <p>وتهدف الورشة إلى التكامل وتنسيق الجهود القائمة بين جميع الجهات بالقطاع لتطوير خدمات نقل المياه بالمملكة، وتحسين الإطار التنظيمي، والتنسيق مع الجهات الحكومية المعنية، وتفعيل التقنيات الرقمية وإنترنت الأشياء لتحسين تجربة المستفيدين ، بالإضافة إلى الاستفادة من أفضل الممارسات المحلية والدولية.</p>
        </br>
        <p>كما استعرضت الورشة عدداً من أدوار الهيئة في تنظيم قطاع المياه وتطوير الخدمات المقدمة في إطار أولوياتها وتوجهاتها الاستراتيجية، والمنبثق منها عدد من المبادرات الإشرافية والتنظيمية لتأمين إمدادات المياه والإدارة المستدامة لها.</p>
        <div class="py-5">
            <div class="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:grid-rows-2 sm:gap-x-6 lg:gap-6">
                <div class="group relative overflow-hidden rounded-lg sm:row-span-2 transition-all duration-300 ease-in-out hover:scale-105">
                    <img src="../../assets/images/news/news-23-3.webp" alt="image" class="h-full w-full object-cover object-center" />
                    <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                    <div class="absolute inset-0 flex items-end p-6">
                        <div>
                            <h3 class="font-semibold text-white">
                                <a target="_blank" href="../../assets/images/news/news-23-3.webp">
                                    <span class="absolute inset-0"></span>
                                </a>
                            </h3>
                            <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                        </div>
                    </div>
                </div>
                <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                    <img src="../../assets/images/news/news-23-1.webp" alt="image" class="h-full w-full object-cover object-center" />
                    <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                    <div class="absolute inset-0 flex items-end p-6">
                        <div>
                            <h3 class="font-semibold text-white">
                                <a target="_blank" href="../../assets/images/news/news-23-1.webp">
                                    <span class="absolute inset-0"></span>
                                </a>
                            </h3>
                            <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                        </div>
                    </div>
                </div>
                <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                    <img src="../../assets/images/news/news-23-2.webp" alt="image" class="h-full w-full object-cover object-center" />
                    <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                    <div class="absolute inset-0 flex items-end p-6">
                        <div>
                            <h3 class="font-semibold text-white">
                                <a target="_blank" href="../../assets/images/news/news-23-2.webp">
                                    <span class="absolute inset-0"></span>
                                </a>
                            </h3>
                            <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      `,
    },
    {
      id: 24,
      shortTitle: 'SWA Imposes Fines',
      shortTitleAr: 'الهيئة تفرض غرامات',
      title: 'SWA Imposes Over One Million Riyals in Fines on 24 Violators',
      titleAr:
        'الهيئة السعودية للمياه تصدر غرامات مالية بأكثر من مليون ريال في حق (٢٤) مخالفاً',
      imageUrl: '../../assets/images/logos/logo tall.webp',
      location: this.en == 'ar' ? 'المملكة العربية السعودية' : 'Saudi Arabia',
      dateEn: 'August 26, 2024',
      date: this.en == 'ar' ? 'أغسطس 26, 2024' : 'August 26, 2024',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: '../../assets/images/logos/logo side.webp',
      content: `
          <p>Saudi Water Authority (SWA), represented by the committee to examine and adjudicate violations of the Water Law related to the jurisdiction of SWA, has issued a series of decisions regarding violations that were detected and referred to the committee by authorized enforcement bodies.</p>
          </br>
          <p>The decisions included total financial fines exceeding one million riyals against 24 violators. These penalties are in accordance with Paragraphs (12) and (14) of Article 67 of the Water Law, which stipulates unlawful connections to the water and sewage networks and damage to licensed equipment and devices.</p>
          </br>
          <p>SWA emphasized the importance of adhering to the provisions of the Water Law and its regulations when obtaining water and sewage services, stressing the necessity of not tampering with water meters.</p>
          </br>
          <p>SWA will also continue its inspection and monitoring rounds on an ongoing basis to detect such practices that violate the provisions of the Water Law and take legal action against the violators.</p>
          </br>
          <p>In order to improve the quality of life throughout the Kingdom and support Saudi Vision 2030, the SWA aims to increase compliance with water sector laws and regulations as one of its strategic objectives. This will ensure that water is delivered with the highest efficiency and quality, in accordance with international standards.</p>
        `,
      contentAr: `
          <p>أصدرت الهيئة السعودية للمياه ممثلة بلجنة النظر والفصل في مخالفات أحكام نظام المياه المتعلقة باختصاص الهيئة، مجموعة من القرارات حيال المخالفات التي تم ضبطها ورفعها إلى اللجنة، من قبل جهات الضبط المخولة.</p>
          </br>
          <p>وشملت القرارات غرامات مالية إجمالية بما يتجاوز (مليون) ريال لعدد (٢٤) مخالفاً، وذلك وفقًا لأحكام الفقرتين (12) و(14) من المادة (67) من نظام المياه، والمتضمنة "التوصيل بشبكة المياه والصرف الصحي بطريقة غير نظامية"، و"إلحاق الضرر بمعدات وأجهزة المرخص له".</p>
          </br>
          <p>وأكدت الهيئة أهمية الالتزام بأحكام نظام المياه ولوائحه بالحصول على خدمات المياه والصرف الصحي، مشددة على ضرورة عدم العبث بعدادات المياه.</p>
          </br>
          <p>كما ستواصل الهيئة جولاتها التفتيشية والرقابية بشكل مستمر، لضبط مثل هذه الممارسات المخالفة لأحكام نظام المياه واتخاذ الإجراءات النظامية بحق المخالفين.</p>
          </br>
          <p>الجدير بالذكر أن الهيئة تعمل على تنظيم قطاع المياه والإشراف عليه؛ لتعزيز حماية مصالح المستفيدين، ودعم استدامة الموارد المائية وسلسلة الإمداد، بالإضافة إلى تعزيز الأمن المائي في المملكة، كما تسعى من خلال استراتيجيتها إلى تعزيز الالتزام بالقوانين واللوائح في قطاع المياه، لضمان توفير خدمات مياه عالية الكفاءة والجودة، بما يتماشى مع أعلى المعايير العالمية، لتحقيق مستهدفات رؤية السعودية 2030.</p>
        `,
    },
    {
      id: 25,
      shortTitle: 'Water Sector Enhances Service Quality',
      shortTitleAr: 'منظومة المياه تعزز جودة الخدمات',
      title:
        'Water Sector Enhances Service Quality, Doubles Production in Dawadmi and Afif',
      titleAr:
        'منظومة المياه تعزز جودة الخدمات وتضاعف الإنتاج في محافظتي الدوادمي وعفيف',
      imageUrl: '../../assets/images/logos/logo tall.webp',
      location: this.en == 'ar' ? 'المملكة العربية السعودية' : 'Saudi Arabia',
      dateEn: 'September 01, 2024',
      date: this.en == 'ar' ? 'سبتمبر 01, 2024' : 'September 01, 2024',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: '../../assets/images/logos/logo side.webp',
      content: `
          <p>The water sector has recently improved water supply in Dawadmi and Afif, doubling production to 50,000 cubic meters per day—a 28,000 cubic meter increase—thanks to innovative initiatives that maximize existing assets without significant new investments. These improvements include enhanced hydraulic operations using national engineering expertise, leading to extended pumping hours across 54 centers and villages.</p>
          </br>
          <p>These efforts are part of a comprehensive strategy within the water sector, which focuses on planning, executing large infrastructure projects, and continuously seeking innovative engineering solutions to boost service reliability and operational efficiency. The Saudi Water Authority (SWA) oversees coordination across the sector, ensuring alignment with the National Water Strategy to sustainably manage water supply and protect non-renewable resources.</p>
          </br>
          <p>It is worth noting that the water system in the Kingdom serves 1,430 populated areas, with a production capacity of 11.5 million cubic meters of water per day. The strategic and operational storage capacity exceeds 40 million cubic meters, supported by transportation systems that span more than 14,000 kilometers. Additionally, the distribution network extends over 130,000 kilometers, and the sewage network covers more than 55,000 kilometers.</p>
        `,
      contentAr: `
          <p>ضمن جهود منظومة المياه للارتقاء بمستوى الخدمات، ورفع الكفاءة التشغيلية، وتعظيم الاستفادة من الأصول القائمة، استطاعت -مؤخراً- تعزيز إمدادات المياه لمحافظتي الدوادمي وعفيف، عبر عدد من المبادرات لإيجاد حلول مبتكرة، تعظم الاستفادة من الأصول القائمة، وزيادة قدراتها وسعاتها دون استثمارات كبيرة في الأصول، وعبر تحسين العمليات الهيدروليكية، بحلول هندسية بالاستعانة بالقدرات الهندسية الوطنية التي يمتلكها القطاع.</p>
          </br>
          <p>ونتج عن هذا تحقيق أثر كبير، عبر زيادة كميات المياه المنتجة والمنقولة من محطة تنقية الدوادمي، بحيث تم مضاعفة كميات الإنتاج، لتصل إلى 50 ألف متر مكعب يومياً، بزيادة بلغت 28 ألف متر مكعب يومياً من المياه المنتجه والمنقولة والموزعة، حيث عززت شركة المياه الوطنية، عدد ساعات الضخ في المحافظة، لتشمل 54 مركزاً وقرية.</p>
          </br>
          <p>وتأتي هذه العمليات والمبادرات في إطار العمل التكاملي في قطاع المياه، الذي ينطلق من التخطيط، ثم التنفيذ لمشاريع البنى التحتية العملاقة التي يتبعها سعي دائم ومستمر لإيجاد الحلول الهندسية الابتكارية التي تساهم في الارتقاء بالخدمات والموثوقية، وزيادة الكفاءة التشغيلية، مع ضمان المحافظة على سلامة الأصول -بعد توفيق الله- بعمل متكامل يجمع الجهات المعنية كافة في القطاع، ابتداءً من الإنتاج عبر تحلية المياه وشركات القطاع الخاص، ثم النقل والخزن عبر شركة نقل وتقنيات المياه، ومن ثم التوزيع والمعالجة عبر شركة المياه الوطنية وشركات القطاع الخاص، ومن ثم إعادة الاستخدام عبر المؤسسة العامة للري، وبوجود الشركة السعودية لشراكات المياه كمشترٍ رئيس.</p>
          </br>
          <p>ويتم تنظيم وتنسيق الجهود ومتابعة الكفاءة -مؤخراً- عبر الهيئة السعودية للمياه مع الجهات العاملة كافة في القطاع على طول سلسلة الإمداد، وفق الاستراتيجية الوطنية للمياه، وخطط العرض والطلب، ومزيج المياه التي تديرها وزارة البيئة والمياه والزراعة.</p>
          </br>
          <p>وتستهدف الاستراتيجية الوطنية للمياه تحقيق مواءمة شاملة في خطة العرض والطلب، وتوفير استدامة إمدادات المياه، بتعزيز مصادرها الأساسية، والحفاظ على مصادرها غير المتجددة، بتحسين جودة وكفاءة إدارتها.</p>
          </br>
          <p>يذكر أن منظومة المياه في المملكة تصل بخدماتها إلى 1430 تجمع سكاني، عبر سعات انتاج تبلغ 11.5 مليون متر مكعب يومياً للمياه، وخزن استراتيجي وتشغيلي يقدر بأكثر من 40 مليون متر مكعب ومنظومات نقل تصل أطوالها لأكثر من 14 ألف كيلومتر، وشبكة توزيع تزيد على 130 ألف كيلومتر وشبكة صرف تزيد عن 55 ألف كيلومتر.</p>
        `,
    },
    {
      id: 26,
      shortTitle: 'Saudi Water Authority Conference',
      shortTitleAr: 'مؤتمر الهيئة السعودية للمياه',
      title:
        'Saudi Water Authority Announces 3rd Innovation-Driven Water Sustainability Conference',
      titleAr:
        'الهيئة السعودية للمياه تعلن موعد النسخة الثالثة من مؤتمر "الابتكار في قطاع المياه"',
      imageUrl: '../../assets/images/news/news26.webp',
      location: this.en == 'ar' ? 'المملكة العربية السعودية' : 'Saudi Arabia',
      dateEn: 'September 09, 2024',
      date: this.en == 'ar' ? 'سبتمبر 09, 2024' : 'September 09, 2024',
      readTime: this.en == 'ar' ? '4 دقائق للقراءة' : '4 mins Read Time',
      contentImageUrl: '../../assets/images/news/news26.webp',
      content: `
        <p>The Saudi Water Authority (SWA) has announced that the 3rd session of the "Innovation-Driven Water Sustainability" Conference will be held from November 25 to 27 in Jeddah, under the patronage of His Excellency Eng. Abdulrahman bin Abdulmohsen Al-Fadley, Minister of Environment, Water, and Agriculture. The Conference will bring together a distinguished group of experts, innovators, and researchers, as well as leading entities in the scientific, economic, and innovation sectors, and the water industry from +20 countries.</p>
        </br>
        <p>This new edition of the Conference aims to broaden the horizons and topics to cover various aspects of innovation, technologies, water solutions, and sustainability. It is expected to attract more than 2,000 attendees and feature over 40 participating entities in the accompanying exhibition, in continuation to the success of the previous two sessions, which resulted in numerous initiatives, solutions, scientific projects, and agreements to develop the future of water and sustainability worldwide.</p>
        </br>
        <p>The Conference 3rd session is set to cover new dimensions in innovation and technology, as well as the future of water in light of the rapidly changing global landscape. It will also witness a fierce creative competition among innovators, developers, research centers, universities, and water industry companies, both locally and internationally, to win the Global Prize for Innovation in Water Desalination (GPID), organized by the SWA in partnership with its private sector partners for the second consecutive year.</p>
        </br>
        <p>This session of the Conference discusses the latest global practices and innovative solutions in the water industry, with the participation of +280 experts, scientists, and specialists, who emphasize the pivotal role of innovation in accelerating the future prosperity of water and achieving the Sustainable Development Goals for water and the environment. Through these experts, more than 30 scientific papers will be presented.</p>
        </br>
        <p>For the first time, the Conference will witness the launch of the "Water Hackathon", organized by the Saudi Water Innovation Center in partnership with leading representatives of the water sector in the Kingdom. This event aims to create a global, exciting, and competitive environment that fosters innovation and sustainability among participating teams. The Hackathon will enrich the competitive tracks to develop solutions and technologies tailored to address water challenges, promote collaboration among innovators from around the world, and facilitate the exchange of effective ideas and solutions that anticipate future water challenges and enhance sustainability, water security, and environmental protection.</p>
        </br>
        <p>The Saudi Water Authority announced that the next session of the Conference will honor a group of innovators working in the Kingdom's water sector. This recognition aims to highlight their efforts and contributions in achieving economic, social, or technological value-addition, reflecting the significant role of innovation in improving the quality of life and enhancing water sustainability in the Kingdom.</p>
        </br>
        <p>Through organizing this Conference, the SWA aims to share the impact of innovation in promoting sustainable growth and to highlight the Kingdom's commitment to sustainability as a cornerstone of its vision across all sectors, including the water sector. The SWA seeks to translate this commitment into tangible actions and on-the-ground results that enhance the Kingdom's leadership and position.</p>
      `,
      contentAr: `
        <p>أعلنت الهيئة السعودية للمياه، موعد النسخة الثالثة من مؤتمر الابتكار في قطاع المياه، المقرر انعقادها خلال الفترة من 25 إلى 27 نوفمبر المقبل في مدينة جدة، برعاية معالي وزير البيئة والمياه والزراعة المهندس عبدالرحمن بن عبدالمحسن الفضلي، وبمشاركة نخبة من الخبراء والمبتكرين والباحثين، ومجموعة من الجهات الرائدة في المجالات العلمية والاقتصادية والابتكار وصناعة المياه من داخل المملكة وخارجها، من أكثر من 20 دولة.</p>
        </br>
        <p>ويستهدف المؤتمر في نسخته الجديدة، فتح المزيد من الآفاق والمحاور لتغطية أوجه الاهتمام بالابتكار والتقنيات وحلول المياه والاستدامة، حيث يتوقع أن يتجاوز عدد الحضور 2000 زائر، متضمنًا مشاركة أكثر من 40 جهة خلال المعرض المصاحب، وذلك امتدادًا لما حققته النسختان الماضيتان من نجاحاتٍ أثمرت العديد من المبادرات والحلول والمشاريع العلمية، وعدداً كبيراً من الاتفاقيات لتطوير مستقبل المياه والاستدامة في العالم.</p>
        </br>
        <p>ومن المقرر أن تغطي ندوات ومحاور النسخة الثالثة من المؤتمر، الأبعاد الجديدة في الابتكار والتقنيات، ومستقبل المياه، في ظل المتغيرات التي يشهدها العالم بشكل متسارع. كما سيشهد تنافساً إبداعياً محموماً بين المبتكرين والمطورين، ومراكز الأبحاث، والجامعات، والشركات العاملة في صناعة المياه محليًّا ودوليًّا، للفوز بجائزة الابتكار العالمية في مجالات المياه، التي تنظمها الهيئة بالشراكة مع شركائها من القطاع الخاص للسنة الثانية على التوالي.</p>
        </br>
        <p>وتناقش جلسات المؤتمر في هذه النسخة، أحدث الممارسات العالمية والحلول الابتكارية في صناعة المياه، بمشاركة أكثر من 280 من الخبراء والعلماء والمتخصصين، الذين يفندون الدور المحوري الذي يلعبه الابتكار في تسريع ازدهار مستقبل المياه، ويعوّل من خلاله على تحقيق أهداف التنمية المستدامة للمياه والبيئة، ليقدموا من خلالها أكثر من 30 ورقة علمية.</p>
        </br>
        <p>وسيشهد المؤتمر ولأول مرة، إطلاق "هاكثون المياه"، الذي ينظمه مركز الابتكار السعودي لتقنيات المياه، بالشراكة مع أبرز ممثلي قطاعات المياه في المملكة، لخلق منافسات إبداعية عالمية في أجواء حماسية، تستهدف تعزيز قيم الابتكار وحلول الاستدامة بين الفرق المشاركة، وإثراء مسارات التنافس لتطوير الحلول والتقنيات المخصصة لمواجهة التحديات المائية، وتعزيز التعاون بين المبتكرين من أنحاء العالم كافة، وتبادل الأفكار والحلول الفعالة التي تستشرف تحديات المياه، وتعزز ممكنات الاستدامة وأمن المياه والبيئة.</p>
        </br>
        <p>كما أعلنت الهيئة السعودية للمياه عن تكريم المؤتمر في دورته المقبلة، مجموعة من المبتكرين العاملين في قطاع المياه في المملكة، والإشارة إلى جهودهم وأدوارهم في تحقيق قيمة مضافة اقتصادياً أو اجتماعيًا أو تقنياً، تعكس الدور البارز الذي يلعبه الابتكار في تحسين جودة الحياة، وتعزيز استدامة المياه في المملكة.</p>
        </br>
        <p>وتتطلع الهيئة السعودية للمياه، من خلال تنظيمها لهذا المؤتمر، إلى مشاركة الأثر الذي يصنعه الابتكار في تعزيز النمو المستدام، وإبراز التزام المملكة بتحقيق الاستدامة وأهميتها كركيزة أساسية لرؤيتها في القطاعات كافة، ومن ضمنها قطاع المياه، وتحويل ذلك إلى إجراءات ملموسة ومخرجات على أرض الواقع، تعزز ريادة المملكة ومكانتها.</p>
      `,
    },
    {
      id: 27,
      shortTitle: 'SWA and Board of Grievances Sign Agreement',
      shortTitleAr: '"الهيئة السعودية للمياه" و"ديوان المظالم" يوقعان اتفاقية',
      title:
        'Saudi Water Authority, Board of Grievances Sign Agreement for Direct Integration and Joint Digital Integration',
      titleAr:
        '"الهيئة السعودية للمياه" و"ديوان المظالم" يوقعان اتفاقية للربط المباشر والتكامل الرقمي المشترك بين المنصات الإلكترونية لدى الطرفين',
      imageUrl: '../../assets/images/news/news-27-1.webp',
      location:
        this.en == 'ar'
          ? 'الرياض - المملكة العربية السعودية'
          : 'Riyadh - Saudi Arabia',
      dateEn: 'September 09, 2024',
      date: this.en == 'ar' ? 'سبتمبر 09, 2024' : 'September 09, 2024',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-27-1.webp',
      content: `
          <p>The Saudi Water Authority (SWA) and the Board of Grievances have signed a cooperation agreement aimed at achieving direct integration and electronic connectivity between the internal platform of the SWA and the Board's administrative execution platform. This is to facilitate the submission of execution requests on behalf of the Authority at the Board's headquarters in Riyadh.</p>
          </br>
          <p>The signing was represented by Ali Al-Ahaideb, the Secretary-General of the Administrative Judiciary Council, on behalf of the Board, and Mr. Saad Al-Muhaigl, the Vice President for Legal Affairs and Governance, on behalf of the SWA.</p>
          </br>
          <p>This agreement contributes to organizing the mechanism for direct linking and joint digital integration between the electronic platforms of both parties and developing judicial services related to administrative execution orders, in accordance with the execution system in front of the Board of Grievances and its executive regulations.</p>
          </br>
          <p>This agreement is in enforcement of a decision by the Administrative Judicial Council, stipulating that execution requests on behalf of administrative entities must be submitted through direct integration and electronic connectivity with the administrative execution platform and other joint government platforms, and no request will be accepted unless it is linked with an electronic platform.</p>
          <div class="py-5">
              <div class="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:grid-rows-2 sm:gap-x-6 lg:gap-6">
                  <div class="group relative overflow-hidden rounded-lg sm:row-span-2 transition-all duration-300 ease-in-out hover:scale-105">
                      <img src="../../assets/images/news/news-27-2.webp" alt="image" class="h-full w-full object-cover object-center" />
                      <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                      <div class="absolute inset-0 flex items-end p-6">
                          <div>
                              <h3 class="font-semibold text-white">
                                  <a target="_blank" href="../../assets/images/news/news-27-2.webp">
                                      <span class="absolute inset-0"></span>
                                  </a>
                              </h3>
                              <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                          </div>
                      </div>
                  </div>
                  <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                      <img src="../../assets/images/news/news-27-4.webp" alt="image" class="h-full w-full object-cover object-center" />
                      <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                      <div class="absolute inset-0 flex items-end p-6">
                          <div>
                              <h3 class="font-semibold text-white">
                                  <a target="_blank" href="../../assets/images/news/news-27-4.webp">
                                      <span class="absolute inset-0"></span>
                                  </a>
                              </h3>
                              <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                          </div>
                      </div>
                  </div>
                  <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                      <img src="../../assets/images/news/news-27-3.webp" alt="image" class="h-full w-full object-cover object-center" />
                      <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                      <div class="absolute inset-0 flex items-end p-6">
                          <div>
                              <h3 class="font-semibold text-white">
                                  <a target="_blank" href="../../assets/images/news/news-27-3.webp">
                                      <span class="absolute inset-0"></span>
                                  </a>
                              </h3>
                              <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
        `,
      contentAr: `
          <p>وقّعت الهيئة السعودية للمياه وديوان المظالم اتفاقية تعاون؛ بهدف تحقيق الربط المباشر والتكامل الإلكتروني مع المنصة الداخلية لدى الهيئة، بمنصة التنفيذ الإدارية، وذلك لتقديم طلبات التنفيذ لصالح الهيئة، بمقر الديوان بالرياض.</p>
          </br>
          <p>مثـّل الديوان في التوقيع الأمين العام لمجلس القضاء الإداري الدكتور علي الأحيدب، ومن جانب الهيئة وكيل الرئيس للشؤون القانونية والحوكمة الأستاذ سعد المعيقل.</p>
          </br>
          <p>وتساهم هذه الاتفاقية في تنظيم آلية الربط والتكامل الرقمي المشترك بين المنصات الإلكترونية لدى الطرفين، وتطوير الخدمات القضائية المرتبطة بأحكام التنفيذ الإداري، وفق نظام التنفيذ أمام ديوان المظالم ولائحته التنفيذية.</p>
          </br>
          <p>تأتي هذه الاتفاقية إنفاذاً لقرار مجلس القضاء الإداري رقم (12/1444/سادس عشر) وتاريخ 16/12/1444هـ، المتضمن أن يتم تقديم طلبات التنفيذ لصالح الجهات الإدارية، من خلال الربط المباشر والتكامل الإلكتروني بمنصة التنفيذ الإدارية والمنصات الحكومية المشتركة، وعدم قبول أي طلب يتقدم دون الربط مع منصة إلكترونية.</p>
          <div class="py-5">
              <div class="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:grid-rows-2 sm:gap-x-6 lg:gap-6">
                  <div class="group relative overflow-hidden rounded-lg sm:row-span-2 transition-all duration-300 ease-in-out hover:scale-105">
                      <img src="../../assets/images/news/news-27-2.webp" alt="image" class="h-full w-full object-cover object-center" />
                      <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                      <div class="absolute inset-0 flex items-end p-6">
                          <div>
                              <h3 class="font-semibold text-white">
                                  <a target="_blank" href="../../assets/images/news/news-27-2.webp">
                                      <span class="absolute inset-0"></span>
                                  </a>
                              </h3>
                              <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                          </div>
                      </div>
                  </div>
                  <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                      <img src="../../assets/images/news/news-27-4.webp" alt="image" class="h-full w-full object-cover object-center" />
                      <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                      <div class="absolute inset-0 flex items-end p-6">
                          <div>
                              <h3 class="font-semibold text-white">
                                  <a target="_blank" href="../../assets/images/news/news-27-4.webp">
                                      <span class="absolute inset-0"></span>
                                  </a>
                              </h3>
                              <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                          </div>
                      </div>
                  </div>
                  <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                      <img src="../../assets/images/news/news-27-3.webp" alt="image" class="h-full w-full object-cover object-center" />
                      <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                      <div class="absolute inset-0 flex items-end p-6">
                          <div>
                              <h3 class="font-semibold text-white">
                                  <a target="_blank" href="../../assets/images/news/news-27-3.webp">
                                      <span class="absolute inset-0"></span>
                                  </a>
                              </h3>
                              <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
        `,
    },

    {
      id: 29,
      shortTitle: 'Water Sector Boosts Services for Beneficiaries in Al-Aflaj',
      shortTitleAr: '"منظومة المياه تضاعف قدرات الانتاج في محافظة الأفلاج ',
      title: 'Water Sector Boosts Services for Beneficiaries in Al-Aflaj',
      titleAr: '"منظومة المياه تضاعف قدرات الانتاج في محافظة الأفلاج',
      imageUrl: '../../assets/images/news/news-28-1.webp',
      location:
        this.en == 'ar'
          ? 'الرياض - المملكة العربية السعودية'
          : 'Riyadh - Saudi Arabia',
      dateEn: 'September 12, 2024',
      date: this.en == 'ar' ? 'سبتمبر 12, 2024' : 'September 12, 2024',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-28-1.webp',
      content: `
   <p>
    The water sector has enhanced its services in Al-Aflaj Governorate by doubling the amount of water produced and transported from the Al-Aflaj purification plant to 22,000 cubic meters per day, representing a 175% increase compared to previous quantities.
  </p>
  <br/>
  <p>
    The system successfully increased its operational capacities and improved the level of services and its production capacity by upgrading and rehabilitating the sand filters at the plant, boosting the efficiency of production units and their components, and enhancing the overall performance of the production units at the station.
  </p>
  <br/>
  <p>
    These operations and initiatives aim to ensure the sustainability and reliability of water resources by improving the operational efficiency of the station’s systems, rehabilitating water sources, and empowering national cadres.
  </p>
  <br/>
  <p>
    These efforts are being carried out under the supervision of the Saudi Water Authority and within the framework of the collaborative work between "Water Desalination" and the "National Water Company" to elevate and develop the level of services provided, in line with the National Water Strategy and supply and demand plans managed by the Ministry of Environment, Water, and Agriculture. The goal is to enhance the quality and sustainability of water supplies and ensure continuous availability around the clock for beneficiaries across the Kingdom.
  </p>
  <br/>
  <p>
    It is worth noting that the water system in the Kingdom serves 1,430 residential communities, with a production capacity of 11.5 million cubic meters per day, strategic and operational storage of over 40 million cubic meters, transmission systems extending over 14,000 kilometers, a distribution network of 130,000 kilometers, and a sewage network exceeding 55,000 kilometers.
  </p>
      `,
      contentAr: `
       <p>
    عززت منظومة المياه خدماتها في محافظة الأفلاج، بمضاعفة كميات المياه المنتجة والمنقولة من محطة تنقية الأفلاج إلى 22 ألف متر مكعب يومياً، بزيادة 175% عن الكميات السابقة.
    وتمكنت المنظومة من زيادة قدراتها التشغيلية ورفع مستوى خدماتها وسعاتها، عبر أعمال تحسين وتأهيل الفلاتر الرملية للمحطة، ورفع كفاءة وحدات الإنتاج وملحقاتها، ورفع كفاءة وحدات الإنتاج بالمحطة.
    وتعزز هذه العمليات والمبادرات ضمان استدامة الموارد المائية وموثوقيتها، من خلال رفع الكفاءة التشغيلية لأنظمة المحطة، وتأهيل مصادر المياه وتمكين الكوادر الوطنية.
  </p>
  <br/>
  <p>
    وتأتي هذه الجهود بمتابعة وإشراف من الهيئة السعودية للمياه، وضمن العمل التكاملي بين "أعمال تحلية المياه" و"شركة المياه الوطنية"، للارتقاء بمستوى الخدمات المقدمة وتطويرها، وفق الاستراتيجية الوطنية للمياه وخطط العرض والطلب، التي تديرها وزارة البيئة والمياه والزراعة بهدف تعزيز جودة واستدامة إمدادات المياه، وضمان توافرها على مدار الساعة للمستفيدين في أنحاء المملكة كافة.
  </p>
  <br/>
  <p>
    يذكر أن خدمات منظومة المياه في المملكة تصل إلى 1430 تجمعاً سكانياً، بسعات إنتاج 11.5 مليون متر مكعب يومياً، وخزن استراتيجي وتشغيلي بأكثر من 40 مليون متر مكعب، ومنظومات نقل تتجاوز أطوالها 14 ألف كيلومتر، وشبكة توزيع بلغت 130 ألف كيلومتر، وشبكة صرف تزيد على 55 ألف كيلومتر.
  </p>
  <br/>

      `,
    },

    {
      id: 30,
      shortTitle:
        'SWA President: Royal Speech Emphasizes Saudi Vision 2030’s Role in Empowering Citizens and Leading the Nation ',
      shortTitleAr: 'الخطاب الملكي يؤكد دور رؤية السعودية 2030',
      title:
        'SWA President: Royal Speech Emphasizes Saudi Vision 2030’s Role in Empowering Citizensand Leading the Nation ',
      titleAr:
        'الخطاب الملكي يؤكد دور رؤية السعودية 2030 في تمكين المواطن وريادة الوطن',
      imageUrl: '../../assets/images/news/news-30-1.webp',
      location:
        this.en == 'ar'
          ? 'الرياض - المملكة العربية السعودية'
          : 'Riyadh - Saudi Arabia',
      dateEn: 'September 19 , 2024',
      date: this.en == 'ar' ? 'سبتمبر 19 , 2024' : 'September 19 , 2024',
      readTime: this.en == 'ar' ? '5 دقائق للقراءة' : '5 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-30-1.webp',
      content: `
      <p>
    His Excellency The President of the Saudi Water Authority (SWA), Eng. Abdullah bin Ibrahim Al-Abdulkarim, expressed his pride in the royal speech delivered on behalf of the Custodian of the Two Holy Mosques by His Royal Highness Prince Mohammed bin Salman bin Abdulaziz Al Saud, Crown Prince and Prime Minister. The speech highlighted the remarkable achievements of Saudi Vision 2030, gained within a record time and with incredible momentum, enabling Saudi Arabia to attain a leading international position across various fields. It also underscored the significant impact of Saudi Vision 2030 in advancing the Kingdom in several global indicators and achieving economic balance that enhances national stability and the well-being of its citizens.
  </p>
  <br/>
  <p>
    In a statement on this occasion, H.E. SWA President said: "The royal speech affirmed the central role of the citizen and the importance of empowering them in shaping the future of the nation. The citizen is both the foundation and goal of Saudi Vision 2030, reflecting the leadership's steadfast commitment to the role of its people and its dedication to achieving the highest quality of life."
  </p>
  <br/>
  <p>
    H.E. Al-Abdulkarim added: "The promising outcomes mentioned in the speech regarding the rapid progress of Saudi Vision 2030's objectives are the result of a firm will for change, genuine passion for development, and a deep belief in its goals and outputs. This progress is supported by exemplary planning and direct supervision from HRH the Crown Prince, who has made the Kingdom's rightful place and the well-being of its citizens a non-negotiable priority."
  </p>
  <br/>
  <p>
    H.E. the President also noted: "The royal speech highlighted the importance of innovation, education, and knowledge as core values of Saudi Vision 2030. The Kingdom’s growing global trust has made it a top destination for major international centers and companies, as evidenced by its selection to host Expo 2030 and its preparations to host the FIFA World Cup in 2034, among other events."
  </p>
  <br/>
  <p>
    In conclusion, H.E. emphasized that the recognition of citizens' achievements and the empowerment of national talents is a testament to the leadership's efforts to strengthen the role of citizens as key contributors to sustainable development. This includes providing the necessary educational and training opportunities to develop skills and competencies. The Saudi Water Authority believes in this role and actively promotes empowerment across all sectors of the water system, in alignment with the leadership's vision and in fulfillment of the core objectives of Saudi Vision 2030.
  </p>
`,
      contentAr: `
        <p>
          عبَّر معالي رئيس الهيئة السعودية للمياه المهندس عبدالله بن إبراهيم العبدالكريم، عن اعتزازه بمضامين الخطاب الملكي الذي ألقاه نيابة عن خادم الحرمين الشريفين، ولي العهد رئيس مجلس الوزراء صاحب السمو الملكي الأمير محمد بن سلمان -حفظهما الله-، والذي جسد الإنجازات التي حققتها رؤية السعودية 2030 خلال فترة قياسية وبتسارع مُذهل، مما مكّنها من اعتلاء مكانة ريادية دولية في المجالات كافة، والأثر الذي أحدثته في تقدم المملكة ضمن عدة مؤشرات عالمية، وتحقيق توازن اقتصادي يعزز استقرار الوطن ورفاه المواطن.
        </p>
        <br/>
        <p>
          وقال معاليه: "أكد الخطاب الملكي، مكانة المواطن وأهمية تمكينه في رسم مستقبل بلاده، وأنه ركيزة لرؤية السعودية 2030 وهدف لها، وقد جسّد هذا الالتزام الراسخ إيمان القيادة الرشيدة بدور المواطن، وحرصها على تحقيق أعلى درجات جودة الحياة".
        </p>
        <br/>
        <p>
          وأضاف معاليه: إن المبشرات التي حملها الخطاب حول ما تحقق من مستهدفات رؤية السعودية 2030 على هذا النحو المتسارع، جاءت نتيجة لعزيمة جادة في التغيير، وشغف حقيقي في التطوير، وإيمان راسخ بأهدافها ومخرجاتها، يعضده تخطيط نموذجي وإشراف مباشر من سمو ولي العهد -يحفظه الله-.
        </p>
        <br/>
        <p>
          وأضاف: "أبرز الخطاب الملكي أهمية الابتكار والتعليم والمعرفة كقيم أساسية في رؤية السعودية 2030، وما تحظى به المملكة من ثقة عالمية كبيرة، جعلها من الوجهات الأولى للمراكز العالمية والشركات الكبرى، وهو ما يتجلى في اختيارها لاستضافة إكسبو 2030، واستعدادها لتنظيم كأس العالم 2034 وغيرها من المناسبات ".
        </p>
        <br/>
        <p>
          واختتم معاليه حديثه بالإشارة إلى أن الإشادة بإنجازات المواطن، وتمكين الكفاءات، جاءت لتؤكد سعي القيادة الرشيدة إلى تعزيز دور المواطن كمساهم رئيسي في التنمية المستدامة، وتوفير الفرص التعليمية والتدريبية اللازمة لتطوير المهارات والكفاءات، وهو دور تؤمن به وتتبناه الهيئة السعودية للمياه، وتعزز تمكينه في قطاعات منظومة المياه كافة.
        </p>
      `,
    },

    {
      id: 31,
      shortTitle:
        'Saudi Water Sector Participates in "Asian International Water Week" to Showcase Leading Experience in Water Resource Management',
      shortTitleAr:
        'منظومة المياه تشارك في "أسبوع المياه الآسيوي" لاستعراض تجربتها الرائدة في إدارة الموارد المائية ',
      title:
        'Saudi Water Sector Participates in "Asian International Water Week" to Showcase Leading Experience in Water Resource Management',
      titleAr:
        'منظومة المياه تشارك في "أسبوع المياه الآسيوي" لاستعراض تجربتها الرائدة في إدارة الموارد المائية ',
      imageUrl: '../../assets/images/news/news-31-1.webp',
      location: this.en == 'ar' ? 'بكين ' : 'Beijing',
      dateEn: 'September 24, 2024',
      date: this.en == 'ar' ? 'سبتمبر 24, 2024' : 'September 24, 2024',
      readTime: this.en == 'ar' ? '5 دقائق للقراءة' : '5 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-31-1.webp',
      content: `
<p>The Saudi Water Sector (SWA), represented by the Saudi Water Authority, is participating in the "Asian International Water Week" (AIWW), which kicked off today, Tuesday, September 24, and will continue until next Saturday.</p>

<p>His Excellency Eng. Abdullah bin Ibrahim Al-Abdulkarim, President of the Saudi Water Authority, is heading the Water Sector's delegation at the third edition of Asian International Water Week, which includes representatives from the Ministry of Environment, Water and Agriculture, the Saudi Water Authority, National Water Company, Water Transmission Company, Saline Water Conversion Corporation (SWCC), Saudi Water Partnership Company, and the Saudi Irrigation Organization. The participation aims to elevate efforts and cooperation in the water sector and exchange best practices and experiences in water resource management.</p>

<p>Through its participation, SWA seeks to contribute to placing water issues at the forefront of the international agenda, highlighting the role of Saudi Arabia and its efforts to address water challenges, its commitment to environmental sustainability issues, and the development of the global water sector. Notably, this includes the announcement by the HRH the Crown Prince to establish a global water organization headquartered in Riyadh, aimed at integrating efforts of countries and organizations to address water challenges. Saudi Arabia has demonstrated a globally leading experience in producing, transporting, and distributing water, and in developing innovative solutions to these challenges, making it the world's largest water producer.</p>

<p>This participation affirms the leading role of the authority in managing water resources, highlighted by the signing of a cooperation agreement with the World Bank. This agreement aims to leverage expertise in developing and planning the water resources sector, enhancing water security, and sharing this outstanding experience with less developed countries to achieve sustainable development goals.</p>

<p>The Water sector delegation will also showcase Saudi Arabia's leadership in water resource management and modern technologies through various sessions, workshops, and a dedicated exhibition booth. The aim is to inspire the adoption of new methods to improve water sector efficiency and strengthen bilateral relations and partnerships in this field.</p>

<p>Within the conference, the Saudi Water Authority seeks to enhance the role of the private sector in developing water projects and attracting investments, aligning with the sustainable development goals of Saudi Vision 2030. Additionally, the authority is exploring strategic partnerships and supporting innovation in the water sector through meetings and discussions with Chinese companies specializing in artificial intelligence applications and water service management solutions.</p>

<p>It is noteworthy that "Asian International Water Week" is hosted by the Asia Water Council in collaboration with China's Ministry of Water Resources. The event brings together a distinguished group of water experts and specialists from around the world, featuring sessions, workshops, and exhibitions that highlight innovations and modern technologies in the field. It serves as a platform to discuss the challenges and opportunities facing the water sector in Asia and globally.</p>
  <div class="py-5">
              <div class="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:grid-rows-2 sm:gap-x-6 lg:gap-6">
                  <div class="group relative overflow-hidden rounded-lg sm:row-span-2 transition-all duration-300 ease-in-out hover:scale-105">
                      <img src="../../assets/images/news/news-31-2.webp" alt="image" class="h-full w-full object-cover object-center" />
                      <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                      <div class="absolute inset-0 flex items-end p-6">

                      </div>
                  </div>
                  <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                      <img src="../../assets/images/news/news-31-4.webp" alt="image" class="h-full w-full object-cover object-center" />
                      <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                      <div class="absolute inset-0 flex items-end p-6">
                          <div>
                              <h3 class="font-semibold text-white">
                                  <a target="_blank" href="../../assets/images/news/news-31-3.webp">
                                      <span class="absolute inset-0"></span>
                                  </a>
                              </h3>
                              <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                          </div>
                      </div>
                  </div>
                  <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                      <img src="../../assets/images/news/news-31-3.webp" alt="image" class="h-full w-full object-cover object-center" />
                      <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                      <div class="absolute inset-0 flex items-end p-6">
                          <div>
                              <h3 class="font-semibold text-white">
                                  <a target="_blank" href="../../assets/images/news/news-31-4.webp">
                                      <span class="absolute inset-0"></span>
                                  </a>
                              </h3>
                              <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
        `,
      contentAr: `
        <p>تشارك منظومة المياه، ممثلة في الهيئة السعودية للمياه، في فعالية "أسبوع المياه الآسيوي" (AIWW)، والذي انطلق اليوم الثلاثاء 24 سبتمبر ويستمر حتى السبت المقبل.</p>

        <p>ويرأس معالي المهندس عبدالله بن إبراهيم العبدالكريم رئيس الهيئة السعودية للمياه، وفد منظومة المياه المشارك في الأسبوع الآسيوي بنسخته الثالثة، بمشاركة ممثلين من وزارة البيئة والمياه والزراعة، والهيئة السعودية للمياه، وشركة المياه الوطنية، وشركة نقل المياه، وتحلية المياه، وشركة شركات المياه، والمؤسسة العامة للري، حيث تهدف المشاركة إلى رفع مستوى الجهود والتعاون في قطاع المياه، وتبادل أفضل الممارسات والخبرات في مجال إدارة الموارد المائية.</p>

        <p>كما تسعى الهيئة من خلال مشاركتها إلى المساهمة في وضع قضايا المياه على رأس الأجندة الدولية، تأكيداً لدور المملكة العربية السعودية وجهودها في التصدي لتحديات المياه، والتزامها بقضايا الاستدامة البيئية وتطوير القطاع عالمياً، والتي يأتي من أبرزها إعلان سمو ولي العهد-حفظة الله- عن تأسيس منظمة عالمية للمياه مقرها الرياض، تهدف إلى تطوير وتكامل جهود الدول والمنظمات لمعالجة تحديات المياه، وما قدمته المملكة على مدار عقود من تجربة عالمية رائدة في إنتاج ونقل وتوزيع المياه، وابتكار حلول تقنية وتحدياتها، مما مكّنها من أن تصبح أكبر منتج للمياه في العالم.</p>

        <p>وتأتي هذه المشاركة لتؤكد الدور الريادي للهيئة في إدارة الموارد المائية بتوقيع اتفاقية تعاون مع البنك الدولي، للاستفادة من الخبرات في تطوير وتخطيط قطاع الموارد المائية، وتعزيز الأمن المائي، وتعميم هذه التجربة المميزة لتكون متاحة للدول الأقل نمواً، وتحقيق أهداف التنمية المستدامة.</p>

        <p>كما سيستعرض وفد المنظومة، عبر مجموعة من الجلسات وورش العمل وجناح خاص في المؤتمر، ريادة المملكة في إدارة الموارد المائية والتقنيات الحديثة، بهدف التحفيز لتبني أساليب جديدة لتحسين كفاءة قطاع المياه، وتعزيز العلاقات الثنائية والشراكات في هذا الاتجاه.</p>

        <p>وفي إطار المؤتمر، تسعى الهيئة السعودية للمياه إلى تعزيز دور القطاع الخاص في تطوير مشاريع المياه وجذب الاستثمارات، بما يعزز مستهدفات رؤية السعودية 2030 للتنمية المستدامة، كما تبحث على هامش الفعاليات تعزيز الشراكات الاستراتيجية ودعم الابتكار في قطاع المياه، عبر لقاءات ونقاشات مع الشركات الصينية المتخصصة في تطبيقات الذكاء الاصطناعي وحلول إدارة خدمات المياه.</p>

        <p>يُذكر أن "أسبوع المياه الآسيوي" يستضيفه مجلس آسيا للمياه، بالتعاون مع وزارة موارد المياه (MWR) في الصين، ويجمع نخبة من الخبراء والمتخصصين في مجال المياه من مختلف أنحاء العالم، ويتضمن الحدث جلسات وورش عمل ومعارض، تسلط الضوء على الابتكارات والتقنيات الحديثة في هذا المجال، ويقدم منصة لمناقشة التحديات والفرص التي تواجه قطاع المياه على مستوى آسيا والعالم.</p>
          <div class="py-5">
              <div class="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:grid-rows-2 sm:gap-x-6 lg:gap-6">
                  <div class="group relative overflow-hidden rounded-lg sm:row-span-2 transition-all duration-300 ease-in-out hover:scale-105">
                      <img src="../../assets/images/news/news-31-2.webp" alt="image" class="h-full w-full object-cover object-center" />
                      <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                      <div class="absolute inset-0 flex items-end p-6">

                      </div>
                  </div>
                  <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                      <img src="../../assets/images/news/news-31-4.webp" alt="image" class="h-full w-full object-cover object-center" />
                      <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                      <div class="absolute inset-0 flex items-end p-6">
                          <div>
                              <h3 class="font-semibold text-white">
                                  <a target="_blank" href="../../assets/images/news/news-31-3.webp">
                                      <span class="absolute inset-0"></span>
                                  </a>
                              </h3>
                              <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                          </div>
                      </div>
                  </div>
                  <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                      <img src="../../assets/images/news/news-31-3.webp" alt="image" class="h-full w-full object-cover object-center" />
                      <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                      <div class="absolute inset-0 flex items-end p-6">
                          <div>
                              <h3 class="font-semibold text-white">
                                  <a target="_blank" href="../../assets/images/news/news-31-4.webp">
                                      <span class="absolute inset-0"></span>
                                  </a>
                              </h3>
                              <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
        `,
    },
    {
      id: 32,
      shortTitle:
        'SWA Enhances Supply Reliability Through "Water Transportation Code" and "Water Distribution Code"',
      shortTitleAr:
        'الهيئة السعودية للمياه تعزز موثوقية الإمدادات عبر "كود نشاط نقل المياه" و"كود نشاط توزيع المياه"',
      title:
        'SWA Enhances Supply Reliability Through "Water Transportation Code" and "Water Distribution Code"',
      titleAr:
        'الهيئة السعودية للمياه تعزز موثوقية الإمدادات عبر "كود نشاط نقل المياه" و"كود نشاط توزيع المياه"',
      imageUrl: '../../assets/images/news/news-32-1.webp',

      location:
        this.en == 'ar'
          ? 'الرياض - المملكة العربية السعودية'
          : 'Riyadh - Saudi Arabia',
      dateEn: 'September 30, 2024',
      date: this.en == 'ar' ? '30 سبتمبر, 2024' : 'September 30, 2024',
      readTime: this.en == 'ar' ? '5 دقائق للقراءة' : '5 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-32-1.webp',
      content: `


      <p>
        The Saudi Water Authority (SWA) continues its efforts to enhance coordination among operators within the water sector in the Kingdom and improve the reliability of its services. This is achieved by ensuring the sustainability of supplies through the implementation of the "Water Transportation Code" and the "Water Distribution Code" in its operations, aimed at guaranteeing the safety and sustainability of water supply.
      </p>
      <br/>
      <p>
        The "Water Transportation Code" focuses on setting standards and procedures that ensure the safety and efficiency of water transportation between various stakeholders. Meanwhile, the "Water Distribution Code" regulates the distribution processes to ensure the sustainability and efficiency of supply across networks.
      </p>
      <br/>
      <p>
        Through these codes, the SWA aims to define the responsibilities and duties of all activity operators, establishing frameworks for interaction and cooperation between producers, distributors, and consumers. This ensures the safe, optimal, and efficient use of resources.
      </p>
      <br/>
      <p>
        The SWA continues to develop the water sector in line with its primary roles, which include aligning with national strategies, supporting the localization of the water sector, enhancing local content, promoting quality of life, fostering research and innovation in water solutions, and strengthening supply chain projects and services. The Authority is also responsible for issuing licenses, permits, and operational guidelines related to the sector’s operators and assets.
      </p>

`,
      contentAr: `



      <p>
        تواصل الهيئة السعودية للمياه جهودها في تعزيز التنسيق بين مشغلي أنشطة قطاع المياه في المملكة، ورفع مستوى موثوقية خدماته، بالتأكيد على استدامة الإمدادات من خلال تطبيق "كود نشاط نقل المياه" و"كود نشاط توزيع المياه" في أعمالها، لضمان سلامة الإمداد واستدامته.
      </p>
      <br/>
      <p>
        إذ يقوم "كود نشاط نقل المياه" على وضع المعايير والإجراءات التي تضمن سلامة وكفاءة عمليات نقل المياه بين مختلف الأطراف المعنية، فيما يركز "كود نشاط توزيع المياه" على تنظيم عمليات توزيع المياه، لضمان استدامة وكفاءة الإمداد عبر الشبكات.
      </p>
      <br/>
      <p>
        وتسعى الهيئة من خلال العمل بهذه "الأكواد" إلى تحديد مسؤوليات وواجبات مشغلي الأنشطة كافة، ووضع أُطر التعامل والتعاون بين المنتجين والموزعين والمستهلكين على أساس متبادل، يضمن الاستخدام الآمن والأمثل والفعّال للأصول.
      </p>
      <br/>
      <p>
        وتواصل الهيئة جهودها لتطوير منظومة المياه، انطلاقاً من أدوارها الرئيسة، المتمثلة في التكامل مع الاستراتيجيات الوطنية وبرامج توطين صناعة قطاع المياه، والمساهمة في رفع نسبة المحتوى المحلي، وتعزيز ممكنات جودة الحياة والبحث والابتكار وحلول المياه، وتعضيد مشاريع وخدمات سلسلة الإمداد المائي، وإصدار التراخيص والتصاريح والأدلة المرتبطة بالجهات والأصول التشغيلية.
      </p>

      `,
    },

    {
      id: 33,
      shortTitle:
        'Saudi Water Sector Showcases Leading Innovations in Water Supply Chain Management at 2024 AIWW',
      shortTitleAr:
        'منظومة المياه السعودية تستعرض تجربتها الرائدة في إدارة سلسلة إمداد المياه في "أسبوع المياه الآسيوي 2024"',
      title:
        'Saudi Water Sector Showcases Leading Innovations in Water Supply Chain Management at 2024 Asian International Water Week in China',
      titleAr:
        'منظومة المياه السعودية تستعرض تجربتها الرائدة في إدارة سلسلة إمداد المياه في "أسبوع المياه الآسيوي 2024" بالصين',
      imageUrl: '../../assets/images/news/news-33-1.webp',
      location: this.en == 'ar' ? 'بكين - الصين' : 'Beijing - China',
      dateEn: 'September 30, 2024',
      date: this.en == 'ar' ? '30 سبتمبر, 2024' : 'September 30, 2024',
      readTime: this.en == 'ar' ? '5 دقائق للقراءة' : '5 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-33-1.webp',
      content: `

      <p>
        As part of its ongoing efforts to bolster international cooperation in water resource management, the Saudi Water Sector took part in the third edition of the Asian International Water Week (AIWW), held in Beijing, China.
      </p>
      <br/>
      <p>
        The sector featured a dedicated pavilion at the accompanying exhibition, with participation from key entities, including the Ministry of Environment, Water, and Agriculture, the Saudi Water Authority, National Water Company, Water Transmission and Technologies Company, Saline Water Conversion Corporation (SWCC), Saudi Water Partnership Company, and the Saudi Irrigation Organization. The pavilion served as a platform to highlight the Kingdom’s cutting-edge practices and technologies in water management. Visitors were keen to learn more about Saudi Arabia’s success in water innovation and sustainability, reinforcing the Kingdom’s reputation as a global leader in developing solutions that enhance water supply chains and ensure sustainable resources.
      </p>
      <br/>
      <p>
        In a move to further deepen ties with the Chinese private sector, the Saudi Water Authority also met with senior officials from prominent Chinese and Asian tech companies. Discussions centered on potential collaborations in developing AI-driven innovations for water management and resource optimization.
      </p>
      <br/>
      <p>
        The Saudi Water Sector’s presence at AIWW underscores its commitment to international partnerships and highlights the Kingdom’s leadership in the global water sector.
      </p>

<div class="py-5">
  <div class="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-6 lg:gap-6">
    <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
      <img src="../../assets/images/news/news-33-2.webp" alt="image" class="h-full w-full object-cover object-center aspect-[4/3]" />
      <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
      <div class="absolute inset-0 flex items-end p-6">
      </div>
    </div>
    <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
      <img src="../../assets/images/news/news-33-3.webp" alt="image" class="h-full w-full object-cover object-center aspect-[4/3]" />
      <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
      <div class="absolute inset-0 flex items-end p-6">
        <div>
          <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
        </div>
      </div>
    </div>
  </div>
</div>
      `,
      contentAr: `

      <p>
        في إطار سعيها لتعزيز العلاقات الدولية في مجال إدارة الموارد المائية، تواصل منظومة المياه مشاركاتها في فعاليات النسخة الثالثة من "أسبوع المياه الآسيوي" (AIWW) المنعقد في العاصمة الصينية بكين.
      </p>
      <br/>
      <p>
        حيث شاركت المنظومة بجناح خاص في المعرض المصاحب لفعاليات الأسبوع الآسيوي، بمشاركة ممثلين من وزارة البيئة والمياه والزراعة، والهيئة السعودية للمياه، وشركة المياه الوطنية، وشركة نقل المياه، وتحلية المياه، وشركة شراكات المياه، والمؤسسة العامة للري، وتم استعراض أحدث الممارسات والتقنيات في إدارة الموارد المائية، وحظي الجناح بزيارات متواصلة من المهتمين بالقطاع، للاطلاع على تجربة المملكة العربية السعودية في إدارة مواردها المائية، وتميزها في الابتكار في مجالات المياه واستدامة الأمن المائي، حيث يعد هذا التميز امتدادًا لريادة المملكة في تطوير حلول مبتكرة، تساهم في تعزيز سلاسل إمداد المياه، وضمان استدامة الموارد المائية على المستوى العالمي.
      </p>
      <br/>
      <p>
        وفي سياق تعزيز التعاون مع القطاع الخاص الصيني، عقدت الهيئة اجتماعًا مع كبار مسؤولي أبرز مؤسسات وشركات تطوير التقنيات المُبتكرة في الصين وآسيا، لمناقشة آفاق العمل المشترك لتطوير ابتكارات وتقنيات الذكاء الاصطناعي في صناعة المياه وإدارة الموارد المائية.
      </p>
      <br/>
      <p>
        تجدر الإشارة إلى أن مشاركة منظومة المياه في أسبوع المياه الآسيوي، تعكس التزام المنظومة بتعزيز التعاون الدولي، من منطلق ريادتها في قطاع المياه.
      </p>
<div class="py-5">
  <div class="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-6 lg:gap-6">
    <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
      <img src="../../assets/images/news/news-33-2.webp" alt="image" class="h-full w-full object-cover object-center aspect-[4/3]" />
      <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
      <div class="absolute inset-0 flex items-end p-6">
      </div>
    </div>
    <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
      <img src="../../assets/images/news/news-33-3.webp" alt="image" class="h-full w-full object-cover object-center aspect-[4/3]" />
      <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
      <div class="absolute inset-0 flex items-end p-6">
        <div>
          <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
        </div>
      </div>
    </div>
  </div>
</div>

      `,
    },

    {
      id: 34,
      shortTitle:
        'SWA Organizes Saudi-Chinese Water Cooperation Forum in Beijing',
      shortTitleAr:
        'الهيئة السعودية للمياه تنظم المؤتمر السعودي-الصيني في بكين لتعزيز التعاون في مجال المياه',
      title:
        'SWA Organizes Saudi-Chinese Water Cooperation Forum in Beijing to Boost Cooperation',
      titleAr:
        'الهيئة السعودية للمياه تنظم المؤتمر السعودي-الصيني في بكين لتعزيز التعاون في مجال المياه',
      imageUrl: '../../assets/images/news/news-34-1.webp',
      location: this.en == 'ar' ? 'بكين - الصين' : 'Beijing - China',
      dateEn: 'September 25, 2024',
      date: this.en == 'ar' ? '25 سبتمبر, 2024' : 'September 25, 2024',
      readTime: this.en == 'ar' ? '5 دقائق للقراءة' : '5 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-34-1.webp',
      content: `

      <p>
        The Saudi Water Authority (SWA) organized the Saudi-Chinese Water Cooperation Forum on the sidelines of the 3rd Asian International Water Week in Beijing. The forum aimed to enhance collaboration between Saudi Arabia and China in the water sector and promote opportunities for investment, development, and innovation within the industry.
      </p>
      <br/>
      <p>
        The event was attended by Saudi Ambassador to China, Abdulrahman Al-Harbi, alongside representatives from the Saudi Ministry of Investment, key stakeholders in the Kingdom's water sector, and leading figures from both public and private sectors in the water industry.
      </p>
      <br/>
      <p>
        Discussions centered on investment opportunities within the water sector, with the Saudi Ministry of Investment highlighting the available prospects in Saudi Arabia and stressing the significance of international partnerships to drive progress in the sector and tackle critical global challenges.
      </p>
      <br/>
      <p>
        Chinese companies presented cutting-edge solutions, green technologies, and innovations designed to improve the efficiency of the water supply chain. The forum also explored avenues for strengthening cooperation between Saudi Arabia and China in water and renewable energy sectors.
      </p>
      <br/>
      <p>
        During the forum, six agreements were signed to bolster water partnerships between the two nations, and around 35 presentations addressed major water issues, best practices, and global trends and challenges.
      </p>
      <br/>
      <p>
        At the close of the event, Saudi water sector representatives discussed efforts to localize the water industry in the Kingdom, promote innovation in water treatment and reuse, and develop future projects across the water supply chain. These initiatives aim to support the goals of Saudi Vision 2030 and the National Water Strategy.
      </p>
      <br/>
      <p>
        The forum emphasized Saudi Arabia's commitment to advancing the global water sector and fostering international cooperation to achieve sustainable development goals, improve quality of life, and secure long-term water sustainability.
      </p>

       <div class="py-5">
  <div class="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:grid-rows-2 sm:gap-x-6 lg:gap-6">
    <div class="group relative overflow-hidden rounded-lg sm:row-span-2 transition-all duration-300 ease-in-out hover:scale-105">
      <img src="../../assets/images/news/news-34-2.webp" alt="image" class="h-full w-full object-cover object-center" />
      <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
      <div class="absolute inset-0 flex items-end p-6">
      </div>
    </div>
    <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
      <img src="../../assets/images/news/news-34-3.webp" alt="image" class="h-full w-full object-cover object-center" />
      <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
      <div class="absolute inset-0 flex items-end p-6">
        <div>
          <h3 class="font-semibold text-white">
            <a target="_blank" href="../../assets/images/news/news-34-3.webp">
              <span class="absolute inset-0"></span>
            </a>
          </h3>
          <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
        </div>
      </div>
    </div>
    <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
      <img src="../../assets/images/news/news-34-4.webp" alt="image" class="h-full w-full object-cover object-center" />
      <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
      <div class="absolute inset-0 flex items-end p-6">
        <div>
          <h3 class="font-semibold text-white">
            <a target="_blank" href="../../assets/images/news/news-34-4.webp">
              <span class="absolute inset-0"></span>
            </a>
          </h3>
          <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
        </div>
      </div>
    </div>
  </div>
</div>
      `,
      contentAr: `

      <p>
        نظمت الهيئة السعودية للمياه منتدى التعاون السعودي-الصيني في مجال المياه، على هامش فعاليات أسبوع المياه الآسيوي الثالث، والذي يقام في العاصمة الصينية بكين.
      </p>
      <br/>
      <p>
        ويهدف هذا المنتدى إلى تعزيز التعاون الثنائي في مجال المياه بين المملكة العربية السعودية وجمهورية الصين الشعبية، ودعم فرص الاستثمار والتطوير والابتكار في صناعة المياه.
      </p>
      <br/>
      <p>
        وشهد المنتدى حضور معالي سفير خادم الحرمين الشريفين لدى جمهورية الصين الشعبية الأستاذ عبدالرحمن الحربي، إلى جانب ممثلين عن وزارة الاستثمار وكافة جهات منظومة المياه في المملكة، وعدداً من أبرز ممثلي جهات الحكومية والخاصة في قطاع المياه.
      </p>
      <br/>
      <p>
        وشكل الاستثمار في قطاع المياه محورًا رئيسيًا للنقاشات، حيث استعرضت وزارة الاستثمار السعودية فرص المتاحة في هذا القطاع بالمملكة، وأهمية الشراكات العالمية في تعزيز تقدم قطاع المياه وتطور ابتكاراته، بما يسهم في مواجهة التحديات الأكثر إلحاحًا في العالم.
      </p>
      <br/>
      <p>
        واستعرضت الشركات الصينية أبرز الحلول الحديثة والتقنيات الخضراء والابتكارات التي تساهم في تعزيز كفاءة سلسلة إمداد المياه، بالإضافة إلى استعراض سُبل تعزيز التعاون بين المملكة والصين في كافة مجالات المياه والطاقة المتجددة.
      </p>
      <br/>
      <p>
        وتضمنت فعاليات المنتدى توقيع 6 اتفاقيات لتعزيز شراكات المياه بين المملكة والصين، كما تم تقديم نحو 35 عرضًا تتناول مجموعة من أهم قضايا المياه، من خلال استعراض أفضل الممارسات وأحدث التوجهات والفرص والتحديات العالمية.
      </p>
      <br/>
      <p>
        وفي ختام المنتدى استعرض ممثلو جهات منظومة المياه السعودية آليات توطين صناعة المياه في المملكة، وجهود تعزيز الابتكار في مجالات معالجة وإعادة استخدام المياه، والمشاريع المستقبلية في سلسلة الإمداد بداية من الإنتاج مرورا بالنقل والتوزيع والخزن وانتهاء بالمعالجة بما يسهم في تحقيق المستهدفات الوطنية لرؤية السعودية 2030 والاستراتيجية الوطنية للمياه.
      </p>
      <br/>
      <p>
        ويأتي منتدى التعاون السعودي-الصيني في مجال المياه للتأكيد على التزام المملكة بتطوير قطاع المياه العالمي وتعزيز التعاون الدولي لتحقيق أهداف التنمية المستدامة وتعزيز جودة الحياة وضمان أمن مائي مستدام للأجيال القادمة.
      </p>

      <div class="py-5">
  <div class="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:grid-rows-2 sm:gap-x-6 lg:gap-6">
    <div class="group relative overflow-hidden rounded-lg sm:row-span-2 transition-all duration-300 ease-in-out hover:scale-105">
      <img src="../../assets/images/news/news-34-2.webp" alt="image" class="h-full w-full object-cover object-center" />
      <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
      <div class="absolute inset-0 flex items-end p-6">
      </div>
    </div>
    <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
      <img src="../../assets/images/news/news-34-3.webp" alt="image" class="h-full w-full object-cover object-center" />
      <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
      <div class="absolute inset-0 flex items-end p-6">
        <div>
          <h3 class="font-semibold text-white">
            <a target="_blank" href="../../assets/images/news/news-34-3.webp">
              <span class="absolute inset-0"></span>
            </a>
          </h3>
          <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
        </div>
      </div>
    </div>
    <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
      <img src="../../assets/images/news/news-34-4.webp" alt="image" class="h-full w-full object-cover object-center" />
      <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
      <div class="absolute inset-0 flex items-end p-6">
        <div>
          <h3 class="font-semibold text-white">
            <a target="_blank" href="../../assets/images/news/news-34-4.webp">
              <span class="absolute inset-0"></span>
            </a>
          </h3>
          <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
        </div>
      </div>
    </div>
  </div>
</div>

      `,
    },

    {
      id: 35,
      shortTitle:
        'SWA Wins Two Global Awards in Project Management at PMI PMO Global Awards',
      shortTitleAr:
        'الهيئة السعودية للمياه تحصد جائزتين عالميتين في إدارة المشاريع ضمن جوائز PMI PMO Global Awards',
      title:
        'SWA Wins Two Global Awards in Project Management at PMI PMO Global Awards',
      titleAr:
        'الهيئة السعودية للمياه تحصد جائزتين عالميتين في إدارة المشاريع ضمن جوائز PMI PMO Global Awards',
      imageUrl: '../../assets/images/news/news-35-1.webp',
      location:
        this.en == 'ar'
          ? 'الرياض - المملكة العربية السعودية'
          : 'Riyadh - Saudi Arabia',
      dateEn: 'October 1, 2024',
      date: this.en == 'ar' ? '1 أكتوبر, 2024' : 'October 1, 2024',
      readTime: this.en == 'ar' ? '5 دقائق للقراءة' : '5 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-35-1.webp',
      content: `

      <p>
        The Saudi Water Authority (SWA) has achieved international recognition by winning two global awards in project management at the PMI PMO Global Awards, in recognition of the excellence of its Project Management Office in the areas of innovation and sustainable practices.
      </p>
      <br/>
      <p>
        The official website of the prize announced that the Authority, through its operational arm (Water Desalination), won the awards in the categories of "Best Project Management Office in Innovation" and "Best Project Management Office in Sustainable Practices."
      </p>
      <br/>
      <p>
        This achievement reflects the Authority’s ongoing efforts to implement the latest technological solutions and innovative practices, leading to enhanced work efficiency and the delivery of high-quality services in accordance with international standards. The Authority has also adopted sustainable strategies that aim to balance economic efficiency with environmental responsibility.
      </p>
      <br/>
      <p>
        In this context, the Authority is implementing a series of large-scale projects aimed at improving water resource management and leveraging modern technologies related to desalination and water transportation. A total of 47 projects have been completed in the fields of production, purification, transportation, and storage, with a total cost of 46.47 billion SAR. Additionally, 60 more projects are currently in the planning stage, reinforcing the Authority’s position as a leader in the development of the water sector both locally and internationally, and confirming its commitment to achieving sustainability and meeting the needs of future generations.
      </p>
      `,
      contentAr: `

      <p>
        حققت الهيئة السعودية للمياه إنجازاً دولياً بحصولها على جائزتين عالميتين في إدارة المشاريع ضمن جوائز PMI PMO Global Awards، تقديراً لتميز مكتب إدارة المشاريع في الهيئة في مجالي الابتكار والممارسات المستدامة.
      </p>
      <br/>
      <p>
        وأعلن الموقع الرسمي للجائزة عن فوز الهيئة، عبر ذراعها التشغيلي (التحلية)، بالجائزتين في مساري "أفضل مكتب إدارة مشاريع في الابتكار" و"أفضل مكتب إدارة مشاريع في الممارسات المستدامة".
      </p>
      <br/>
      <p>
        يعكس هذا الإنجاز جهود الهيئة المستمرة في تطبيق أحدث الحلول التكنولوجية والممارسات المبتكرة، مما أدى إلى رفع كفاءة العمل وتقديم خدمات ذات جودة عالية وفقًا للمعايير الدولية. كما تبنت الهيئة استراتيجيات مستدامة تعتمد على تحقيق التوازن بين الكفاءة الاقتصادية والمسؤولية البيئية.
      </p>
      <br/>
      <p>
        وفي هذا السياق، تنفذ الهيئة سلسلة من المشاريع الضخمة التي تهدف إلى تحسين إدارة الموارد المائية والاعتماد على التقنيات الحديثة المتعلقة بتحلية ونقل المياه. فقد تم تنفيذ 47 مشروعاً في مجالات الإنتاج والتنقية والنقل والتخزين، بتكلفة إجمالية بلغت 46.47 مليار ريال، بينما يجري العمل حاليًا على التخطيط لـ 60 مشروعاً آخر بما تعزز مكانة الهيئة كجهة رائدة في تطوير قطاع المياه على المستويين المحلي والدولي، وتؤكد التزامها بتحقيق الاستدامة وتلبية احتياجات الأجيال القادمة.
      </p>
      `,
    },

    {
      id: 36,
      shortTitle:
        'Statement Regarding Partial Breakage of One Terminal Pipeline in Riyadh-Qassim Water Transmission System',
      shortTitleAr:
        'بيان: حول الانكسار الجزئي الذي تعرض له أحد الأنابيب الطرفية لنظام نقل مياه الرياض- القصيم',
      title:
        'Statement Regarding Partial Breakage of One Terminal Pipeline in Riyadh-Qassim Water Transmission System',
      titleAr:
        'بيان: حول الانكسار الجزئي الذي تعرض له أحد الأنابيب الطرفية لنظام نقل مياه الرياض- القصيم',
      imageUrl: '../../assets/images/logos/logo side.webp',
      location: this.en == 'ar' ? 'القصيم - الرياض' : 'Al-Qassim - Riyadh',
      dateEn: 'October 15, 2024',
      date: this.en == 'ar' ? '15 أكتوبر, 2024' : 'October 15, 2024',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: '../../assets/images/logos/logo side.webp',
      content: `

      <p>
        In reference to the partial rupture of one of the terminal pipelines in the Riyadh-Qassim water transmission system on Tuesday, October 15, 2024, His Excellency the Vice President for Technical Affairs and Projects, Eng. Sharekh bin Ibrahim Al-Sharekh, who visited the breakage site at the time and today during his visit to the Emirate of Qassim Region, clarified that the rupture was partial in one of the terminal pipelines supplying water to the city of Buraydah and did not impact water supply to beneficiaries.
      </p>
      <br/>
      <p>
        Eng. Al-Sharekh added that the Water Transmission and Technologies Company immediately addressed the issue by activating emergency response and business continuity plans, initiating repair work, and it is expected that the pipeline will be back in service within 24 hours.
      </p>
      <br/>
      <p>
        He further emphasized that the Saudi Water Authority places great importance on the stability of water supplies by ensuring continuous supervision and monitoring of services around the clock, in full coordination with the relevant authorities in the water sector, to guarantee the stability of services for all beneficiaries.
      </p>
      `,
      contentAr: `

      <p>
        إشارةً إلى الانكسار الجزئي الذي تعرض له أحد الأنابيب الطرفية التابعة لنظام نقل مياه الرياض– القصيم يوم الثلاثاء 12/4/1446هـ.
        أوضح سعادة نائب الرئيس للشؤون الفنية والمشروعات المهندس/ شارخ بن إبراهيم الشارخ، والذي وقف على موقع الانكسار في حينه وهو في زيارته هذا اليوم إلى إمارة منطقة القصيم، أن ما حدث هو عبارة عن انكسار طرفي جزئي لم يكن له تأثير على إمدادات المياه للمستفيدين، وهو لأحد الأنابيب الطرفية الناقلة للمياه إلى مدينة بريدة.
      </p>
      <br/>
      <p>
        وبيّن المهندس شارخ أنه على الفور تم التعامل مع الحالة من قبل شركة نقل المياه، وتفعيل خطط الطوارئ واستمرارية الأعمال ومباشرة أعمال الإصلاح، ومن المخطط عودة هذا الأنبوب للخدمة خلال (24) ساعة.
      </p>
      <br/>
      <p>
        كما أكد سعادته أن الهيئة السعودية للمياه حريصة على استقرار إمدادات المياه، من خلال الإشراف والمراقبة والمتابعة المستمرة لاستقرار الخدمات التي تقوم بها الجهات التشغيلية لمنظومة المياه بالمملكة على مدار الساعة، والعمل التكاملي والتنسيق التام بين الجهات ذات العلاقة في قطاع المياه.
      </p>
      `,
    },

    {
      id: 37,
      shortTitle:
        'Delegation from GCC Secretariat General Visits Water Academy',
      shortTitleAr:
        'وفد من أمانة مجلس التعاون يزور أكاديمية المياه للاطلاع على قدراتها التدريبية المتخصصة في قطاع المياه',
      title: 'Delegation from GCC Secretariat General Visits Water Academy',
      titleAr:
        'وفد من أمانة مجلس التعاون يزور أكاديمية المياه للاطلاع على قدراتها التدريبية المتخصصة في قطاع المياه',
      imageUrl: '../../assets/images/news/news-37-1.webp',
      location: this.en == 'ar' ? 'الرياض' : 'Riyadh',
      dateEn: 'October 20, 2024',
      date: this.en == 'ar' ? '20 أكتوبر, 2024' : 'October 20, 2024',
      readTime: this.en == 'ar' ? '5 دقائق للقراءة' : '5 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-37-1.webp',
      content: `
        <p>
          A delegation from the Gulf Cooperation Council (GCC) Secretariat General visited the headquarters of the Water Academy, the training arm of the Saudi Water Authority, in Jubail. The visit aimed to enhance cooperation and partnerships in training and implement joint programs, based on the Secretariat General’s recommendations to accredit the Academy as a center for capacity building and technical training in the water sector for GCC countries.
        </p>
        <br/>
        <p>
          The visit began with a meeting between the delegation and representatives of the Saudi Water Authority, where both parties discussed the training services provided by the Academy for recent graduates and employees in engineering and technical fields, in addition to specialized global courses in the water sector. A visual presentation followed, highlighting the Academy’s history spanning over 40 years as one of the leading training institutions in the Kingdom, along with its certifications and accreditations.
        </p>
        <br/>
        <p>
          The delegation was then given a field tour of the Academy, where they reviewed the latest facilities, workshops, laboratories, and training halls equipped to the highest global standards. These resources contribute to enhancing the readiness of the workforce across various fields and specialties within the water sector.
        </p>
        <br/>
        <p>
          The tour also included a visit to the Water Technologies Innovation Institute and Research Advancement, the research arm of the Authority, where the delegation was introduced to the institute’s human, research, and innovative capabilities. They also were briefed about the Authority’s future direction for research and innovation, aimed at optimizing environmental resources.
        </p>
        <br/>
        <p>
          At the conclusion of the visit, the delegation expressed its appreciation for the practical and technical advancements seen in the water sector in the Kingdom, recognizing the capabilities of the Saudi Water Authority, which contribute to the development and innovation within this sector. The delegation hoped for enhanced cooperation in water technology and services to address global challenges.
        </p>
        <br/>
        <p>
          It is worth noting that the Water Academy has received institutional accreditation from the Education and Training Evaluation Commission (ETEC) and has been licensed by the Technical and Vocational Training Corporation (TVTC) to train and qualify human capabilities.
        </p>
      `,
      contentAr: `
        <p>
          زار وفد من الأمانة العامة لمجلس التعاون الخليجي مقر أكاديمية المياه، الذراع التدريبية للهيئة السعودية للمياه، بالجبيل، بهدف تعزيز التعاون والشراكات في مجالات التدريب وتنفيذ برامج مشتركة، بناءً على توصيات الأمانة العامة لاعتماد الأكاديمية كجهة لبناء القدرات والتدريب التقني في قطاع المياه بدول المجلس.
        </p>
        <br/>
        <p>
          واستهل الوفد الزيارة باجتماع مع ممثلي الهيئة، ناقش فيه الطرفان الخدمات التدريبية التي تقدمها الأكاديمية لحديثي التخرج والموظفين في المجالات الهندسية والفنية، بالإضافة إلى الدورات العالمية المتخصصة في قطاع المياه، تلاها عرض مرئي عن تاريخ الأكاديمية الممتد لأكثر من 40 عاماً، كواحدة من المؤسسات التدريبية الرائدة في المملكة والاعتمادات والشهادات التي حققتها.
        </p>
        <br/>
        <p>
          تلا ذلك جولة ميدانية في الأكاديمية، والاطلاع على أحدث التجهيزات للمرافق والورش والمعامل وقاعات التدريب المجهزة، وفق أعلى معايير الجودة العالمية، والتي ستساهم في رفع مستوى جاهزية القوى العاملة بمختلف المجالات والتخصصات في قطاع المياه.
        </p>
        <br/>
        <p>
          كما شملت الجولة زيارة معهد ابتكار تقنيات المياه والأبحاث المتقدمة، الذراع البحثية للهيئة، والتعرف على إمكانات المعهد البشرية والبحثية والابتكارية في مجال صناعة المياه، والتعرف على التوجه المستقبلي للبحث والابتكار للهيئة، للاستفادة المثلى من الموارد البيئية.
        </p>
        <br/>
        <p>
          وفي ختام الزيارة، أبدى الوفد تقديره للمستوى العملي والتقني الذي يشهده قطاع المياه في المملكة، والإمكانات التي تملكها الهيئة السعودية للمياه، والتي تساهم في تطوير هذا القطاع وتعزيز الابتكار فيه، متمنياً تعزيز التعاون في مجالات تقنية وخدمات قطاع المياه، لمواجهة التحديات التي تواجه العالم في هذا المجال.
        </p>
        <br/>
        <p>
          يذكر أن أكاديمية المياه حصلت على الاعتماد المؤسسي من هيئة تقويم التعليم والتدريب (مسار)، وعلى الترخيص لتدريب وتأهيل الكوادر البشرية من المؤسسة العامة للتدريب التقني والمهني، وتتمتع الأكاديمية بشبكة واسعة من الشراكات الاستراتيجية، مما يعزز من قدراتها على الصعيدين المحلي والدولي، لتكون مصدرًا رائدًا لمحترفي صناعة المياه، وتسهم في تعزيز الأمن المائي العالمي، تماشياً مع رؤية السعودية 2030.
        </p>
      `,
    },

    {
      id: 38,
      shortTitle:
        'The Saudi Water Authority Regulates Water Activities Throughout Electronic Licenses',
      shortTitleAr:
        'الهيئة السعودية للمياه تؤكد على جميع مقدمي أنشطة خدمات المياه التقدم لإصدار التراخيص الخاصة بممارسة أنشطهم إلكترونياً',
      title:
        'The Saudi Water Authority Regulates Water Activities Throughout Electronic Licenses',
      titleAr:
        'الهيئة السعودية للمياه تؤكد على جميع مقدمي أنشطة خدمات المياه التقدم لإصدار التراخيص الخاصة بممارسة أنشطهم إلكترونياً',
      imageUrl: '../../assets/images/logos/logo side.webp',
      location: this.en == 'ar' ? 'الرياض' : 'Riyadh',
      dateEn: 'November 06, 2024',
      date: this.en == 'ar' ? '06 نوفمبر, 2024' : 'November 06, 2024',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: '../../assets/images/logos/logo side.webp',
      content: `

      <p>

      The Saudi Water Authority confirms that all individuals and entities involved in water services activities must submit applications for the issuance of licenses to practice their activities electronically
      Riyadh
            </p>
      <br/>
      <p>

The Saudi Water Authority has stressed that all entities involved in water services activities, whether from the public or private sector, must submit electronic applications for the issuance of licenses to conduct their operations. This initiative aims to regulate the sector and improve the quality and reliability of water services. The Authority stated that methodologies have been established to monitor the performance of licensed entities through various indicators covering supply chains, with a focus on water quality and usage efficiency. Additionally, they will verify compliance with these indicators and license conditions, which will lead to improved service quality. Today, the Saudi Water Authority launched a public awareness campaign titled “Your License is Easier” to clarify the licensing process for those engaging in water service activities in both sectors. The activities requiring a license include: Desalinated water production, purified water production, transportation of desalinated and purified water, strategic water storage, distribution of desalinated and purified water, collection of sewage, treatment of sewage, transport and distribution of treated water, water trading, and principal buyer activities under the jurisdiction of the Saudi Water Authority. It is important to note that the Saudi Water Authority is responsible for regulating and overseeing water and sewage service activities in the Kingdom by issuing licenses for these activities. This is aimed at protecting consumer interests, monitoring water quality, and supporting the supply chain. The Authority urges everyone that engaging in any water and sewage service activity without obtaining the necessary licenses is a violation of the Water Law and subject to penalties. Those wishing to engage in water service activities can communicate and submit licensing requests within minutes       </p>
      <br/>

      `,
      contentAr: `

      <p>
        أكدت الهيئة السعودية للمياه على جميع مزاولي أنشطة خدمات المياه من القطاع العام والخاص إلى التقدم لإصدار التراخيص الخاصة بممارسة أنشطهم إلكترونياً، بهدف تنظيم القطاع ورفع جودة وموثوقية خدمات المياه.
      </p>
      <br/>
      <p>
وأوضحت الهيئة أنه تم وضع منهجيات لمراقبة أداء المرخص لهم من خلال العديد من المؤشرات التي تغطي سلاسل الإمداد وأهمها جودة المياه وكفاءة الاستخدام، بالإضافة إلى العمل على التحقق من التزام المرخص لهم بهذه المؤشرات وشروط الرخصة مما يؤدي إلى رفع جودة الخدمات.
      </p>
      <br/>
      <p>
كما أطلقت الهيئة حملتها التوعوية بعنوان "ترخيصك أيسر" بهدف توضيح آلية إصدار التراخيص مقدمي أنشطة تقديم خدمات المياه للقطاع العام والخاص، مبينة أن رخصة مزاولة أنشطة خدمات المياه تتمثل في ( إنتاج المياه المحلاة، إنتاج المياه المنقاة، نقل المياه المحلاة والمنقاة، الخزن الاستراتيجي للمياه، توزيع المياه المحلاة والمنقاة، تجميع ومعالجة مياه الصرف الصحي، نقل وتوزيع المياه المعالجة، المتاجرة بالمياه، وأخيراً أنشطة المشتري الرئيس التي تقع ضمن اختصاص الهيئة السعودية للمياه).
      </p>
      </br>
      <p>
      يذكر أن الهيئة السعودية للمياه هي الجهة المسؤولة عن تنظيم أنشطة خدمات المياه والصرف الصحي بالمملكة والإشراف عليها من خلال إصدار التراخيص لتلك الأنشطة؛ لتعزيز حماية مصالح المستهلكين، ومراقبة جودة المياه ودعم سلسلة الإمداد، وتهيب الهيئة بالجميع بأن مزاولة أي نشاط من أنشطة تقديم خدمات المياه والصرف الصحي دون الحصول على الرخص اللازمة يعد مخالفاً لأحكام نظام المياه، وموجباً للعقوبة، ويمكن لراغبي مزاولة أنشطة خدمات المياه التواصل وتقديم طلبات التراخيص خلال عبر موقع الهيئة الإلكتروني.
      </p>
      </br>
      `,
    },

    {
      id: 39,
      shortTitle:
        'Saudi Water Authority Participates in the Biban 24 Forum, Highlighting Its Efforts in Supporting and Empowering Innovation and Sustainability',
      shortTitleAr:
        'الهيئة السعودية للمياه تشارك في ملتقى "بيبان 24" بإبراز جهودها في دعم وتمكين الابتكار والاستدامة',
      title:
        'Saudi Water Authority Participates in the Biban 24 Forum, Highlighting Its Efforts in Supporting and Empowering Innovation and Sustainability',
      titleAr:
        'الهيئة السعودية للمياه تشارك في ملتقى "بيبان 24" بإبراز جهودها في دعم وتمكين الابتكار والاستدامة',
      imageUrl: '../../assets/images/news/news-39-2.webp',
      location: this.en == 'ar' ? 'الرياض' : 'Riyadh',
      dateEn: 'November 6, 2024',
      date: this.en == 'ar' ? '6 نوفمبر, 2024' : 'November 6, 2024',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-39-2.webp',
      content: `

      <p>
      The Saudi Water Authority (SWA) is participating in the Biban 24 Forum, organized by The Small and Medium Enterprises General Authority (Monsha'at) themed “A Global Destination for Opportunities,” from November 5 to 9. As a supporting sponsor, the SWA is showcasing its commitment to entrepreneurship, innovation, and sustainability.
      </p>
      <br/>
      <p>
      The Authority’s pavilion offers interactive presentations and workshops led by industry experts to highlight innovative water management solutions. A key focus is supporting entrepreneurs and small business owners with insights into the latest technologies that enhance water sustainability and efficiency.
      </p>
      <br/>
     <p>
     By expanding networks and fostering strategic partnerships, the SWA aligns with Saudi Vision 2030’s goal of positioning the Kingdom as a global center for entrepreneurship. Through this forum, it underscores its dedication to empowering entrepreneurs, promoting sustainability, and contributing to sustainable economic growth.
     </p>
     </br>
      `,
      contentAr: `

      <p>
تشارك الهيئة السعودية للمياه في ملتقى بيبان 24، الذي تنظمه الهيئة العامة للمنشآت الصغيرة والمتوسطة “منشآت”، تحت شعار “وجهة عالمية للفرص”، خلال الفترة من 5 إلى 9 نوفمبر، في إطار جهودها لتعزيز ريادة الأعمال ودعم الاستدامة؛ بصفتها راعيًا داعمًا للملتقى.
      </p>
      <br/>
      <p>

وتتضمن مشاركة الهيئة مجموعةً من الأنشطة التفاعلية، وتشمل عروضًا توضيحية وورش عمل يقدمها خبراء القطاع؛ لإبراز جهودها في دعم وتمكين رواد الأعمال، وتشجيع ثقافة الابتكار، بالاضافة إلى نشر الوعي بأهمية الابتكار والاستدامة في إدارة الموارد المائية.
      </p>
      <br/>
      <p>
كما يستعرض جناح الهيئة مجموعةً من الحلول المبتكرة في إدارة المياه، مع التركيز على تقديم ورش عمل مخصصة لرواد الأعمال وأصحاب المشاريع الصغيرة والمتوسطة؛ مما يتيح لهم الاستفادة من أحدث التقنيات التي تدعم استدامة الموارد المائية، وتعزز كفاءة استخدام المياه في مشاريعهم.
      </p>
      </br>
      <p>
وتحرص الهيئة السعودية للمياه من خلال الملتقى، على توسيع شبكة العلاقات بين رواد الأعمال والجهات الداعمة، بما يسهم في بناء شراكات استراتيجية وتبادل الخبرات؛ لدعم مسار ريادة الأعمال في المملكة، بما يتماشى مع رؤية المملكة 2030؛ الهادفة إلى تعزيز مكانة المملكة كمركز عالمي لريادة الأعمال.
      </p>
      </br>
      <p>
      وتؤكد الهيئة التزامها بدعم رواد الأعمال وتوفير بيئة محفزة تعزز الاستدامة والابتكار، بما يسهم في دفع عجلة النمو الاقتصادي، ويخدم أهداف التنمية المستدامة في المملكة.
      </p>
      </br>
      `,
    },
    {
      id: 40,
      shortTitle: 'Water Sector Boosts Production',
      shortTitleAr: 'منظومة المياه تزيد الإنتاج',
      title:
        'Water Sector Increases Water Production Capacity in Al-Majma’ah by Over 62%',
      titleAr:
        'منظومة المياه تزيد من قدراتها الإنتاجية للمياه بمحافظة المجمعة بأكثر من 62%',
      imageUrl: '../../assets/images/news/news-40.webp',
      location:
        this.en == 'ar'
          ? 'الرياض - المملكة العربية السعودية'
          : 'Riyadh - Saudi Arabia',
      dateEn: 'November 10, 2024',
      date: this.en == 'ar' ? '10 نوفمبر 2024م' : 'November 10, 2024',
      readTime: this.en == 'ar' ? 'دقيقتان للقراءة' : '2 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-40.webp',
      content: `<p>Continuing its efforts to meet customer demand for desalinated water efficiently and reliably through a range of innovative initiatives that maximize existing assets without increasing capital costs, and utilizing the sector’s national capabilities, the water production teams at the Al-Majma’ah purification plant have successfully achieved a 62% increase in production from the same operational assets. This increase raises the plant’s total production to 13,000 cubic meters per day—an addition of 5,000 cubic meters per day—ensuring sustainable water resource use and enhancing water services in the region.</p>
            </br>
            <p>This achievement is part of a series of engineering solutions developed by qualified national talents within the water sector, implementing and maintaining these systems and providing the best operational practices to improve efficiency and elevate service quality across the entire supply chain. This aligns with the National Water Strategy, supply and demand plans, and aims to ensure round-the-clock water availability for beneficiaries across the Kingdom.</p>
            `,
      contentAr: `
            <p>استمراراً لجهود منظومة المياه في تلبية احتياجات عملائها من المياه المحلاة بكفاءة وموثوقية، بعدد من المبادرات المبتكرة، تعظم الاستفادة من الأصول القائمة، بدون زيادة في التكاليف الرأس مالية؛ والاستعانة بالقدرات الوطنية التي يمتلكها القطاع، نجحت الفرق الفنية في منظومة الإنتاج بمحطة تنقية المجمعة التابعة لتحلية المياه في تحقيق زيادة في الإنتاج من نفس الأصول العاملة، وبنسبة زيادة تصل إلى 62%، ليبلغ إجمالي ما تنتجه المحطة إلى 13 ألف متر مكعب يومياً؛ بزيادة تقدر بـ5 ألاف متر مكعب يومياً، وضمان الاستفادة المستدامة من الموارد المائية، والارتقاء بمستوى خدمات المياه في المنطقة.</p>
            </br>
            <p>يأتي هذا الإنجاز امتداداً للحلول الهندسية التي ابتكرتها منظومة المياه بكوادر وطنية مؤهلة؛ لتنفيذ وتشغيل وصيانة هذه المنظومات، وتقديم أفضل الحلول والممارسات التشغيلية التي تُسهم في رفع الكفاءة والارتقاء بالخدمات المقدمة في كامل سلسلة الإمداد، وفق الاستراتيجية الوطنية للمياه، وخطط العرض والطلب، وضمان توافر المياه على مدار الساعة للمستفيدين في كل أنحاء المملكة.</p>
            `,
    },
    {
      id: 41,
      shortTitle: 'Environmental Cooperation Agreement',
      shortTitleAr: 'اتفاقية التعاون البيئي',
      title: 'SWA and NCEC Sign Environmental Cooperation Pathways Agreement',
      titleAr: 'الهيئة السعودية للمياه والمركز الوطني للرقابة على الالتزام البيئي يوقعان اتفاقية تعزيز مسارات التعاون البيئي',
      imageUrl: '../../assets/images/news/news-41.jpeg',
      location:
        this.en == 'ar'
          ? 'الرياض - المملكة العربية السعودية'
          : 'Riyadh - Saudi Arabia',
      dateEn: 'November 20, 2024',
      date: this.en == 'ar' ? '20 نوفمبر 2024' : 'November 20, 2024',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-41.jpeg',
      content: `
        <p>
          As part of ongoing efforts to promote environmental sustainability and preserve natural resources, the Saudi Water Authority (SWA) and the National Center for Environmental Compliance (NCEC) have signed the Environmental Cooperation Pathways Agreement, aimed at enhancing environmental compliance within the water sector. This initiative comes as part of ongoing efforts to promote environmental sustainability and preserve natural resources.
        </p>
        </br>
        <p>
          The agreement includes provisions for joint collaboration in supporting environmental monitoring initiatives, strengthening environmental compliance, and exchanging expertise to address environmental challenges. Additionally, the agreement designates the Saudi Water Academy, the training arm of the Authority, as an accredited body in the environmental field. This recognition is based on the academy’s distinguished expertise, advanced programs, and partnerships with leading global universities, coupled with its commitment to delivering high-quality specialized training programs to enhance skills and develop talent.
        </p>
        </br>
        <p>
          Furthermore, the agreement supports the implementation of community activities aimed at environmental conservation and resource protection, while ensuring the provision of necessary enablers for environmental work and delivering high-quality, flexible services in coordination with various sectors.
        </p>
        </br>
        <p>
          This step aligns with the goals of Saudi Vision 2030 to foster collaboration among government entities and encourage contributions toward building a sustainable, green future.
        </p>
      `,
      contentAr: `
        <p>
          وقّعت الهيئة السعودية للمياه والمركز الوطني للرقابة على الالتزام البيئي اتفاقية مسارات التعاون البيئية والتي تهدف لرفع مستوى الالتزام البيئي في قطاع المياه، وذلك في إطار الجهود المستمرة لتعزيز الاستدامة البيئية والمحافظة على الموارد الطبيعية.
        </p>
        </br>
        <p>
          شملت بنود الاتفاقية التعاون المشترك في دعم مبادرات الرقابة البيئية، وتعزيز الالتزام البيئي، وتبادل الخبرات لمواجهة التحديات البيئية. كما تم الاتفاق على اعتماد أكاديمية المياه، الذراع التدريبي للهيئة، كجهة تدريب معتمدة في المجال البيئي، استناداً إلى خبرتها المميزة وبرامجها المتطورة وشراكاتها مع أرقى الجامعات العالمية الرائدة، مع الالتزام بتقديم برامج تدريبية تخصصية عالية الجودة لتنمية القدرات وتطوير الكفاءات.
        </p>
        </br>
        <p>
          بالإضافة إلى ذلك، تعزز اتفاقية مسارات التعاون البيئية إلى تنفيذ أنشطة مجتمعية تهدف إلى المحافظة على البيئة وتعزيز مواردها، وتوفير الممكنات اللازمة للعمل البيئي، وتقديم خدمات ذات جودة ومرونة عالية بالتكامل مع مختلف القطاعات.
        </p>
        </br>
        <p>
          تأتي هذه الخطوة تماشياً مع مستهدفات رؤية المملكة 2030 في تفعيل التعاون بين الجهات الحكومية، وتشجيع الإسهام في بناء مستقبل أخضر مستدام.
        </p>
      `,
    },
    {
      id: 42,
      shortTitle: 'Global Prize Winners Announced',
      shortTitleAr: 'الإعلان عن الفائزين بالجائزة العالمية',
      title: 'Winners of Global Prize for Innovation in Desalination Announced, “MiyahThon” Launched. In Presence of Deputy Governor of Makkah: 3rd "Innovation-Driven Water Sustainability" Conference Kicks Off Tomorrow in Jeddah',
      titleAr: `الإعلان عن الفائزين بـ “جائزة الابتكار العالمية في تحلية المياه” وتدشين “مياهثون”
      بحضور نائب أمير مكة المكرمة:
      انطلاق النسخة الثالثة من “مؤتمر الابتكار في استدامة المياه” غداً في جدة.`,

      imageUrl: '../../assets/images/news/news-42.webp',
      location:
        this.en == 'ar'
          ? 'جدة - المملكة العربية السعودية'
          : 'Jeddah - Saudi Arabia',
      dateEn: 'November 24, 2024',
      date: this.en == 'ar' ? '24 نوفمبر 2024' : 'November 24, 2024',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-42.webp',
      content: `
    <p>
      Under the patronage of His Royal Highness Prince Saud bin Mishal bin Abdulaziz Al Saud, Deputy Governor of Makkah Region, and His Excellency the Minister of Environment, Water, and Agriculture, Eng. Abdulrahman bin Abdulmohsen AlFadley, the 3rd Innovation-Driven Water Sustainability Conference will commence tomorrow (Monday) in Jeddah. Organized by the Saudi Water Authority, the event brings together over 480 experts and speakers from more than 20 countries and more than 40 leading organizations in the water sector, including renowned universities and institutions.
    </p>
    </br>
    <p>
      Over the course of three days, the conference will feature the discussion of more than 180 research papers, shedding light on the latest innovations and sustainable solutions for water resource management. The opening ceremony will also include the announcement of the winners of the second edition of the Global Prize for Innovation in Desalination, honoring winning projects, sponsoring companies, and innovators in the water sector for their contributions to economic, social, or technological advancements that enhance quality of life and promote sustainability.
    </p>
    </br>
    <p>
      The conference will also host the launch of an accompanying exhibition showcasing innovative projects and the latest technologies in water desalination, treatment, and recycling. For the first time, the event will feature the launch of MiyahThon, a water innovation hackathon organized by the Saudi Water Innovation Center, under the sponsorship of the Saudi Water Authority and its research arm, the Water Technologies Innovation Institute and Research Advancements, in collaboration with several representatives from the public and private sectors in Saudi Arabia.
    </p>
    </br>
    <p>
      The conference is expected to produce recommendations that promote innovation in water resource management, address sustainability challenges, and reaffirm Saudi Arabia’s leading position in the global water sector. This aligns with the goals of Saudi Vision 2030. Through this conference, the Saudi Water Authority aims to highlight the transformative impact of innovation in driving sustainable growth and to underscore the Kingdom’s commitment to sustainability as a fundamental pillar of its vision across all sectors.
    </p>
  `,
      contentAr: `
    <p>
      بحضور صاحب السمو الملكي الأمير سعود بن مشعل بن عبدالعزيز آل سعود، نائب أمير منطقة مكة المكرمة، ومعالي وزير البيئة والمياه والزراعة المهندس عبدالرحمن بن عبدالمحسن الفضلي، تنطلق غداً (الاثنين) في جدة أعمال النسخة الثالثة من مؤتمر الابتكار في استدامة المياه، الذي تنظمه الهيئة السعودية للمياه بمشاركة أكثر من 480 خبيراً ومتحدثاً من أكثر من 20 دولة، وأكثر من 40 جهة رائدة في قطاع المياه بينها منظمات وجامعات مرموقة.
    </p>
    </br>
    <p>
      يناقش المؤتمر على مدار ثلاثة أيام أكثر من 180 ورقة علمية تسلط الضوء على أحدث الابتكارات والحلول المستدامة لإدارة الموارد المائية، كما يشهد حفل الافتتاح الإعلان عن الفائزين بجائزة الابتكار العالمية في تحلية المياه بنسختها الثانية، التي تقدم لها أكثر من 540 مشاركً من 140جامعة ومركز مثلوا 56 دولة، يتنافسون في 6 مسارات، كما سيتم تكريم أصحاب المشاريع الفائزة والشركات الراعية للجائزة، بالإضافة إلى مجموعة من المبتكرين العاملين في قطاع المياه تقديراً لجهودهم وأدوارهم في تحقيق قيمة مضافة اقتصاديًا أو اجتماعيًا أو تقنيًا، تساهم في تحسين جودة الحياة وتعزيز الاستدامة.
    </p>
    </br>
    <p>
      ويواكب المؤتمر تدشين المعرض المصاحب الذي يعرض المشاريع المبتكرة وأحدث التقنيات في مجالات تحلية المياه، معالجة المياه، وإعادة تدويرها، وسيشهد ولأول مرة إطلاق هاكاثون المياه “مياهثون”، الذي ينظمه مركز الابتكار السعودي لتقنيات المياه، برعاية الهيئة السعودية للمياه وذراعها البحثي معهد ابتكار تقنيات المياه والأبحاث المتقدمة، بالشراكة مع عدد من ممثلي القطاعين الحكومي والخاص في المملكة.
    </p>
    </br>
    <p>
      ويتوقع أن يخرج المؤتمر بتوصيات تعزز الابتكار في إدارة الموارد المائية، وتساهم في مواجهة تحديات الاستدامة، وتؤكد مكانة المملكة العربية السعودية الرائدة في قطاع المياه عالمياً، بما ينسجم مع رؤية السعودية 2030، حيث تتطلع الهيئة السعودية للمياه، من خلال تنظيمها لهذا المؤتمر، إلى مشاركة الأثر الذي يصنعه الابتكار في تعزيز النمو المستدام، وإبراز التزام المملكة بتحقيق الاستدامة وأهميتها كركيزة أساسية لرؤيتها في القطاعات كافة.
    </p>
  `,
    },
    {
      id: 43,
      shortTitle: 'In Presence of Deputy Governor of Makkah..  Innovation-Driven Water Sustainability Conference Kicks Off: Winners of the Global Innovation Prize Announced and “MiyahThon” Launched',
      shortTitleAr: 'بحضور نائب أمير مكة المكرمة.. انطلاق مؤتمر الابتكار في استدامة المياه بجدة وإعلان الفائزين بـ “جائزة الابتكار” وتدشين هاكاثون المياه “مياهثون”',
      title: "In Presence of Deputy Governor of Makkah.. Innovation- Driven Water Sustainability Conference Kicks Off: Winners of Global Prize for Innovation in Desalination Announced and “MiyahThon” Launched",
      titleAr: `بحضور نائب أمير مكة المكرمة..
    انطلاق مؤتمر الابتكار في استدامة المياه بجدة وإعلان الفائزين بـ “جائزة الابتكار” وتدشين هاكاثون المياه “مياهثون”`,
      imageUrl: '../../assets/images/news/news-43.jpeg',
      location:
        this.en == 'ar'
          ? 'جدة - المملكة العربية السعودية'
          : 'Jeddah - Saudi Arabia',
      dateEn: 'November 25, 2024',
      date: this.en == 'ar' ? '25 نوفمبر 2024' : 'November 25, 2024',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-43.jpeg',
      content: `
    <p>
      With the attendance of His Royal Highness Prince Saud bin Mishal bin Abdulaziz, Deputy Governor of Makkah Region, and His Excellency the Minister of Environment, Water, and Agriculture, Eng. Abdulrahman bin Abdulmohsen AlFadley, the 3rd Innovation-Driven Water Sustainability Conference will commence tomorrow (Monday) in Jeddah. Organized by the Saudi Water Authority, the conference features over 480 experts and speakers, including leading scientists and innovators from 20 countries.
    </p>
    </br>
    <p>
      The opening ceremony celebrated the announcement of winners in the second edition of the “Global Prize for Innovation in Desalination”, recognizing groundbreaking projects and ideas that emerged from a competition of over 540 submissions. These included entries from prestigious institutions such as Oxford University and the Massachusetts Institute of Technology (MIT), underscoring the award’s high scientific caliber and its significance in fostering innovation within the water sector.
    </p>
    </br>
    <p>
      The grand prize was awarded to Lee Nuang Sim from Nanyang Technological University in Singapore for the project “Unveiling the Power of Centrifugal Reverse Osmosis” and to Sue Mecham from NALA Membranes, USA, for the project “New Sulfonated Polysulfone Thin Film Composite Membranes for Desalination and Wastewater Reuse.”
    </p>
    </br>
    <p>
      On the sidelines of the conference, the “MiyahThon” water hackathon was inaugurated for the first time. Organized by the Saudi Water Innovation Center in partnership with public and private sectors, this initiative aims to foster creative competition and develop practical, innovative solutions to water-related challenges.
    </p>
    </br>
    <p>
      In his opening remarks, H.E. Eng. Abdullah bin Ibrahim Al-Abdulkareem, President of the Saudi Water Authority, emphasized that the conference serves as a specialized scientific platform highlighting the latest developments and innovations in water resource management. H.E. noted that the event reflects Saudi Arabia’s commitment to advancing scientific and research-driven innovation as a foundation for achieving water sustainability and reaffirming the Kingdom’s position as a global reference for innovative water management solutions and sustainable water security.
    </p>
    </br>
    <p>
      “Innovation is the key to redesigning water management systems to meet future needs,” H.E. stated.
    </p>
    </br>
    <p>
      H.E. Eng. Abdulkareem also highlighted that the conference adopts numerous initiatives each year to enhance sustainability and deliver innovative solutions in the water sector. H.E. Eng. Abdulkareem added, “Our goal is for this conference to become a global event that attracts experts and innovators from around the world. Each year, we introduce initiatives that contribute to developmental goals and water sustainability, aligning with the Saudi Vision 2030. Under the guidance of our leadership, which places sustainability at the core of all developmental projects, HRH the Crown Prince’s initiative to establish the Global Water Organization to achieve global water security stands out as a pivotal move to promote sustainability, quality of life, and international collaboration in this field.”
    </p>
    </br>
    <p>
      During the ceremony, H.E. also announced a rebranding of the Global Prize, which will now be known as the “Global Prize for Innovation in Water” to reflect its expanded goals, a stronger focus on developing sustainable solutions, and greater engagement with young minds in innovation.
    </p>
    </br>
    <p>
      The conference, running until November 27, 2024, will feature discussions on over 180 research papers, as well as workshops and panel discussions. These sessions will bring together academics, experts, and innovators to tackle global water challenges and chart a sustainable future for the sector.
    </p>
  `,
      contentAr: `
        <p>
          بحضور صاحب السمو الملكي الأمير سعود بن مشعل بن عبدالعزيز، نائب أمير منطقة مكة المكرمة، ومعالي وزير البيئة والمياه والزراعة المهندس عبدالرحمن بن عبدالمحسن الفضلي، انطلقت اليوم (الإثنين) في جدة أعمال النسخة الثالثة من "مؤتمر الابتكار في استدامة المياه"، الذي تنظمه الهيئة السعودية للمياه بمشاركة أكثر من 480 خبيراً ومتحدثاً يمثلون نخبة من العلماء والمبتكرين من 20 دولة.
        </p>
        </br>
        <p>
          وشهد الحفل الإعلان عن أسماء المشاريع الفائزة في النسخة الثانية من “جائزة الابتكار العالمية في تحلية المياه”، حيث كُرِّم أصحاب المراكز الأولى الذين تفوقوا بأفكارهم ومشاريعهم الابتكارية ضمن منافسة شارك فيها أكثر من 540 مشروعاً، بينهم مشاركون من جامعات عالمية مرموقة، مثل جامعة أوكسفورد ومعهد ماساتشوستس للتكنولوجيا (MIT)، مما يعكس المستوى العلمي العالي للجائزة وأهميتها في دعم الابتكار في قطاع المياه.
        </p>
        </br>
        <p>
          وحصد الجائزة الكُبرى المبتكر "لي نوانغ سيم" من جامعة نانيانغ التكنولوجية بسنغافورة عن مشروعه "كشف قوة التناضح العكسي بالطرد المركزي"، و المبتكرة سو ميشام من شركة NALA Membranes من الولايات المتحدة الأمريكية عن مشروعها "أغشية مركبة رقيقة من مادة البولي سلفون الجديدة لتحلية المياه وإعادة استخدام مياه الصرف".
        </p>
        </br>
        <p>
          كما دُشّن على هامش المؤتمر ولأول مرة هاكاثون المياه “مياهثون”، الذي ينظمه مركز الابتكار السعودي لتقنيات المياه بالشراكة مع القطاعين الحكومي والخاص. ويهدف  إلى تعزيز التنافسية الإبداعية عبر تطوير حلول عملية ومبتكرة للتحديات المائية.
        </p>
        </br>
        <p>
          وفي كلمته، أكد معالي رئيس الهيئة السعودية للمياه، المهندس عبدالله بن إبراهيم العبدالكريم، أن المؤتمر يمثل منصة علمية متخصصة تسلط الضوء على أحدث التطورات والابتكارات في إدارة الموارد المائية، ويعكس التزام المملكة بتعزيز الابتكار العلمي والبحثي كركيزة لتحقيق استدامة الموارد المائية وتأكيد مكانتها كمرجع عالمي في تطوير حلول مبتكرة لإدارة المياه وتحقيق الأمن المائي المستدام.
        </p>
        </br>
        <p>
          أشار إلى أن الابتكار هو الوسيلة لإعادة تصميم نظم إدارة المياه، بما ينسجم مع احتياجات المستقبل،
        </p>
        </br>
        <p>
          وأضاف معاليه " المؤتمر، في كل عام، يتبنى العديد من المبادرات التي تعزز الاستدامة وتقديم حلول مبتكرة في قطاع المياه، وأن الهدف هو أن يصبح هذا المؤتمر حدثاً عالمياً يجذب الخبراء والمبتكرين من جميع أنحاء العالم، وفي كل عام لدينا مبادرات تسهم في تحقيق الأهداف التنموية والاستدامة المائية بما يواكب رؤية المملكة 2030، نعمل تحت توجه قيادتنا الرشيدة التي تضع الاستدامة في صلب كل مشاريعنا التنموية، وتأتي مبادرة سمو ولي العهد -يحفظه الله- بإعلان تأسيس المنظمة العالمية للمياه لتحقيق الأمن المائي العالمي على رأس المبادرات التي تعزز أهداف الاستدامة وجودة الحياة والتعاون الدولي في هذا المجال".
        </p>
        </br>
        <p>
          كما أعلن معاليه خلال الحفل عن الهوية الجديدة لجائزة الابتكار العالمية، التي ستصبح تحت اسم “الجائزة العالمية للابتكار في المياه”، بما يتماشى مع توسع أهداف الجائزة وتعزيز دورها في تطوير حلول مستدامة وإشراك العقول الشابة في الابتكار.
        </p>
        </br>
        <p>
          يذكر أن المؤتمر يستمر حتى 27 نوفمبر، يناقش هذا العام أكثر من 180 ورقة علمية، بالإضافة إلى ورش العمل والجلسات الحوارية التي تجمع بين الأكاديميين والخبراء والمبتكرين لمواجهة التحديات المائية العالمية.
        </p>
      `,
    },
    {
      id: 44,
      shortTitle: 'Scientific Sessions and 11 Research Papers Highlight Day Two of Innovation-Driven Water Sustainability Conference',
      shortTitleAr: 'جلسات علمية و 11 ورقة عمل في اليوم الثاني من "مؤتمر الابتكار في استدامة المياه"',
      title: 'Scientific Sessions and 11 Research Papers Highlight Day Two of the Innovation-Driven Water Sustainability Conference',
      titleAr: 'جلسات علمية و 11 ورقة عمل في اليوم الثاني من "مؤتمر الابتكار في استدامة المياه"',
      imageUrl: '../../assets/images/news/news-44.webp', // Update with actual image URL
      location: this.en == 'ar' ? 'جدة - المملكة العربية السعودية' : 'Jeddah - Saudi Arabia',
      dateEn: 'November 26, 2024',
      date: this.en == 'ar' ? '26 نوفمبر 2024' : 'November 26, 2024',
      readTime: this.en == 'ar' ? '4 دقائق للقراءة' : '4 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-44.webp', // Update with actual image URL
      content: `
        <p>
          The 3rd Innovation-Driven Water Sustainability Conference continued today (Tuesday) in Jeddah, where water experts and researchers discussed key future challenges facing global water resources. They presented innovative technological solutions that support environmental sustainability, enhance water efficiency, and address pressing challenges.
        </p>
        </br>
        <p>
          The scientific sessions showcased advanced perspectives on topics such as integrating modern technologies, including artificial intelligence (AI) and the Internet of Things (IoT), in water resource management. The discussions also highlighted the role of innovative technologies in reducing the environmental impact of desalination processes, serving as a critical step toward sustainable and comprehensive resource management.
        </p>
        </br>
        <p>
          In a keynote titled “SWA Pioneering the Future of Water,” Vice President for Water Research and Promising Technologies at Saudi Water Authority, Eng. Tariq Alqaffari, underscored the value of integrating local community needs with modern technologies to achieve comprehensive sustainability. He highlighted Saudi Arabia’s ambitious vision to adopt innovative solutions for water challenges, explore new and unconventional technologies, and strengthen collaboration and communication for the benefit of all.
        </p>
        </br>
        <p>
          During the first session, experts Kala Vairavamoorthy and Bob Taylor discussed the future of water systems and the role of AI in improving operational efficiency and supporting decision-making through big data analysis.
        </p>
        </br>
        <p>
          The second session, led by strategic expert Amer Battikhi, addressed the impact of artificial intelligence on water sustainability. Participants shared practical applications for analyzing big data to reduce water losses and improve the efficiency of water distribution networks.
        </p>
        </br>
        <p>
          In the third and fourth sessions, innovative experiences were presented on the use of AI in water treatment, including live examples of advanced solutions to optimize networks and minimize waste.
        </p>
        </br>
        <p>
          The second day of the conference also featured 11 research papers presented by a select group of researchers and specialists. These papers addressed topics such as sustainable innovation in water management through circular economy applications, advanced desalination technologies, artificial intelligence, solutions for water challenges in arid regions, sustainable economic models for project financing, and public-private partnerships to improve the efficiency and sustainability of water systems. Additionally, several specialized workshops were held, focusing on AI-assisted simulation programs and exploring new water sources.
        </p>
        </br>
        <p>
          The conference activities included a training course organized by the Water Academy in partnership with Oxford University, supervised by an elite group of global experts and academics. The course aims to enhance innovation and develop the research skills of participants.
        </p>
        </br>
        <p>
          The accompanying exhibition saw significant attendance from visitors, participants, and university students. Major global companies and institutions showcased the latest technological applications designed to promote sustainability and future environmental solutions. Meanwhile, the creative competition intensified among participants in the “Miyahthon” Innovation Hackathon, as the selection of the most outstanding ideas draws closer. A total of 80 innovative projects are competing to improve the efficiency of desalination processes through advanced technologies and solutions.
        </p>
        </br>
        <p>
          The conference will continue tomorrow with scientific sessions and research papers addressing renewable energy, innovation accelerators, and water transportation and storage, featuring contributions from another group of experts and researchers.
        </p>
      `,
      contentAr: `
        <p>
          تواصلت اليوم الثلاثاء فعاليات النسخة الثالثة من "مؤتمر الابتكار في استدامة المياه"، المنعقدة في مدينة جدة، حيث ناقش خبراء وباحثو المياه في جلسات يومه الثاني، أبرز التحديات المستقبلية التي تواجه الموارد المائية عالمياً، مستعرضين حلولًا تقنية مبتكرة تدعم تحقيق الاستدامة البيئية وتعزز من كفاءة استخدام المياه ومواجهة تحدياتها.
        </p>
        </br>
        <p>
          وشهدت الجلسات العلمية تقديم رؤى متقدمة حول مواضيع دمج التقنيات الحديثة، مثل الذكاء الاصطناعي وإنترنت الأشياء في إدارة الموارد المائية، ودور التقنيات المبتكرة في تقليل الأثر البيئي لعمليات تحلية المياه كخطوة محورية نحو إدارة مستدامة وشاملة للموارد.
        </p>
        </br>
        <p>
          واستعرض وكيل الرئيس لإدارة الأبحاث والتقنيات الواعدة في الهيئة السعودية للمياه المهندس طارق الغفاري في كلمة افتتاحية بعنوان “الريادة المستقبلية للمياه في المملكة"، قيمة التكامل بين احتياجات المجتمع المحلي والتقنيات الحديثة لتحقيق استدامة شاملة، مُسلطاً الضوء على رؤية المملكة الطموحة في تبني الحلول المبتكرة لمواجهة التحديات المائية، واستكشاف التقنيات بطريقة جديدة وغير معتادة، وأهمية تعزيز التعاون وتحسين التواصل بما يعود بالنفع على الجميع.
        </p>
        </br>
        <p>
          وفي الجلسة الأولى ناقش كل من الخبراء كالا فايرافامورثي وبوب تايلور، مستقبل أنظمة المياه ودور الذكاء الاصطناعي في تحسين كفاءتها التشغيلية، ودعم اتخاذ القرار بناءً على تحليل البيانات الضخمة.
        </p>
        </br>
        <p>
          وتناولت الجلسة الثانية التي قادها الخبير الاستراتيجي عامر بتيكي، “تأثير الذكاء الاصطناعي في استدامة المياه”، واستعرض المشاركون تطبيقات عملية لتحليل البيانات الكبيرة وتقليل الفاقد المائي، إضافة إلى تعزيز كفاءة شبكات توزيع المياه.
        </p>
        </br>
        <p>
          وفي الجلستين الثالثة والرابعة عُرضت تجارب مبتكرة حول استخدام الذكاء الاصطناعي في معالجة المياه، تضمنت أمثلة حية على تحسين كفاءة الشبكات وتقليل الهدر، عبر حلول تقنية متطورة.
        </p>
        </br>
        <p>
          كما شهد اليوم الثاني للمؤتمر تقديم 11 ورقة عمل لنخبة من الباحثين والمتخصصين، ناقشت مواضيع الابتكار المستدام في إدارة المياه من خلال تطبيقات الاقتصاد الدائري، تقنيات التحلية المتقدمة، الذكاء الاصطناعي، الحلول للتحديات المائية في المناطق القاحلة، النماذج الاقتصادية المستدامة لتمويل المشاريع، والشراكات بين القطاعين العام والخاص؛ لتحسين كفاءة واستدامة أنظمة المياه، وكذلك عقدت عدة ورش عمل متخصصة حول برامج المحاكاة بمساعدة الذكاء الاصطناعي، واستكشاف مصادر جديدة للمياه.
        </p>
        </br>
        <p>
          وتخللت أعمال المؤتمر، الدورة التدريبية التي تنظمها أكاديمية المياه بالشراكة مع جامعة أكسفورد، بإشراف نخبة من الخبراء والأكاديميين العالميين، بهدف تعزيز الابتكار وتطوير المهارات البحثية لدى المشاركين.
        </p>
        </br>
        <p>
          وشهد المعرض المصاحب إقبالاً لافتاً من الزوّار والمشاركين وطلاب وطالبات الجامعات، واستعرضت خلاله كبرى الشركات والمؤسسات العالمية أحدث التطبيقات التقنية التي تعزز الاستدامة والحلول البيئية المستقبلية، فيما ارتفعت وتيرة المنافسة الإبداعية بين المشاركين في هاكاثون الابتكار “مياهثون” مع اقتراب اختيار الأفكار الأكثر تميزاً، حيث يتسابق 80 مشروعاً ابتكارياً على تحسين كفاءة عمليات تحلية المياه بتقنيات وحلول مبتكرة.
        </p>
        </br>
        <p>
          وتتواصل غداً أعمال المؤتمر بجلسات علمية وأوراق عمل، تتناول الطاقة المتجددة، ومسرعات الابتكار، ونقل وتخزين المياه، بمشاركة نخبة أخرى من الخبراء والباحثين.
        </p>
      `
    },
    {
      id: 45,
      shortTitle: 'Innovation-Driven Water Sustainability Conference Concludes in Jeddah, Highlighting Global Expertise and Collaboration',
      shortTitleAr: 'مؤتمر الابتكار في استدامة المياه يختتم أعماله في جدة وسط حضور بارز ومشاركات دولية',
      title: 'Innovation-Driven Water Sustainability Conference Concludes in Jeddah, Highlighting Global Expertise and Collaboration',
      titleAr: 'مؤتمر الابتكار في استدامة المياه يختتم أعماله في جدة وسط حضور بارز ومشاركات دولية',
      imageUrl: '../../assets/images/news/news-45.webp', // Update with actual image URL
      location: this.en == 'ar' ? 'جدة - المملكة العربية السعودية' : 'Jeddah - Saudi Arabia',
      dateEn: 'November 27, 2024',
      date: this.en == 'ar' ? '27 نوفمبر 2024' : 'November 27, 2024',
      readTime: this.en == 'ar' ? '4 دقائق للقراءة' : '4 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-45.webp', // Update with actual image URL
      content: `
        <p>
          The 3rd Innovation-Driven Water Sustainability Conference concluded today (Wednesday) in Jeddah after three days of intensive discussions and panel sessions. The conference focused on fostering innovation to address water challenges, enabling sustainability, and exploring the future of the water industry amid the Fourth Industrial Revolution. The event brought together over 480 experts and speakers from 20 countries.
        </p>
        </br>
        <p>
          The final day featured four main sessions covering diverse topics. The first session, titled “CEO Insights on Sustainable Reuse and Resource Management,” included participants sharing their achievements and best practices in promoting sustainable water management.
        </p>
        </br>
        <p>
          The second session focused on emerging innovations to reduce contaminants threatening water quality, such as microplastics and industrial chemicals. Participants presented innovative solutions for monitoring and addressing these challenges.
        </p>
        </br>
        <p>
          The third session, titled “Innovation Accelerating Water Innovation: Venturing Models for Growth and Impact in Saudi Arabia,” brought together researchers, inventors, and government officials to discuss transforming ideas into practical solutions.
        </p>
        </br>
        <p>
          The final session discussed the latest innovations in improving water transportation efficiency and storage technologies. Titled “Adapting to Change: Next-Gen Infrastructure Solutions for Water's Unpredictable Future,” it featured experts presenting new technologies and strategies to address challenges like fluctuating demand, declining water quality during storage, and water loss during transportation.
        </p>
        </br>
        <p>
          The closing day also included two keynote speeches. Dr. Ibrahim Al-Harbi, a consultant in pediatrics, hematology, and oncology, highlighted the close relationship between water quality and public health. Meanwhile, Adel AbouJaoude, Global Director at Jacobs Water Conveyance and Storage, explored how innovation is transforming water transport and storage systems, emphasizing strategies that ensure sustainable water management.
        </p>
        </br>
        <p>
          The third and final day of the conference also featured four research papers offering scientific and practical recommendations. These were presented by Dr. Wenhai Chu, Mr. Troy Yu Tao, Eng. Youngwook, and Dr. Abdulrahman Magdy.
        </p>
        </br>
        <p>
          The conference concluded with an awards ceremony honoring distinguished individuals in the water sector, as well as recognizing participating sponsors and the winning teams of “MiyahThon.”
        </p>
      `,
      contentAr: `
        <p>
          اختتم مؤتمر الابتكار في استدامة المياه أعمال نسخته الثالثة في جدة اليوم (الأربعاء)، بعد ثلاثة أيام من النقاشات المكثفة والجلسات الحوارية التي ركزت على تعزيز الابتكار وتعزيز ممكنات الاستدامة واستشراف مستقبل صناعة المياه في ظل الثورة الصناعية الرابعة، وذلك بمشاركة أكثر من 480 خبيرًا ومتحدثًا من 20 دولة.
        </p>
        </br>
        <p>
          شهد اليوم الأخير 4 جلسات رئيسية تمحورت حول عدة موضوعات منوعة، ناقشت الأولى “رؤية الرؤساء التنفيذيين حول إعادة استخدام المياه وإدارة الموارد المائية بطرق مستدامة.” وعرض المشاركون خلالها تجاربهم الناجحة لدعم الإدارة المستدامة للموارد المائية.
        </p>
        </br>
        <p>
          بينما استعرضت الجلسة الثانية "الابتكارات الناشئة للحد من الملوثات التي تهدد جودة المياه"، مثل المواد البلاستيكية الدقيقة والكيماويات الصناعية. قدّم المشاركون حلولًا مبتكرة لرصد ومعالجة هذه التحديات.
        </p>
        </br>
        <p>
          فيما جمعت الجلسة الثالثة، والتي جاءت بعنوان “مسرعات الابتكار في قطاع المياه: نمو الابتكارات وأثرها في المملكة العربية السعودية”، باحثين ومخترعين ومسؤولين حكوميين لمناقشة تحويل الأفكار إلى حلول عملية.
        </p>
        </br>
        <p>
          واختتمت الجلسات بمناقشة أحدث الابتكارات في تحسين كفاءة نقل المياه وتقنيات التخزين، في جلسة "التكيف مع التغيير: الحلول المستقبلية للبنية التحتية لنقل وتخزين المياه" ، استعرض فيها خبراء التقنيات والاستراتيجيات الجديدة للتحديات المتمثلة في الطلب المتغير ونقص جودة المياه عند التخزين وكمية المياه المفقودة أثناء النقل.
        </p>
        </br>
        <p>
          وتخلل اليوم الختامي كلمتان رئيسيتان؛ حيث ألقى استشاري طب الأطفال وطب أمراض الدم والأورام الدكتور إبراهيم الحربي الضوء على العلاقة الوثيقة بين جودة المياه والصحة العامة، فيما سلط المدير الإقليمي في شركة نقل وتخزين المياه “جاكوس”، عادل أبو جودة، الضوء على كيفية قيام الابتكار بتحويل أنظمة نقل وتخزين المياه، مع التركيز على الاستراتيجيات التي تضمن إدارة المياه المستدامة.
        </p>
        </br>
        <p>
          شهد المؤتمر في يومه الثالث والأخير 4 أوراق عمل تضمنت توصيات علمية وعملية، قدمها كل من الدكتور وينهاي تشو، والسيد تروي يوتاو، والمهندس يونغ ووك، والدكتور عبدالرحمن مجدي.
        </p>
        </br>
        <p>
          وجري في ختام المؤتمر تكريم عدد من المتميزين في قطاع المياه، إضافة إلى تكريم الرعاة المشاركين في رعاية المؤتمر، والفرق الفائزة في (مياهثون).
        </p>
      `
    },
    {
      id: 46, // Incremented ID
      shortTitle: 'COP16 | Saudi Water Sector Participates in COP16 to Showcase Efforts in Sustainability',
      shortTitleAr: '(منظومة المياه) تشارك في مؤتمر "COP16" لاستعراض جهود المملكة في تعزيز استدامة الموارد الطبيعية ومكافحة التصحر',
      title: 'Saudi Water Sector Participates in COP16 to Showcase the Kingdom’s Efforts in Sustainability and Combating Desertification',
      titleAr: '(منظومة المياه) تشارك في مؤتمر "COP16" لاستعراض جهود المملكة في تعزيز استدامة الموارد الطبيعية ومكافحة التصحر',
      imageUrl: '../../assets/images/news/news-46.webp', // Update with actual image URL
      location: this.en == 'ar' ? 'الرياض - المملكة العربية السعودية' : 'Riyadh - Saudi Arabia',
      dateEn: 'December 2, 2024',
      date: this.en == 'ar' ? '2 ديسمبر 2024' : 'December 2, 2024',
      readTime: this.en == 'ar' ? '4 دقائق للقراءة' : '4 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-46.webp', // Update with actual image URL
      content: `
        <p>
          The Saudi Water Sector is participating in the sixteenth session of the Conference of the Parties (COP16) of the United Nations Convention to Combat Desertification (UNCCD), hosted in Riyadh from December 2 to 13, 2024. This participation reflects the Kingdom’s commitment to enhancing the sustainability of natural resources and supporting the goals of Saudi Vision 2030 in achieving water security and environmental preservation.
        </p>
        </br>
        <p>
          Throughout the conference and its accompanying exhibition, the Saudi Water Sector will highlight its groundbreaking initiatives to tackle water scarcity and mitigate the effects of desertification. These initiatives include cutting-edge innovations in integrated water resource management, advanced water treatment technologies, enhancements in water supply chains, and creative strategies to minimize water wastage. Additionally, the sector will feature programs focused on modern irrigation techniques, water treatment, and reuse, emphasizing its commitment to environmental sustainability and ensuring food security.
        </p>
        </br>
        <p>
          The participation of the Saudi Water Sector in COP16 underscores its pivotal role in supporting national efforts to address climate and environmental challenges. This aligns with the directives of the Saudi government to unify national and international efforts in tackling global environmental challenges while presenting a leading model in preserving and ensuring the sustainability of natural resources for future generations.
        </p>
        </br>
        <p>
          By sharing studies and success stories on sustainable water use, applying circular economy principles, transitioning to clean energy, and launching innovative initiatives to combat water scarcity and mitigate desertification impacts, the Saudi Water Sector aims to highlight its leadership and commitment.
        </p>
        </br>
        <p>
          It is worth noting that COP16 serves as a unique global platform for Saudi Arabia to reaffirm its leadership in addressing environmental challenges. As the first event of its kind in the Middle East and North Africa region, it brings together leaders and experts from 197 countries, solidifying the Kingdom’s position as a global pioneer in environmental sustainability.
        </p>
      `,
      contentAr: `
        <p>
          تشارك منظومة المياه في المملكة العربية السعودية في مؤتمر الأطراف السادس عشر لاتفاقية الأمم المتحدة لمكافحة التصحر "COP16"، الذي تستضيفه الرياض في الفترة من 2 إلى 13 ديسمبر 2024م، حيث تأتي هذه المشاركة في إطار التزام المملكة بتعزيز استدامة الموارد الطبيعية، ودعم أهداف رؤية السعودية 2030 في تحقيق الأمن المائي والمحافظة على البيئة.
        </p>
        </br>
        <p>
          وتستعرض الجهات في منظومة المياه، خلال المؤتمر والمعرض المصاحب، جهودها الرائدة في مواجهة تحديات شح المياه وتأثيرات التصحر، من خلال الابتكار وتقنيات الإدارة المتكاملة للموارد المائية، كما تسلط الضوء على مشاريعها المتقدمة، مثل تطوير تقنيات معالجة المياه، وتحسين سلاسل الإمداد المائي، وتنفيذ استراتيجيات مبتكرة لخفض الهدر المائي، كما تستعرض برامجها في تقنيات الري الحديثة ومعالجة المياه، وإعادة استخدامها، بما يعزز الاستدامة البيئية ويحقق الأمن الغذائي.
        </p>
        </br>
        <p>
          وتأتي مشاركة منظومة المياه في “COP16” تأكيدًا للدور المحوري الذي تضطلع به قطاعاتها كافة، لدعم الجهود الوطنية لمواجهة التحديات المناخية والبيئية، امتثالًا لتوجيهات حكومة المملكة العربية السعودية بتوحيد الجهود الوطنية والدولية للتصدي للتحديات البيئية العالمية، وتقديم نموذج رائد ومتميز يُحتذى به في الحفاظ على الموارد الطبيعية وضمان استدامتها للأجيال القادمة.
        </p>
        </br>
        <p>
          عبر تقديم دراسات وقصص نجاح حول الاستخدام المستدام للمياه، وتطبيق مفهوم الاقتصاد الدائري، والتحول إلى الطاقة النظيفة، وإطلاق مبادرات مبتكرة لمواجهة شح المياه والحد من تأثيرات التصحر.
        </p>
        </br>
        <p>
          يذكر أن مؤتمر الأطراف السادس عشر لاتفاقية الأمم المتحدة لمكافحة التصحر (كوب16) في نسخته الحالية، يعدُّ منصة عالمية فريدة للمملكة العربية السعودية لتأكيد ريادتها في مواجهة التحديات البيئية. والأول من نوعه في منطقة الشرق الأوسط وشمال إفريقيا، حيث يجمع قادة وخبراء من 197 دولة.
        </p>
      `
    },
    {
      id: 47, // Incremented ID
      shortTitle: 'Saudi Water Authority Launches Six Strategic Directions at COP16',
      shortTitleAr: 'الهيئة السعودية للمياه تكشف عن 6 توجهات نوعية على هامش مؤتمر COP16',
      title: 'Saudi Water Authority Launches Six Strategic Directions at COP16',
      titleAr: 'الهيئة السعودية للمياه تكشف عن 6 توجهات نوعية على هامش مؤتمر COP16',
      imageUrl: '../../assets/images/news/news-47.webp', // Update with actual image URL
      location: this.en == 'ar' ? 'الرياض - المملكة العربية السعودية' : 'Riyadh - Saudi Arabia',
      dateEn: 'December 3, 2024',
      date: this.en == 'ar' ? '3 ديسمبر 2024' : 'December 3, 2024',
      readTime: this.en == 'ar' ? '4 دقائق للقراءة' : '4 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-47.webp', // Update with actual image URL
      content: `
        <p>
          The Saudi Water Authority has announced the launch of six strategic directions during its participation in the sixteenth session of the Conference of the Parties (COP16) of the United Nations Convention to Combat Desertification (UNCCD), hosted in Riyadh from December 2 to 13, 2024. This step reflects the Kingdom of Saudi Arabia’s commitment to environmental sustainability, addressing climate change challenges, and achieving the goals of Saudi Vision 2030 in protecting the environment and conserving natural resources.
        </p>
        </br>
        <p>
          The first direction, “Implementing the Concept of Environmental, Social, and Governance (ESG) Sustainability in the Water Sector,” focuses on embedding ESG standards into water sector policies, improving environmental and social performance, and enhancing transparency in resource management. The second direction, “Enhancing Environmental Compliance in the Water Sector,” ensures full adherence to environmental standards through infrastructure upgrades, adopting advanced technologies to reduce the environmental impact of water operations, and promoting the use of renewable energy.
        </p>
        </br>
        <p>
          The third direction, “Planting 50 Million Trees in the Water Sector Using Renewable Water Resources,” aligns with the Saudi Green Initiative, which aims to plant 10 billion trees, supporting efforts to expand vegetation cover, combat desertification, and improve air quality.
        </p>
        </br>
        <p>
          Through the fourth direction, “Reducing Carbon Emissions in the Water Sector,” the Authority aims to significantly lower carbon emissions from water production and desalination processes. This includes adopting environmentally friendly technologies, such as reverse osmosis, which has reduced energy consumption to a record 2.271 kWh per cubic meter of desalinated water. The initiative supports the Kingdom’s efforts to cut greenhouse gas emissions, targeting a reduction of 278 million tons of CO₂ equivalent annually by 2030.
        </p>
        </br>
        <p>
          The fifth direction, “Applying the Circular Economy Concept,” emphasizes reusing treated water, minimizing waste, and transforming byproducts of desalination into economic resources, thereby reducing environmental impact and improving resource efficiency.
        </p>
        </br>
        <p>
          Lastly, the sixth direction, “Developing Capabilities in the Water Sector,” focuses on building advanced human and technical expertise through intensive training programs, as well as promoting research and innovation in water technologies.
        </p>
        </br>
        <p>
          These strategic directions are expected to drive a transformative shift in the Kingdom’s water sector by reducing carbon emissions, enhancing compliance with global environmental standards, and mitigating environmental impacts. They also align with Saudi Arabia’s active role in addressing global environmental challenges.
        </p>
      `,
      contentAr: `
        <p>
          كشفت الهيئة السعودية للمياه عن ست توجهات استراتيجية على هامش مشاركتها في مؤتمر الأطراف السادس عشر لاتفاقية الأمم المتحدة لمكافحة التصحر “COP16”، الذي تستضيفه الرياض في الفترة من 2 إلى 13 ديسمبر 2024، في خطوة تعكس مواكبتها لالتزام المملكة العربية السعودية بدورها الريادي في تحقيق الاستدامة البيئية ومواجهة تحديات التغير المناخي، وجهودها لتحقيق أهداف رؤية 2030 في حماية البيئة والمحافظة على الموارد الطبيعية.
        </p>
        </br>
        <p>
          إذ تعزز من خلال توجه “تطبيق مفهوم الاستدامة البيئية والاجتماعية والحوكمة في قطاع المياه”، دمج معايير الاستدامة البيئية والاجتماعية والحوكمة في سياسات قطاع المياه، مع التركيز على تحسين الأداء البيئي والاجتماعي وتعزيز الشفافية في إدارة الموارد، فيما تتبنى من خلال توجه “تعزيز الالتزام البيئي في قطاع المياه” ضمان الامتثال الكامل للمعايير البيئية، بما يشمل تحديث البنية التحتية، وتبني تقنيات حديثة للحد من التأثيرات البيئية لعمليات المياه، وتعزيز استخدام الطاقة المتجددة.
        </p>
        </br>
        <p>
          وتواكب من خلال توجه "زراعة 50 مليون شجرة في قطاع المياه باستخدام المياه المتجددة" مبادرة السعودية الخضراء لزراعة 10 مليارات شجرة، لدعم جهود تنمية الغطاء النباتي ومكافحة التصحر وتحسين جودة الهواء.
        </p>
        </br>
        <p>
          وتستهدف عبر توجه "خفض الانبعاثات الكربونية في قطاع المياه” الوصول إلى مستويات كبيرة في خفض الانبعاثات الكربونية الناتجة عن عمليات إنتاج وتحلية المياه، من خلال استخدام تقنيات صديقة للبيئة مثل التناضح العكسي، التي ساهمت في تقليل استهلاك الطاقة بشكل قياسي إلى 2.271 كيلوواط/ساعة لكل متر مكعب من المياه المحلاة، وتسعى لدعم جهود خفض انبعاثات الغازات الدفيئة ضمن رؤية السعودية التي تستهدف خفض 278 مليون طن من مكافئ ثاني أكسيد الكربون سنويًا بحلول عام 2030.
        </p>
        </br>
        <p>
          كما كشفت الهيئة عن توجه “تطبيق مفهوم الاقتصاد الدائري” الذي يركز على إعادة استخدام المياه المعالجة، وتقليل الفاقد والهدر، وتحويل النفايات الناتجة عن عمليات التحلية إلى موارد اقتصادية، بما يسهم في تقليل التأثير البيئي وتحسين كفاءة الموارد.
        </p>
        </br>
        <p>
          وصولاً إلى توجه “تطوير قدرات قطاع المياه” بهدف بناء قدرات بشرية وفنية متقدمة من خلال برامج تدريبية مكثفة، وتعزيز البحث العلمي والابتكار في تقنيات المياه.
        </p>
        </br>
        <p>
          ومن المتوقع أن تسهم هذه التوجهات في تحقيق نقلة نوعية في قطاع المياه بالمملكة بخفض الانبعاثات الكربونية وتعزيز الامتثال بالمعايير البيئية العالمية وتقليل التأثيرات السلبية على البيئة، ومواكبة التزام المملكة بدورها الفعّال في معالجة القضايا البيئية العالمية.
        </p>
      `
    },
    {
      id: 48, // Incremented ID
      shortTitle: 'Saudi Water Authority Wins Diamond Award for Accrual Accounting with 100% Compliance',
      shortTitleAr: 'الهيئة السعودية للمياه تحقق الجائزة الماسية للاستحقاق المحاسبي بنسبة التزام 100%',
      title: 'Saudi Water Authority Wins Diamond Award for Accrual Accounting with 100% Compliance',
      titleAr: 'الهيئة السعودية للمياه تحقق الجائزة الماسية للاستحقاق المحاسبي بنسبة التزام 100%',
      imageUrl: '../../assets/images/news/news-48.webp', // Replace with the actual image URL
      contentImageUrl: '../../assets/images/news/news-48.webp', // Replace with the actual image URL
      location: this.en === 'ar' ? 'الرياض - المملكة العربية السعودية' : 'Riyadh - Saudi Arabia',
      dateEn: 'December 8, 2024',
      date: this.en === 'ar' ? '8 ديسمبر 2024' : 'December 8, 2024',
      readTime: this.en === 'ar' ? '4 دقائق للقراءة' : '4 mins Read Time',
      content: `
        <p>
          The Saudi Water Authority has been awarded the Diamond Award in the "Accrual Accounting Pioneers" Program, organized by the Accrual Accounting Center, in the category of Sustainability and Excellence. Competing with 250 government entities, the Authority’s achievement reaffirms its leadership in implementing the highest standards of sustainability and financial transparency.
        </p>
        </br>
        <p>
          The Authority excelled by achieving 100% compliance in submitting its 2023 financial statements, which were externally audited in accordance with international accounting standards. This milestone included launching initiatives to modernize financial policies in line with national regulations, implementing advanced technologies to improve financial resource management, budget planning, and enhancing governance and financial sustainability.
        </p>
        </br>
        <p>
          Through integrated strategic efforts, the Authority has improved the efficiency of financial data management and applied standards of transparency and accountability, contributing to outstanding financial performance. These accomplishments have also supported the transition from a cash basis to an accrual accounting system, aligning with the goals of Saudi Vision 2030 to enhance data quality and improve the Kingdom’s credit rating.
        </p>
        </br>
        <p>
          This award crowns the Saudi Water Authority’s commitment to adopting global best practices in accounting, reinforcing transparency and financial governance, and supporting national development and sustainability goals.
        </p>
      `,
      contentAr: `
        <p>
          حصلت الهيئة السعودية للمياه على الجائزة الماسية ضمن برنامج رواد الاستحقاق المحاسبي، الذي نظمه مركز الاستحقاق المحاسبي، وذلك عن فئة الاستدامة والتميز، التي حظيت بمشاركة 250 جهة حكومية متنافسة، تأكيدًا لريادتها في تطبيق أعلى معايير الاستدامة والشفافية المالية.
        </p>
        </br>
        <p>
          وتميزت الهيئة بتحقيق نسبة التزام بلغت 100% في تقديم القوائم المالية لعام 2023م، والتي خضعت للمراجعة الخارجية وفق معايير المحاسبة الدولية، حيث شملت إطلاق مبادرات لتحديث السياسات المالية بما يتوافق مع الأنظمة الوطنية، وتفعيل تقنيات متقدمة لتحسين إدارة الموارد المالية، والتخطيط للميزانيات، وتعزيز الحوكمة والاستدامة المالية.
        </p>
        </br>
        <p>
          وتمكنت الهيئة عبر جهود استراتيجية متكاملة من تعزيز كفاءة إدارة البيانات المالية وتطبيق معايير الشفافية والمساءلة، ما أسهم في تحقيق أعلى مستويات الأداء المالي. كما أسهمت هذه الإنجازات في دعم التحول من الأساس النقدي إلى أساس الاستحقاق المحاسبي، بما يواكب مستهدفات رؤية السعودية 2030 لتحسين جودة البيانات وتعزيز التصنيف الائتماني للمملكة.
        </p>
        </br>
        <p>
          وتتوج هذه الجائزة التزام الهيئة السعودية للمياه بتطبيق أفضل الممارسات المحاسبية العالمية، ودورها في تعزيز الشفافية والحوكمة المالية، ضمن مساعيها لتحقيق الاستدامة ودعم التنمية الوطنية.
        </p>
      `
    },
    {
      id: 49, // Unique identifier
      shortTitle: 'Saudi Arabia to Host 2026 IDRA World Congress',
      shortTitleAr: 'المملكة تفوز باستضافة المؤتمر العالمي لتحلية المياه وإعادة استخدامها IDRA 2026',
      title: 'Saudi Arabia to Host 2026 IDRA World Congress',
      titleAr: 'المملكة تفوز باستضافة المؤتمر العالمي لتحلية المياه وإعادة استخدامها IDRA 2026',
      imageUrl: '../../assets/images/news/news-49.webp', // Path to the main image
      contentImageUrl: '../../assets/images/news/news-49.webp', // Path to the content-specific image
      location: this.en === 'ar' ? 'الرياض - المملكة العربية السعودية' : 'Riyadh - Saudi Arabia',
      dateEn: 'December 9, 2024', // English date
      date: this.en === 'ar' ? '9 ديسمبر 2024' : 'December 9, 2024', // Dynamic date
      readTime: this.en === 'ar' ? '4 دقائق للقراءة' : '4 mins Read Time', // Dynamic read time
      content: `
        <p>
          The International Desalination and Reuse Association (IDRA) has announced that Saudi Arabia will host the 2026 IDRA World Congress, following the current session held in Abu Dhabi under the theme “Addressing Water Scarcity.” The event brings together experts and specialists from around the globe, reaffirming Saudi Arabia’s leadership as a key global player in the water sector and a strong advocate for sustainability and water security initiatives.
        </p>
        <br/>
        <p>
          This selection highlights the Kingdom’s prominent role in addressing water challenges as the world’s largest producer of desalinated water. Saudi Arabia’s extensive record of technological innovations and sustainable initiatives has propelled significant progress in enhancing water security through advanced desalination technologies and innovative reuse practices. The decision aligns with the Saudi Vision 2030, which prioritizes sustainable development and the advancement of strategic sectors, positioning Saudi Arabia as a global hub for innovation in desalination technologies and renewable energy.
        </p>
        <br/>
        <p>
          The upcoming congress will provide an international platform to address growing water challenges, including water scarcity and the impacts of climate change. Experts and specialists from over 60 countries will gather to showcase the latest technological innovations and sustainable solutions in the water sector. The event will also foster international collaboration and build strategic partnerships aimed at developing innovative, practical solutions to global water issues.
        </p>
        <br/>
        <p>
          The global trust in Saudi Arabia’s selection to host the next congress underscores its ongoing efforts to promote environmental sustainability and protect natural resources. These efforts include the establishment of a global water organization headquartered in Riyadh to unify international efforts in addressing water challenges comprehensively. The announcement also coincides with Saudi Arabia’s hosting of COP16, further demonstrating the Kingdom’s commitment to adopting innovative solutions to environmental and climate issues. This commitment aligns with its approach to achieving harmony between water sustainability and environmental protection.
        </p>
        <br/>
        <p>
          Saudi Arabia’s hosting of the 2026 IDRA World Congress marks another strategic step in solidifying its pivotal role in shaping a sustainable water future. It reinforces the Kingdom’s position as a global leader in water innovation, blending technological advancement with strategic vision, and opening the door for global collaboration in addressing increasing water challenges.
        </p>
      `,
      contentAr: `
        <p>
          أعلنت المنظمة الدولية لتحلية المياه وإعادة استخدامها (IDRA) اختيار المملكة العربية السعودية لاستضافة المؤتمر العالمي لتحلية المياه وإعادة استخدامها IDRA لعام 2026، خلال انعقاد دورته الحالية التي تستضيفها العاصمة الإماراتية أبوظبي تحت شعار “معالجة ندرة المياه”، بمشاركة نخبة من الخبراء والمختصين من دول العالم كافة، تأكيدًا على مكانة المملكة الريادية؛ بوصفها أحد أهم اللاعبين العالميين في قطاع المياه والداعمين لجهود ومبادرات الاستدامة والأمن المائي.
        </p>
        <br/>
        <p>
          ويعزز هذا الاختيار موقع المملكة الريادي في مواجهة التحديات المائية، باعتبارها أكبر منتج عالمي للمياه المحلاة، وامتلاكها سجلًا حافلًا من الابتكارات التقنية والمبادرات المستدامة، بعدما استطاعت من خلال مشروعاتها العملاقة تحقيق تقدم بارز ونوعي في تعزيز الأمن المائي، باستخدام تقنيات تحلية المياه المتقدمة وإعادة استخدام مبتكرة، كما تأتي في إطار التزام المملكة برؤية 2030، التي تسعى إلى تحقيق التنمية المستدامة وتطوير قطاعات استراتيجية، يُعد قطاع المياه أحد أبرز محاورها، التي جعلت السعودية مركزًا عالميًا للابتكار في تقنيات تحلية المياه والطاقة المتجددة.
        </p>
        <br/>
        <p>
          سيوفر المؤتمر في نسخته المنتظرة منصةً دوليةً لمناقشة التحديات المائية المتزايدة، بما في ذلك ندرة المياه وأثر التغير المناخي، وسيجمع نخبة الخبراء والمختصين من أكثر من 60 دولة، لاستعراض أحدث الابتكارات التقنية والحلول المستدامة في مجال المياه. كما سيتيح فرصة لتعزيز التعاون الدولي وبناء شراكات استراتيجية، تهدف إلى إيجاد حلول مبتكرة وعملية لمشكلات المياه على المستوى العالمي.
        </p>
        <br/>
        <p>
          وتؤكد الثقة العالمية في اختيار المملكة لاستضافة الدورة القادمة جهودها المستمرة لتعزيز الاستدامة البيئية وحماية الموارد الطبيعية، من أبرزها تأسيس منظمة عالمية للمياه مقرها الرياض، لتوحيد الجهود الدولية لمعالجة تحديات المياه بشكل شامل، إلى جانب تزامن الإعلان مع استضافة المملكة لمؤتمر الأطراف (COP16) الذي يعكس التزامها بتبني حلول مبتكرة في قضايا البيئة والمناخ، وهو التزام يدعم توجهاتها نحو تحقيق تكامل بين استدامة المياه وحماية البيئة.
        </p>
        <br/>
        <p>
          الجدير بالذكر أن استضافة المملكة للمؤتمر العالمي لتحلية المياه 2026 خطوة استراتيجية أخرى تؤكد دورها المحوري في تشكيل مستقبل مائي مستدام، يعزز مكانتها كدولة قائدة في مجال المياه، تجمع بين التطور التقني والرؤية الاستراتيجية، وتفتح الباب أمام العالم للتعاون في مواجهة التحديات المائية المتزايدة.
        </p>
      `
    },
    {
      id: 50,
      shortTitle: "SWA and MBSC Conclude High-Potential Development Program",
      shortTitleAr: "الهيئة السعودية للمياه وكلية الأمير محمد بن سلمان تختتمان برنامج تطوير القدرات",
      title: "Saudi Water Authority, Prince Mohammed Bin Salman College Conclude High-Potential Development Program",
      titleAr: "الهيئة السعودية للمياه وكلية الأمير محمد بن سلمان تختتمان برنامج تطوير القدرات للقيادات الواعدة",
      imageUrl: "../../assets/images/news/news-50.webp",
      contentImageUrl: "../../assets/images/news/news-50.webp",
      location: this.en === 'ar' ? 'مدينة الملك عبدالله الاقتصادية - المملكة العربية السعودية' : 'King Abdullah Economic City, Saudi Arabia',
      dateEn: "December 19, 2024",
      date: this.en === 'ar' ? '19 ديسمبر 2024' : 'December 19, 2024',
      readTime: this.en === 'ar' ? '4 دقائق للقراءة' : '4 mins Read Time',
      content: `
        <p>
          Under the patronage of His Excellency Eng. Abdullah bin Ibrahim Al-Abdulkarim, President of the Saudi Water Authority (SWA), and Prof. Zeger Degraeve, Dean of Prince Mohammed Bin Salman College (MBSC) of Business & Entrepreneurship, the High-Potential Development Program concluded today (Thursday) at King Abdullah Economic City.
        </p>
        <br/>
        <p>
          The program saw the participation of 70 trainees from the Authority’s staff and was organized as part of a strategic Memorandum of Understanding between the Authority and the College. The agreement includes collaboration in leadership development, digital transformation support, women’s empowerment, and national workforce development.
        </p>
        <br/>
        <p>
          The program aims to prepare a new generation of leaders to achieve excellence in the water sector and other critical industries in the Kingdom. It focuses on enabling participants to enhance self-awareness, identify strengths, and develop advanced leadership skills aligned with institutional success requirements.
        </p>
        <br/>
        <p>
          Additionally, the program emphasizes fostering a culture of innovation and transformative thinking to create sustainable impact and build effective professional partnerships that promote collaboration and knowledge exchange.
        </p>
        <br/>
        <p>
          This partnership reflects the Saudi Water Authority’s commitment to supporting sustainable development and investing in leadership capacity building, enhancing operational efficiency, and solidifying its role as a key contributor to achieving the objectives of Saudi Vision 2030.
        </p>
        <br/>
        <p>
          It also aligns with the mission of Prince Mohammed Bin Salman College to prepare entrepreneurial leaders equipped with strategic thinking and innovation skills.
        </p>
      `,
      contentAr: `
        <p>
          بحضور معالي رئيس الهيئة السعودية للمياه المهندس عبدالله بن إبراهيم العبدالكريم، وعميد كلية الأمير محمد بن سلمان للإدارة وريادة الأعمال البروفيسور زيجر ديجريف، اختتم في مدينة الملك عبدالله الاقتصادية، برنامج تطوير القدرات للقيادات الواعدة بمشاركة 70 متدرب ومتدربة من منسوبي الهيئة واللذي نُظَّمَ بالشراكة بين الهيئة والكلية كجزء من مذكرة التفاهم الاستراتيجية التي تتضمن التعاون في تطوير القيادات، ودعم التحول الرقمي، وتمكين المرأة، وتنمية الكوادر الوطنية. مستهدفاً إعداد جيل جديد من القادة لتحقيق التميز في قطاع المياه والقطاعات الحيوية في المملكة، والتركيز على تمكين المشاركين من تعزيز الوعي الذاتي واكتشاف نقاط القوة، وتطوير مهارات قيادية متقدمة تتماشى مع متطلبات النجاح المؤسسي، إلى جانب ترسيخ ثقافة الابتكار والتفكير التحولي لتحقيق أثر مستدام، وبناء شراكات مهنية فعّالة تعزز التعاون وتبادل الخبرات.
        </p>
        <br/>
        <p>
          وتعكس هذه الشراكة، التزام الهيئة السعودية للمياه بدعم مسيرة التنمية المستدامة والاستثمار في بناء القدرات القيادية، تعزيزًا لكفاءتها التشغيلية وترسيخًا لدورها كمحرك مساهم في تحقيق أهداف رؤية المملكة 2030، كما تتماشى مع رسالة كلية الأمير محمد بن سلمان في إعداد قادة رياديين يمتلكون مهارات التفكير الاستراتيجي والابتكار.
        </p>
      `
    },
    {
      id: 51,
      shortTitle: "In Meeting Chaired by Deputy Governor of Makkah Region, Water Sector Reviews Strategy and Water Service Projects",
      shortTitleAr: "في اجتماع ترأسه نائب أمير منطقة مكة المكرمة.. منظومة المياه تستعرض استراتيجيها ومشاريع المياه المتعلقة بخدمات المياه في المنطقة ",
      title: "In Meeting Chaired by Deputy Governor of Makkah Region, Water Sector Reviews Strategy and Water Service Projects",
      titleAr: "في اجتماع ترأسه نائب أمير منطقة مكة المكرمة.. منظومة المياه تستعرض استراتيجيها ومشاريع المياه المتعلقة بخدمات المياه في المنطقة ",
      imageUrl: "../../assets/images/news/news-51.webp",
      contentImageUrl: "../../assets/images/news/news-51.webp",
      location: this.en === 'ar' ? 'جدة - المملكة العربية السعودية' : 'Jeddah, Saudi Arabia',
      dateEn: "December 25, 2024",
      date: this.en === 'ar' ? '25 ديسمبر 2024 ' : 'December 25, 2024',
      readTime: this.en === 'ar' ? '5 دقائق للقراءة' : '5 mins Read Time',
      content: `
        <p>
          The water sector reviewed the latest developments in water projects within the Makkah Region during a meeting chaired by His Royal Highness Prince Saud bin Mishaal bin Abdulaziz, Deputy Governor of Makkah Region, at the Makkah Region Emirate headquarters in Jeddah. The meeting was attended by several princes, His Excellency Eng. Abdullah Al-Abdulkarim, President of the Saudi Water Authority, and leaders from the water sector.
        </p>
        <br/>
        <p>
          During the meeting, HRH was briefed on the strategy, ongoing development projects related to water services in the region, and future projects aimed at enhancing the quality of services provided.
        </p>
        <br/>
        <p>
          The region currently has 432 approved water distribution projects, with a total budget exceeding SAR 44 billion. These include 265 water projects, 129 sanitation projects, and 38 projects for design, supervision, and consultancy.
        </p>
        <br/>
        <p>
          The meeting featured a detailed explanation of the plans and initiatives implemented by the Saudi Water Authority in collaboration with its partners to improve water and environmental services in the region. Discussions addressed challenges facing the team and proposed solutions to achieve goals and enhance the water system. The efforts include utilizing natural water resources such as the region’s 71 dams, which have a total capacity of 863 million cubic meters, as well as development projects aimed at improving citizen services, achieving well-being, and enhancing quality of life in line with the aspirations of the Kingdom’s leadership.
        </p>
        <br/>
        <p>
          During the meeting, the sector also presented key initiatives, including the Government, Schools, and Mosques Water Efficiency Program and the Government Consumption Reduction Initiative, which is being implemented across nine governorates in the region.
        </p>
        <br/>
        <p>
          Additionally, the meeting highlighted development opportunities to improve infrastructure, execute a range of projects, and sign operational and supervisory contracts that adhere to approved specifications and standards. These efforts translate plans into tangible service projects that play a significant role in enhancing operational efficiency, improving performance, and expanding water network coverage across the governorates of the Makkah Region.
        </p>
      `,
      contentAr: `
      <p>
        استعرضت منظومة المياه آخر التطورات المتعلقة بتنفيذ المشاريع المائية في منطقة مكة المكرمة، جاء ذلك في اجتماع ترأسه صاحب السمو الملكي الأمير سعود بن مشعل بن عبدالعزيز نائب أمير منطقة مكة المكرمة، في مقر الإمارة بجدة، بحضور عدد من أصحاب السمو الأمراء، ومعالي رئيس الهيئة السعودية للمياه المهندس عبدالله العبدالكريم وقيادات منظومة المياه.
      </p>
      <br/>
      <p>
        واطلع سموه خلال الاجتماع على استراتيجية الأعمال والمشاريع التطويرية المتعلقة بخدمات المياه في المنطقة وآلية سير العمل فيها، والمشاريع المستقبلية؛ بهدف الارتقاء بمستوى الخدمات المقدمة.
      </p>
      <br/>
      <p>
        وقد بلغ عدد مشاريع توزيع المياه المعتمدة في المنطقة 432 مشروعًا بتكلفة مالية تجاوزت 44 مليار ريال، منها 265 مشروعًا للمياه، و129 مشروعًا للصرف الصحي، و38 مشروعًا للتصاميم والإشراف والاستشاريين.
      </p>
      <br/>
      <p>
        تخلل الاجتماع شرح تفصيلي عن الخطط والأعمال التي تنفذها الهيئة السعودية للمياه مع شركائها من الجهات، لتطوير خدماتها المقدمة بالقطاع المائي والبيئي في المنطقة، ومناقشة التحديات التي تواجه الفريق وطرق تجاوزها؛ بوضع الحلول اللازمة لتحقيق الأهداف، وتعزيز منظومة المياه من خلال الموارد المائية الطبيعية المتاحة، التي يأتي من ضمنها السدود في المنطقة البالغ عددها 71 سدًا، بسعة إجمالية تبلغ 863 مليون م3، إلى جانب المشاريع التطويرية، التي ترتقي بخدمة المواطن، وتحقق الرفاهية والوصول إلى جودة الحياة، وفقًا لتطلعات القيادة الرشيدة.
      </p>
      <br/>
      <p>
        واستعرضت المنظومة لسموه خلال الاجتماع، أبرز مبادرات الهيئة، ومن أهمها مبادرة مشروع الترشيد الحكومي والمدارس والمساجد، ومبادرة خفض الاستهلاك في الجهات الحكومية، المنفذة في 9 محافظات بالمنطقة.
      </p>
      <br/>
      <p>
        وتم خلال الاجتماع التطرق إلى الفرص التطويرية التي من خلالها سيتم الإسهام في تحسين البنية التحتية، بالإضافة إلى تنفيذ حزمة من المشاريع وإبرام العقود التشغيلية والإشرافية طبقًا للمواصفات والمعايير المعتمدة، التي تترجم الخطط على أرض الواقع بمشاريع خدمية ملموسة، تؤدي دورًا كبيرًا في رفع الكفاءة التشغيلية، وتحسين الأداء، وزيادة نسبة التغطية بشبكات المياه في محافظات منطقة مكة المكرمة.
      </p>
    `
    },
    {
      id: 52,
      shortTitle: "Saudi Water Authority Participates in 4th Hajj Conference and Exhibition",
      shortTitleAr: "الهيئة السعودية للمياه تشارك في النسخة الرابعة من مؤتمر ومعرض الحج",
      title: "Saudi Water Authority Participates in 4th Hajj Conference and Exhibition to Showcase Innovative Solutions for Pilgrims and Umrah Performers",
      titleAr: "لاستعراض الحلول المبتكرة في خدمة الحجاج والمعتمرين.. الهيئة السعودية للمياه تشارك في النسخة الرابعة من مؤتمر ومعرض الحج",
      imageUrl: "../../assets/images/news/news-52.webp",
      contentImageUrl: "../../assets/images/news/news-52.webp",
      location: this.en === 'ar' ? 'جدة - المملكة العربية السعودية' : 'Jeddah, Saudi Arabia',
      dateEn: "January 14, 2025",
      date: this.en === 'ar' ? '14 يناير 2025' : 'January 14, 2025',
      readTime: this.en === 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      content: `
      <p>
        The Saudi Water Authority is participating in the 4th Hajj Conference and Exhibition, organized by the Ministry of Hajj and Umrah, running until January 16, 2025, in Jeddah. The participation aims to highlight the efforts of the water sector, foster collaboration with stakeholders involved in Hajj, and exchange best practices and expertise to deliver world-class services that meet the needs of pilgrims and Umrah performers in a sustainable and innovative environment.
      </p>
      <br/>
      <p>
        Through its participation, the Authority showcases its water management efforts during Hajj and its role in implementing smart technologies to optimize water consumption and enhance efficiency in the holy sites. It also presents its initiatives in innovation, sustainability, and environmentally friendly solutions to ensure the comfort of pilgrims, enabling them to perform their rituals with ease and peace of mind.
      </p>
      <br/>
      <p>
        Visitors to the Authority's pavilion at the accompanying exhibition will have the opportunity to explore its key future projects and innovative solutions in water resource management, emphasizing its pivotal role in achieving the objectives of Saudi Vision 2030 to enhance the experience of pilgrims and Umrah performers.
      </p>
    `,
      contentAr: `
      <p>
        تشارك الهيئة السعودية للمياه في مؤتمر ومعرض الحج بنسخته الرابعة، والذي تنظمه وزارة الحج والعمرة ويستمر حتى 16 يناير 2025م بمدينة جدة، حيث تهدف المشاركة إلى استعراض جهود منظومة المياه وتعزيز التعاون مع الجهات المعنية بالحج وتبادل أفضل الممارسات والخبرات، لتقديم خدمات ذات جودة عالمية تلبي احتياجات الحجاج والمعتمرين في بيئة مستدامة ومبتكرة.
      </p>
      <br/>
      <p>
        وتستعرض "الهيئة" عبر مشاركتها أعمال منظومة المياه في الحج، ودورها في توفير تقنيات ذكية لإدارة استهلاك المياه وتحسين كفاءتها في المشاعر المقدسة، بالإضافة إلى استعراض مبادراتها المتعلقة بالابتكار والاستدامة والحلول الصديقة للبيئة لراحة ضيوف الرحمن وأداء مناسك الحج والعمرة بكل يسر وطمأنينة.
      </p>
      <br/>
      <p>
        كما تتيح الهيئة للزوار عبر جناحها في المعرض المصاحب فرصة لاستكشاف أبرز مشاريعها المستقبلية وحلولها المبتكرة في إدارة الموارد المائية، ودورها المحوري في تحقيق مستهدفات رؤية السعودية 2030 لتعزيز تجربة ضيوف الرحمن.
      </p>
    `
    }, {
      id: 53,
      shortTitle: "Water Sector Concludes Participation in 4th Future Minerals Forum",
      shortTitleAr: "\"منظومة المياه\" تختتم مشاركتها في مؤتمر التعدين الدولي",
      title: "Water Sector Concludes Participation in 4th Future Minerals Forum Highlighting Efforts in Sustainable Brine Management and Circular Economy Principles",
      titleAr: "\"منظومة المياه\" تختتم مشاركتها في مؤتمر التعدين الدولي باستعراض جهودها في تطوير الإدارة المستدامة لمياه الرجيع الملحي وتعزيز مبادئ الاقتصاد الدائري",
      imageUrl: "../../assets/images/news/news-53.webp",
      contentImageUrl: "../../assets/images/news/news-53.webp",
      location: this.en === 'ar' ? 'الرياض - المملكة العربية السعودية' : 'Riyadh, Saudi Arabia',
      dateEn: "January 16, 2025",
      date: this.en === 'ar' ? '16 يناير 2025' : 'January 16, 2025',
      readTime: this.en === 'ar' ? '5 دقائق للقراءة' : '5 mins Read Time',
      content: `
      <p>
        The water sector, represented by the Saudi Water Authority, concluded its participation as a strategic partner in the 4th Future Minerals Forum under the theme "Creating Impact." The conference, organized by the Ministry of Industry and Mineral Resources, was held at the King Abdulaziz International Conference Center in Riyadh from January 13 to 16, 2025.
      </p>
      <br/>
      <p>
        This participation aligns with the water sector's efforts to enhance integration between the water and mining sectors and highlight its role in achieving water resource sustainability and supporting industrial operations. It marks a strategic step to emphasize the importance of water as a key resource driving sustainable economic development in line with the aspirations of Saudi Vision 2030.
      </p>
      <br/>
      <p>
        During the conference and accompanying exhibition, the water sector showcased the vital role of water supplies in supporting the mining sector, highlighting water's importance across all stages of mining operations. Efforts to develop sustainable brine management were presented as an emerging economic opportunity. These efforts include the application of zero-liquid-discharge (ZLD) technology, which aims to minimize water loss and utilize valuable minerals and elements in brine, contributing to resource sustainability and increased economic value.
      </p>
      <br/>
      <p>
        The water sector participated in a panel discussion titled: "Sustainable Water Management Strategy and Its Positive Impact on the Mining Industry." The discussion explored promising investment opportunities in brine mining, maximizing its potential through ZLD technology, promoting circular economy principles, reusing treated water for the mining sector, and fostering partnerships between the water and mining sectors.
      </p>
      <br/>
      <p>
        This participation reflects the water sector's commitment to maximizing the benefits of treated water and reusing it to support mining industries, reducing the depletion of natural resources, and achieving greater operational efficiency. It aligns with circular economy principles, minimizing waste, and reusing resources in innovative and sustainable ways. The initiative highlights the Kingdom's commitment to adopting advanced solutions that integrate key sectors, reinforcing Saudi Arabia's position as a global hub for innovation and sustainability.
      </p>
      <br/>
      <p>
        The water sector places significant emphasis on strategic partnerships with the mining industry to support sustainable development goals and foster technological innovation in water management. It is dedicated to providing innovative solutions that meet the needs of the mining sector, continuously improving environmental impact while promoting integration between various sectors to achieve long-term economic and environmental sustainability.
      </p>
    `,
      contentAr: `
      <p>
        اختتمت منظومة المياه، ممثلة بالهيئة السعودية للمياه، مشاركتها في مؤتمر التعدين الدولي بنسخته الرابعة، كشريك استراتيجي، تحت شعار "تحقيق الأثر"، في مدينة الرياض، خلال الفترة من 13 إلى 16 يناير 2025م، بتنظيم وزارة الصناعة والثروة المعدنية بمركز الملك عبدالعزيز الدولي للمؤتمرات.
      </p>
      <br/>
      <p>
        تأتي هذه المشاركة، ضمن جهود منظومة المياه لتعزيز التكامل بين قطاعي المياه والتعدين، واستعراض دورها في تحقيق استدامة الموارد المائية، ودعم العمليات الصناعية، حيث تُعد هذه المشاركة خطوةً استراتيجيةً لتسليط الضوء على دور المياه كمورد أساسي، يدعم التنمية الاقتصادية المستدامة في المملكة، بما يتماشى مع تطلعات رؤية السعودية 2030.
      </p>
      <br/>
      <p>
        واستعرضت منظومة المياه خلال المؤتمر والمعرض المصاحب، أهمية إمدادات المياه في دعم قطاع التعدين، باعتبارها عنصرًا حيويًا في جميع مراحل العمليات التعدينية، وجهودها في تطوير الإدارة المستدامة لمياه الرجيع الملحي، التي تمثل فرصةً اقتصاديةً واعدة، وتشمل هذه الجهود تطبيق تقنية "صفر رجيع ملحي"، التي تهدف إلى تقليل الفاقد المائي، واستثمار المعادن والعناصر القيمة الموجودة في المياه المالحة، بما يسهم في تعزيز استدامة الموارد وزيادة القيمة الاقتصادية.
      </p>
      <br/>
      <p>
        وشاركت منظومة المياه بجلسة حوارية بعنوان: "استراتيجية ادارة المياه المستدامة والاثر الايجابي على صناعة التعدين"، والتي ناقشت فيها الفرص الاستثمارية الواعدة في تعدين مياه الرجيع الملحي، وتعظيم الاستفادة منها، باستخدام تقنية صفر رجيع ملحي، وتعزيز مبادئ الاقتصاد الدائري، بالإضافة إلى إعادة استخدام المياه المعالجة لقطاع التعدين، وشراكات دعم التعدين في قطاع المياه.
      </p>
      <br/>
      <p>
        وتعكس هذه المشاركة التزام منظومة المياه بتعظيم الاستفادة من المياه المعالجة، وإعادة استخدامها لدعم الصناعات التعدينية، بما يسهم في تقليل استنزاف الموارد الطبيعية، وتحقيق كفاءة أعلى في العمليات، بما يتماشى مع مبادئ الاقتصاد الدائري، وتقليل الهدر، وإعادة استخدام الموارد بشكل مبتكر ومستدام، وتعكس التزام المملكة بتبني حلول متقدمة، تحقق التكامل بين القطاعات الحيوية، وتعزز مكانتها كوجهة عالمية للابتكار والاستدامة.
      </p>
      <br/>
      <p>
        يذكر أن منظومة المياه، تعطي أهمية بالغة للشراكات الاستراتيجية مع قطاع التعدين؛ لدعم تحقيق أهداف التنمية المستدامة، وتعزيز الابتكار التقني في مجال إدارة المياه، كما تحرص على تقديم حلول مبتكرة، تلبي احتياجات قطاع التعدين، واستمرارية تحسن الأثر البيئي، مع التركيز على التكامل بين القطاعات المختلفة لتحقيق استدامة اقتصادية وبيئية على المدى الطويل.
      </p>
    `
    },
    {
      id: 54,
      shortTitle: 'SWA President Concludes Singapore Visit',
      shortTitleAr: 'رئيس الهيئة السعودية للمياه يختتم زيارة سنغافورة',
      title: 'Saudi Water Authority President Concludes Official Visit to Singapore Highlighting Investment Opportunities and Innovative Solutions in the Water Sector',
      titleAr: 'رئيس الهيئة السعودية للمياه يختتم زيارة رسمية إلى سنغافورة باستعراض الفرص الاستثمارية والحلول المبتكرة في قطاع المياه',
      location: this.en === 'ar' ? 'الرياض - المملكة العربية السعودية' : 'Riyadh, Saudi Arabia',
      dateEn: 'January 27, 2025',
      date: this.en === 'ar' ? 'يناير 27, 2025' : 'January 27, 2025',
      readTime: this.en === 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      imageUrl: "../../assets/images/news/news-54-3.webp",
      contentImageUrl: "../../assets/images/news/news-54-3.webp", content: `

        <p>The Saudi Water Authority delegation, led by His Excellency Eng. Abdullah bin Ibrahim Al-Abdulkarim, concluded a two-day official visit to Singapore with the participation of leaders from various water sector entities. The visit aimed to enhance international cooperation in water resource management and included participation in the Saudi-Singapore Water Conference and visits to specialized companies.</p>
        </br>
        <p>During the visit, H.E. Eng. Al-Abdulkarim held a series of high-level meetings, including discussions with Ms. Amy Khor, Senior Minister of State for Sustainability and the Environment in Singapore, and Mr. Tze Chin Ong Chief Executive of Singapore's National Water Agency. The meetings focused on shared issues such as efficient water resource management, strengthening water security, and ensuring sustainability.</p>
        </br>
        <p>The visit also included field tours of several water technology companies to explore the latest research and innovations in water treatment, digitalization technologies, and solutions to improve operational efficiency.</p>
        </br>
        <p>His Excellency chaired the opening of the Saudi-Singapore Water Conference, which witnessed broad participation from experts, decision-makers, and entrepreneurs. The conference highlighted investment opportunities and incentives offered by Saudi Arabia for water sector investors, as well as innovations and solutions that support the sector's long-term sustainability. Additionally, H.E. participated in a roundtable meeting that brought together innovators, entrepreneurs, and startups.</p>
        </br>
        <p>The conference also saw the signing of four Memorandums of Understanding between the Saudi Water Authority, represented by the Water Academy (the academic arm of the Authority), and the Water Technology Innovation and Research Development Institute (the research arm of the Authority), and several Singaporean companies. These agreements aim to enhance strategic cooperation, implement knowledge exchange programs, develop technical skills, and conduct innovative research for sustainable water solutions.</p>
        </br>
        <p>The Saudi Water Authority, along with the National Water Company, the Saudi Water Partnerships Company, the Ministry of Investment, and the Public Investment Fund, delivered presentations during the conference. These presentations focused on showcasing investment opportunities in the water sector, exploring potential strategic partnerships, and highlighting innovations and technological solutions that contribute to enhancing operational efficiency and achieving environmental and developmental goals.</p>
         <div class="py-5">
                    <div class="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:grid-rows-2 sm:gap-x-6 lg:gap-6">
                        <div class="group relative overflow-hidden rounded-lg sm:row-span-2 transition-all duration-300 ease-in-out hover:scale-105">
                            <img src="../../assets/images/news/news-54-1.webp" alt="image" class="h-full w-full object-cover object-center" />
                            <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                            <div class="absolute inset-0 flex items-end p-6">
                                <div>
                                    <h3 class="font-semibold text-white">
                                        <a target="_blank" href="../../assets/images/news/news-54-1.webp">
                                            <span class="absolute inset-0"></span>
                                        </a>
                                    </h3>
                                    <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                </div>
                            </div>
                        </div>
                        <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                            <img src="../../assets/images/news/news-54-2.webp" alt="image" class="h-full w-full object-cover object-center" />
                            <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                            <div class="absolute inset-0 flex items-end p-6">
                                <div>
                                    <h3 class="font-semibold text-white">
                                        <a href="../../assets/images/news/news-54-2.webp" target="_blank">
                                            <span class="absolute inset-0"></span>
                                        </a>
                                    </h3>
                                    <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                </div>
                            </div>
                        </div>
                        <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                            <img src="../../assets/images/news/news-54-4.webp" alt="image" class="h-full w-full object-cover object-center" />
                            <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                            <div class="absolute inset-0 flex items-end p-6">
                                <div>
                                    <h3 class="font-semibold text-white">
                                        <a href="../../assets/images/news/news-54-4.webp" target="_blank">
                                            <span class="absolute inset-0"></span>
                                        </a>
                                    </h3>
                                    <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
      `,
      contentAr: `

        <p>اختتم وفد منظومة المياه، برئاسة معالي رئيس الهيئة السعودية للمياه المهندس عبدالله بن إبراهيم العبدالكريم، زيارة رسمية إلى جمهورية سنغافورة استمرت يومين، بمشاركة عدد من قيادات قطاعات المنظومة، ضمن جهود تعزيز التعاون الدولي في مجال إدارة الموارد المائية، إضافة إلى المشاركة في أعمال المؤتمر السعودي السنغافوري للمياه وزيارة الشركات المتخصصة.</p>
        </br>
        <p>خلال الزيارة، عقد معالي المهندس عبدالله العبدالكريم سلسلة من الاجتماعات رفيعة المستوى، أبرزها لقاؤه مع السيدة إيمي كور، نائب وزير الاستدامة والبيئة في سنغافورة، والسيد أونغ تزي تشين، الرئيس التنفيذي لوكالة المياه الوطنية السنغافورية.</p>
        </br>
        <p>ناقش الجانبان القضايا المشتركة، بما في ذلك إدارة الموارد المائية بكفاءة، وتعزيز الأمن المائي، وضمان استدامته. كما تضمنت الزيارة جولات ميدانية إلى عدد من الشركات في تقنيات المياه، حيث تم الاطلاع على أحدث الأبحاث والابتكارات في مجالات معالجة المياه، وتقنيات الرقمنة، وتطوير الحلول المبتكرة لتحسين الكفاءة التشغيلية.</p>
        </br>
        <p>وترأس معالي رئيس الهيئة افتتاح أعمال المؤتمر السعودي السنغافوري للمياه، الذي شهد مشاركة واسعة من الخبراء وصناع القرار ورواد الأعمال، حيث ركز المؤتمر على استعراض الفرص الاستثمارية والحوافز التي تقدمها المملكة للمستثمرين في قطاع المياه، إضافة إلى مناقشة الابتكارات والحلول التي تدعم استدامة القطاع على المدى الطويل. كما شارك معاليه في اجتماع الطاولة المستديرة، الذي جمع المبتكرين ورواد الأعمال والشركات الناشئة.</p>
        </br>
        <p>شهد المؤتمر توقيع أربع مذكرات تفاهم بين الهيئة السعودية للمياه ممثلة في أكاديمية المياه الذراع الأكاديمي للهيئة، ومعهد ابتكار تقنيات المياه والأبحاث المتقدمة الذراع البحثي للهيئة وعدد من الشركات السنغافورية، تهدف هذه الاتفاقيات إلى تعزيز التعاون الاستراتيجي، وتنفيذ برامج تبادل المعرفة وتنمية المهارات الفنية، إضافة إلى إجراء أبحاث مبتكرة لتطوير حلول مستدامة في مجال المياه.</p>
        </br>
        <p>كما شاركت الهيئة السعودية للمياه، وشركة المياه الوطنية، والشركة السعودية لشراكات المياه، إلى جانب وزارة الاستثمار وصندوق الاستثمارات العامة، بعروض تقديمية خلال المؤتمر. ركزت العروض على استعراض فرص الاستثمار في القطاع، والشراكات الاستراتيجية الممكنة، بالإضافة إلى تسليط الضوء على الابتكارات والحلول التقنية التي تسهم في تحسين كفاءة العمليات وتحقيق الأهداف البيئية والتنموية.</p>
        <div class="py-5">
                    <div class="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:grid-rows-2 sm:gap-x-6 lg:gap-6">
                        <div class="group relative overflow-hidden rounded-lg sm:row-span-2 transition-all duration-300 ease-in-out hover:scale-105">
                            <img src="../../assets/images/news/news-54-1.webp" alt="image" class="h-full w-full object-cover object-center" />
                            <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                            <div class="absolute inset-0 flex items-end p-6">
                                <div>
                                    <h3 class="font-semibold text-white">
                                        <a target="_blank" href="../../assets/images/news/news-54-1.webp">
                                            <span class="absolute inset-0"></span>
                                        </a>
                                    </h3>
                                    <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                </div>
                            </div>
                        </div>
                        <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                            <img src="../../assets/images/news/news-54-2.webp" alt="image" class="h-full w-full object-cover object-center" />
                            <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                            <div class="absolute inset-0 flex items-end p-6">
                                <div>
                                    <h3 class="font-semibold text-white">
                                        <a href="../../assets/images/news/news-54-2.webp" target="_blank">
                                            <span class="absolute inset-0"></span>
                                        </a>
                                    </h3>
                                    <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                </div>
                            </div>
                        </div>
                        <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                            <img src="../../assets/images/news/news-54-4.webp" alt="image" class="h-full w-full object-cover object-center" />
                            <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                            <div class="absolute inset-0 flex items-end p-6">
                                <div>
                                    <h3 class="font-semibold text-white">
                                        <a href="../../assets/images/news/news-54-4.webp" target="_blank">
                                            <span class="absolute inset-0"></span>
                                        </a>
                                    </h3>
                                    <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
      `
    },
    {
      id: 55,
      shortTitle: "LG Chem and AlKhorayef Group Announce Launch of RO Membrane Production Facility",
      shortTitleAr: "\"إل جي كيم\" و\"مجموعة الخريّف\" تعلنان البدء في منشأة لإنتاج أغشية التناضح العكسي",
      title: `In Presence of H.E. SWA President .. <br> LG Chem and AlKhorayef Group Announce Launch of RO Membrane Production Facility in Saudi Arabia`,
      titleAr: `بحضور معالي رئيس الهيئة السعودية للمياه .. <br> \"إل جي كيم\" و\"مجموعة الخريّف\" تعلنان البدء في منشأة لإنتاج أغشية التناضح العكسي في المملكة`,
      imageUrl: "../../assets/images/news/news-55.webp",
      contentImageUrl: "../../assets/images/news/news-55.webp",
      location: this.en === 'ar' ? 'الرياض - المملكة العربية السعودية' : 'Riyadh, Saudi Arabia',
      dateEn: "February 4, 2025",
      date: this.en === 'ar' ? '4 فبراير 2025' : 'February 4, 2025',
      readTime: this.en === 'ar' ? '5 دقائق للقراءة' : '5 mins Read Time',
      content: `
      <p>
        His Excellency the President of the Saudi Water Authority (SWA), Eng. Abdullah bin Ibrahim Al-Abdulkarim, witnessed the signing of an agreement to establish a facility that enhances innovation in the production of reverse osmosis (RO) membranes, between LG Chem and AlKhorayef Group. This took place at the headquarters of the Saudi Water Authority in Riyadh, where the partnership was announced and officially launched under the authority's sponsorship. The initiative aims to enhance local content, support sustainability enablers, and localize desalination technologies by providing a regulatory framework and an integrated infrastructure focused on innovation, joint research, and development. It also contributes to the advancement of the vital water treatment sector and supports localization strategies by stimulating investment in local industries and promoting knowledge and technology transfer.
      </p>
      <br/>
      <p>
        The facility is scheduled to commence operations in early 2026 and will leverage the latest technologies and expertise to produce high-efficiency RO membranes, which are essential components in water desalination and treatment plants across the region.
      </p>
      <br/>
      <p>
        Commenting on the project's significance, AlKhorayef Group CEO, Mr. Mohammed AlKhorayef, stated:
      </p>
      <br/>
      <p>
        "This facility represents a major leap in our efforts to deliver high-quality, locally produced water treatment solutions. This initiative will create jobs and provide new opportunities for Saudi nationals within the water sector."
      </p>
      <br/>
      <p>
        Dr. Hoon Hyung, Vice President of LG Chem, emphasized the importance of the partnership, stating: "We appreciate the support of the Saudi Water Authority for this project, which reflects our commitment to providing innovative technologies that contribute to the sustainability of the water industry in the Kingdom. This collaboration strengthens our ability to meet the growing demand for advanced water treatment solutions and aligns with our strategy to enhance localization and technology transfer to Saudi Arabia."
      </p>
      <br/>
      <p>
        Notably, this partnership will also support research, development, and innovation through collaboration with the Water Technologies Innovation and Research Institute (WTIIRA), the research arm of the Saudi Water Authority. This will facilitate the development of new water treatment solutions while providing specialized training programs for university students, aiming to transfer knowledge and prepare national talent to lead the future of water technologies in the Kingdom. The initiative further reinforces water resource sustainability and enhances technological self-sufficiency in this critical sector.
      </p>
    `,
      contentAr: `
    <p>
      شهد معالي رئيس الهيئة السعودية للمياه؛ المهندس عبدالله بن إبراهيم العبدالكريم، توقيع اتفاقية إنشاء منشأة تعزز دور الابتكار لإنتاج أغشية التناضح العكسي (RO) وحلول المياه في مدينة الجبيل، بين شركة "إل جي كيم" و"مجموعة الخريّف"، في مقر الهيئة بمدينة الرياض، حيث تم الإعلان عن هذه الشراكة والبدء في أعمالها برعاية من الهيئة السعودية للمياه، تأكيدًا على تعزيز المحتوى المحلي ودعم لمُمكّنات الاستدامة، وتوطين تقنيات التحلية،  بتوفير بيئة تنظيمية وبنية متكاملة ترتكز على الابتكار ودعم البحث المشترك والتطوير، وتسهم في تطوير القطاع الحيوي لمعالجة المياه، ودعم استراتيجيات التوطين، من خلال تحفيز الاستثمار في الصناعات المحلية، وتعزيز نقل المعرفة والتكنولوجيا.
    </p>
    <br/>
    <p>
      ومن المقرر أن تبدأ عملياتها التشغيلية في أوائل عام 2026، وستعتمد على أحدث التقنيات والخبرات لإنتاج أغشية تناضح عكسي عالية الكفاءة، تشكل عنصرًا أساسيًا في محطات تحلية المياه وحلول المياه على مستوى المنطقة.
    </p>
    <br/>
    <p>
      وفي هذا السياق، عبّر الرئيس التنفيذي لمجموعة الخريّف؛ الأستاذ محمد الخريّف، عن أهمية المشروع قائلاً:
    </p>
    <br/>
    <p>
      "يمثل هذا التعاون خطوة استراتيجية نحو تقديم حلول معالجة مياه متقدمة مصنّعة محليًا، بما يساهم في تعزيز الأمن المائي في المملكة، ودعم الاقتصاد الوطني، كما ستخلق فرص عمل جديدة بما ينسجم مع جهود التوطين".
    </p>
    <br/>
    <p>
      من جانبه، أكد نائب الرئيس في "إل جي كيم"، الدكتور هون هيونغ، على أهمية هذه الشراكة بقوله: "نثمّن رعاية الهيئة السعودية للمياه لهذا المشروع، الذي يعكس التزامنا بتقديم تقنيات مبتكرة، تدعم استدامة صناعة المياه في المملكة، مشيراً إلى أن هذا التعاون يعزز القدرة على تلبية الاحتياجات المتزايدة من حلول معالجة المياه المتطورة، ويعكس استراتيجية تعزيز التوطين ونقل التكنولوجيا إلى المملكة".
    </p>
    <br/>
    <p>
      جدير بالذكر أن هذه الشراكة ستسهم في دعم البحث والابتكار، من خلال التعاون مع معهد ابتكار تقنيات المياه والأبحاث المتقدمة (وتيرا) الذراع البحثي للهيئة السعودية للمياه، مما يعزز تطوير حلول جديدة لتقنيات معالجة المياه، كما ستوفر برامج تدريبية متخصصة لطلاب الجامعات ورواد الأعمال؛ بهدف نقل المعرفة، وإعداد كوادر وطنية قادرة على قيادة مستقبل تقنيات المياه في المملكة، بما يعزز استدامة الموارد المائية، وتحقيق الاكتفاء التقني في هذا المجال الحيوي.
  `
    },
    {
      id: 56,
      shortTitle:
        'SWA Obtains ISO Certification in Innovation Management',
      shortTitleAr:
        'الهيئة السعودية للمياه تحصل على شهادة الآيزو في إدارة الابتكار',
      title:
        'SWA Obtains ISO Certification in Innovation Management',
      titleAr:
        'الهيئة السعودية للمياه تحصل على شهادة الآيزو في إدارة الابتكار',
      imageUrl: '../../assets/images/news/news-56.webp',
      location: this.en === 'ar' ? 'الرياض - المملكة العربية السعودية' : 'Riyadh, Saudi Arabia',
      dateEn: 'February 10, 2025',
      date: this.en == 'ar' ? '10 فبراير, 2025' : 'February 10, 2025',
      readTime: this.en == 'ar' ? '4 دقائق للقراءة' : '4 mins Read Time',
      contentImageUrl: "../../assets/images/news/news-56.webp",
      content: `

      <p>
      The Saudi Water Authority (SWA) has been awarded the ISO 56002 certification for Innovation Management Systems, reaffirming its commitment to implementing the highest global standards in fostering a sustainable innovation ecosystem that enhances operational efficiency and service quality within the water sector.
      </p>
      <br/>
      <p>
      This certification marks a significant milestone in SWA’s strategic efforts to position innovation as a key enabler of water sector sustainability. Over the past years, the authority has successfully developed an innovation portfolio with more than 60 patents, focusing on sustainable water resource management, operational efficiency enhancement, and digital transformation through AI-driven solutions.
      </p>
      <br/>
      <p>
      This certification is a testament to SWA’s commitment to innovation as a strategic pillar for ensuring the sustainability of the water sector. Over the past years, the authority has successfully built an innovation portfolio exceeding 60 patents, spearheading groundbreaking projects that contribute to water resource sustainability, operational efficiency, and national water security strategies, leveraging digital transformation and AI-driven solutions.
      </p>
      <br/>
      <p>
      Among SWA’s key innovations is “ZETA Technology”, developed by the Saudi Water Innovation Center, SWA’s innovation arm. This first-of-its-kind global technology utilizes nanofibers to separate salts from water, marking a significant advancement in desalination. Another breakthrough innovation is an AI-powered vibration analysis system, developed by the Water Technologies Innovation Institue and Research Advancement (WTIIRA), SWA’s research arm. This technology enables predictive maintenance for reverse osmosis (RO) and multi-stage flash (MSF) desalination systems, allowing for faster fault detection, reduced operational risks, and lower maintenance costs, ultimately enhancing the reliability and sustainability of water systems.
      </p>
      <br/>
      <p>
      SWA continues to advance innovation enablers by supporting research and development, leveraging big data analytics and AI, and enhancing technical infrastructure readiness to keep pace with rapid developments in water resource management. Additionally, the authority is committed to empowering national talent and driving digital transformation to optimize sector performance and operational efficiency.
      </p>
      <br/>
      <p>
      The ISO certification underscores SWA’s institutional reliability and global leadership in pioneering advanced water solutions, reinforcing its commitment to ensuring the long-term sustainability of the water sector through cutting-edge technologies and adherence to the highest international standards.
      </p>
      <br/>

      `,
      contentAr: `

      <p>
      حصلت الهيئة السعودية للمياه على شهادة الآيزو في نظام إدارة الابتكار (ISO 56002)، تأكيدًا على التزامها بتطبيق أعلى المعايير العالمية في تطوير بيئة ابتكارية مستدامة، تعزز كفاءة العمليات وترتقي بجودة الخدمات في قطاع المياه.
      </p>
      <br/>
      <p>
      يأتي هذا الاعتماد تتويجًا لمساعي الهيئة في تعزيز الابتكار كتوجه استراتيجي ترتكز عليه لاستدامة قطاع المياه، حيث نجحت خلال السنوات الماضية في بناء رصيد ابتكاري تجاوز 60 براءة اختراع، عبر مشاريع نوعية تُسهم في استدامة الموارد المائية، وترفع كفاءة التشغيل، وتدعم استراتيجيات الأمن المائي وتوظف حلول الرقمنة والذكاء الاصطناعي،
      منها تطوير مشروع ابتكاري نوعي يتمثل في تقنية طورها مركز الابتكار السعودي لتقنيات المياه ) الذراع الابتكاري للهيئة ) مشروع تقنية "زيتا ZETA" التي تُعد الأولى من نوعها عالميًا، والتي تعمل على فصل الأملاح عن المياه باستخدام ألياف النانو، وكذلك مشروع ابتكاري نوعي يتمثل في تقنية طورها معهد ابتكار تقنيات المياه والأبحاث المتقدمة (الذراع البحثي للهيئة) لتحليل الاهتزازات باستخدام تقنيات الذكاء الاصطناعي للتنبؤ بالأعطال في أنظمة التناضح العكسي (RO) والفلاش متعدد المراحل (MSF) وتقنيات حلول المياه، تسهم في تسريع اكتشاف الأعطال، والحد من المخاطر التشغيلية، وتقليل التكاليف، لتعزيز موثوقية واستدامة أنظمة المياه.
      </p>
      <br/>
      <p>
      وتركز الهيئة على تطوير ممكنات الابتكار من خلال دعم البحث والتطوير، وتوظيف التقنيات الحديثة مثل الذكاء الاصطناعي وتحليل البيانات الضخمة، لتحسين أداء القطاع ورفع كفاءة الأنظمة التشغيلية. كما تعمل على تمكين الكفاءات الوطنية، وتعزيز جاهزية البنية التحتية التقنية لمواكبة التطورات المتسارعة في إدارة الموارد المائية.
      </p>
      <br/>
      <p>
      ويأتي حصول الهيئة على شهادة الأيزو ليعكس ترسيخ موثوقيتها المؤسسية، ويعزز دورها في تقديم حلول ابتكارية تسهم في ضمان استدامة قطاع المياه، وترسّخ مكانتها كجهة رائدة في تبني التقنيات الحديثة وفق أعلى المعايير العالمية.
      </p>
      <br/>
      `,
    }

    , {
      id: 57,
      shortTitle: 'SWA President Extends Congratulations to Leadership and People of Saudi Arabia on Advent of Ramadan',
      shortTitleAr: 'رئيس الهيئة السعودية للمياه يهنئ القيادة والشعب السعودي بحلول شهر رمضان المبارك',
      title: 'SWA President Extends Congratulations to Leadership and People of Saudi Arabia on Advent of Ramadan',
      titleAr: 'رئيس الهيئة السعودية للمياه يهنئ القيادة والشعب السعودي بحلول شهر رمضان المبارك',
      imageUrl: '../../assets/images/news/news-57.webp',
      location: this.en === 'ar' ? 'الرياض - المملكة العربية السعودية' : 'Riyadh, Saudi Arabia',
      dateEn: 'February 28, 2025',
      date: this.en == 'ar' ? '28 فبراير, 2025' : 'February 28, 2025',
      readTime: this.en == 'ar' ? '2 دقائق للقراءة' : '2 mins Read Time',
      contentImageUrl: "../../assets/images/news/news-57.webp",
      content: `

  <p>
  His Excellency the President of the Saudi Water Authority (SWA), Eng. Abdullah bin Ibrahim Al-Abdulkarim, extended his heartfelt congratulations to the Custodian of the Two Holy Mosques, King Salman bin Abdulaziz Al Saud, and His Royal Highness Crown Prince and Prime Minister, Prince Mohammed bin Salman bin Abdulaziz Al Saud, on the occasion of the blessed month of Ramadan. H.E. prayed to Allah the Almighty to bless the leadership with good health and well-being and to grant the Kingdom continued progress and prosperity.
  </p>
  <br/>
  <p>
  H.E. also extended his Ramadan greetings to the Saudi people, as well as to the Arab and Islamic nations, wishing that this blessed month brings goodness, mercy, security, and peace to all. He prayed that Allah accepts the fasting, prayers, and good deeds of all, and continues to bestow security and stability upon the Kingdom under its leadership.
  </p>
  <br/>

  `,
      contentAr: `

  <p>
  رفع معالي رئيس الهيئة السعودية للمياه؛ المهندس عبدالله بن إبراهيم العبدالكريم، أسمى آيات التهاني والتبريكات إلى مقام خادم الحرمين الشريفين الملك سلمان بن عبدالعزيز آل سعود، وسمو ولي العهد رئيس مجلس الوزراء صاحب السمو الملكي الأمير محمد بن سلمان بن عبدالعزيز آل سعود –حفظهما الله–؛ بمناسبة حلول شهر رمضان المبارك، سائلاً الله العلي القدير أن يعيد هذا الشهر الفضيل على قيادتنا الرشيدة بموفور الصحة والعافية، وعلى وطننا الغالي بالمزيد من التقدم والازدهار.
  </p>
  <br/>
  <p>
  كما هنأ معاليه الشعب السعودي الكريم، والأمتين العربية والإسلامية، بحلول شهر رمضان المبارك، داعياً الله -عز وجل- أن يجعله شهر خير ورحمة وأمن وأمان، وأن يتقبل من الجميع صيامهم وقيامهم وصالح أعمالهم، وأن يديم على بلادنا نعمة الأمن والاستقرار تحت ظل قيادتنا الحكيمة.
  </p>
  <br/>

  `,
    }


    ,
    {
      id: 58,
      shortTitle: 'SWA, NWC Sign Agreement to Establish and Operate 16 Water Treatment Plants',
      shortTitleAr: 'الهيئة السعودية للمياه و"المياه الوطنية" توقّعان اتفاقية لإنشاء وتشغيل 16 محطة تنقية',
      title: 'SWA, NWC Sign Agreement to Establish and Operate 16 Water Treatment Plants to Strengthen Water Resources in the Central Sector',
      titleAr: 'الهيئة السعودية للمياه و"المياه الوطنية" توقّعان اتفاقية لإنشاء وتشغيل 16 محطة تنقية لتعزيز الموارد المائية في القطاع الأوسط',
      imageUrl: '../../assets/images/news/news-58.webp',
      location: this.en === 'ar' ? 'الرياض - المملكة العربية السعودية' : 'Riyadh, Saudi Arabia',
      dateEn: 'March 17, 2025',
      date: this.en == 'ar' ? '17 مارس, 2025' : 'March 17, 2025',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: "../../assets/images/news/news-58.webp",
      content: `

      <p>
      The Saudi Water Authority (SWA) and the National Water Company (NWC) signed an agreement today (Monday) for the design, construction, operation, and maintenance of 16 water treatment plants to purify groundwater extracted from wells in several governorates, villages, and remote areas within the central sector.
      </p>
      <br/>
      <p>
      The agreement was signed in the presence of His Excellency Eng. Abdullah bin Ibrahim Al-Abdulkarim, President of the Saudi Water Authority, and His Excellency Dr. Fouad bin Ahmed Al Sheikh Mubarak, CEO of the National Water Company. Representing SWA, Eng. Tariq bin Ghassan Al-Ghafari, Vice President for Emerging Water Research and Technologies, signed the agreement, while NWC was represented by Eng. Mansour bin Mohammed Abu Thnin, Executive Vice President of Projects.
      </p>
      <br/>
      <p>
      The agreement aims to enhance water security, provide new drinking water sources, and develop environmentally friendly groundwater desalination technologies with high efficiency. It also seeks to meet the growing water demand in the central sector by delivering decentralized production capacities exceeding 18,000 cubic meters per day. Additionally, it will leverage the engineering and technical expertise of SWA's teams and integrate cutting-edge technologies and innovations in collaboration with global equipment manufacturers to ensure optimal operational efficiency and sustainability.
      </p>
      <br/>
      <p>
      This agreement builds on SWA's extensive expertise in designing and constructing water treatment plants and is part of its efforts to develop sustainable water resource management solutions. The newly designed plants will have varying production capacities, providing high-quality drinking water to over 80,000 beneficiaries in the region.
      </p>
      <br/>
      <p>
      The project also includes the establishment of integrated water treatment and distribution facilities to ensure the highest levels of efficiency and quality. This initiative represents a significant step toward improving the reliability of water supply in regions facing resource challenges, enhancing essential services, and supporting the broader water sector's efforts to develop and sustain critical water infrastructure.
      </p>
      <br/>
      <p>
      SWA reaffirms its commitment to providing innovative solutions that address water challenges while adhering to global best practices. The project aligns with SWA's strategic objectives of achieving integrated water resource management, ensuring the long-term sustainability of the sector, and enhancing the efficiency of Saudi Arabia's water infrastructure.
      </p>
      <br/>

      `,
      contentAr: `

      <p>
      وقّعت الهيئة السعودية للمياه وشركة المياه الوطنية اليوم (الاثنين) اتفاقية لتصميم وإنشاء وتشغيل وصيانة 16 محطة لتنقية المياه المستخرجة من الآبار في عدد من المحافظات والقرى والهجر بالقطاع الأوسط، بحضور معالي رئيس الهيئة السعودية للمياه المهندس عبد الله بن إبراهيم العبد الكريم، وسعادة الرئيس التنفيذي لشركة المياه الوطنية الدكتور فؤاد بن أحمد آل الشيخ مبارك، حيث تستهدف الاتفاقية التي  وقعها عن الهيئة وكيل الرئيس لإدارة الأبحاث والتقنيات الواعدة للمياه المهندس طارق بن غسان الغفاري، ومثّل خلالها شركة المياه الوطنية النائب التنفيذي للمشاريع المهندس منصور بن محمد أبوثنين. تعزيز الأمن المائي وتوفير مصادر جديدة لمياه الشرب، وتطوير تقنيات تحلية المياه الجوفية الصديقة للبيئة بمعدلات كفاءة عالية، ومقابلة معدلات النمو المتزايد في الطلب بمحافظات القطاع الأوسط، بتوفير قدرات إنتاجية لا مركزية بكميات تتجاوز 18 ألف متر مكعب يوميًا، كما تهدف إلى تعظيم الاستفادة من الخبرات والقدرات الهندسية والفنية لكوادر الهيئة، وتطبيق أحدث التقنيات والابتكارات بالتعاون مع مصنّعي المعدات العالميين لضمان تحقيق أعلى مستويات الكفاءة التشغيلية والاستدامة.
      </p>
      <br/>
      <p>
      وتأتي الاتفاقية انطلاقًا من خبرات الهيئة في تصميم وإنشاء المحطات، وضمن جهودها في تطوير الحلول المستدامة لإدارة الموارد المائية. حيث صممت المحطات الجديدة بسعات إنتاجية متفاوتة، ما يسهم في توفير مياه شرب عالية الجودة لأكثر من 80,000 مستفيد في المنطقة.
      </p>
      <br/>
      <p>
      كما يشمل المشروع إنشاء مرافق متكاملة لمعالجة وتوزيع المياه، لضمان تحقيق أعلى مستويات الكفاءة والجودة. في خطوة مهمة نحو تحسين موثوقية الإمدادات المائية في المناطق التي تواجه تحديات في الموارد، وتعزيز مستوى الخدمات الأساسية، إضافةً إلى دعم جهود منظومة المياه في تطوير البنية التحتية المائية وضمان استدامتها.
      </p>
      <br/>
      <p>
      والتزام الهيئة بتوفير حلول مبتكرة تواكب التحديات المائية، وفق أفضل المعايير العالمية، بالاستفادة من قدراتها الهندسية والفنية، وضمن مستهدفاتها الاستراتيجية بتحقيق الإدارة المتكاملة للموارد المائية، وتعزيز استدامة القطاع في المملكة، ورفع كفاءة بنيته التحتية.
      </p>
      <br/>

      `,
    }






    // Add other news items as needed
  ];
  // http = inject(HttpClient);
  constructor(private sanitizer: DomSanitizer, private http: HttpClient) { }


  sanitizeUrl(url: string): SafeUrl {
    return this.sanitizer.bypassSecurityTrustUrl(url);
  }

  getNewsById2(id: number): NewsItem | undefined {
    const newsItem = this.newsItems.find((item) => item.id === id);
    return newsItem;
  }
  gitNewsBySlugFromApi(slug: string) {
    console.log(this.apiUrl)
    const a = this.http.get<any>(`${this.apiUrl}/slug/${slug}`);
    console.log(a);
    return a;

  }
  getAllNewsFromApi(pageNumber: number = 1, pageSize: number = 20) {
    return this.http.get<any>(`${this.apiUrl}/paged`, {
      params: {
        pageNumber: pageNumber.toString(),
        pageSize: pageSize.toString()
      }
    });
  }

  getNewsById(id: number): Observable<NewsItem | undefined> {
    const newsItem = this.newsItems.find((item) => item.id === id);
    return of(newsItem);
  }

  getAllNewsForSEO() {
    return this.http.get<any>(`${this.apiUrl}/news-for-nahla`);
  }

  // getLatestNews(count: number): Observable<NewsItem[]> {
  //     // Create a copy of the newsItems array, reverse it, and return the last 'count' items
  //     return of([...this.newsItems].slice(-count).reverse());
  // }

  // getAllNews(): Observable<NewsItem[]> {
  //     // Create a copy of the newsItems array and reverse it
  //     return of([...this.newsItems].reverse());
  // }

  //Helper function to parse the date string and compare dates
  private compareDates(a: NewsItem, b: NewsItem): number {
    const dateA = new Date(a.dateEn).getTime();
    const dateB = new Date(b.dateEn).getTime();
    return dateB - dateA; // For descending order (latest first)
  }

  getLatestNews(count: number): Observable<NewsItem[]> {
    // Create a copy of the newsItems array, sort by date, and return the first 'count' items
    const sortedNews = [...this.newsItems].sort(this.compareDates);
    return of(sortedNews.slice(0, count));
  }

  getAllNews(): Observable<NewsItem[]> {
    // Create a copy of the newsItems array, sort by date
    const sortedNews = [...this.newsItems].sort(this.compareDates);
    return of(sortedNews);
  }

  getAllNewsData(): NewsItem[] {
    return this.newsItems;
  }
}
