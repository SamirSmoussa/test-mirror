import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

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

  private newsItems: NewsItem[] = [
    {
      id: 3,
      shortTitle: 'H.E. Governor of SWA',
      shortTitleAr: 'معالي رئيس الهيئة',
      title:
        'H.E. President of SWA, Appreciates the Kingdom’s Leadership, Emphasizes a Remarkable Leap for the Future of the Water Sector',
      titleAr:
        'معالي العبدالكريم يشكر القيادة على تحويل "التحلية" الى الهيئة السعودية للمياه',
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
      imageUrl: '../../assets/images/news/minister-news-5.png',
      location:
        this.en == 'ar'
          ? 'الرياض - المملكة العربية السعودية'
          : 'Riyadh - Saudi Arabia',
      dateEn: 'May 7, 2024',
      date: this.en == 'ar' ? 'مايو 7, 2024' : 'May 7, 2024',
      readTime: this.en == 'ar' ? 'دقيقتان للقراءة' : '2 mins Read Time',
      // contentImageUrl: '../../assets/images/news/minister-large.webp',
      contentImageUrl: '../../assets/images/news/minister-news-large-4.png',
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
      imageUrl: '../../assets/images/news/king-news-4.png',
      location:
        this.en == 'ar'
          ? 'الرياض - المملكة العربية السعودية'
          : 'Riyadh - Saudi Arabia',
      dateEn: 'May 7, 2024',
      date: this.en == 'ar' ? 'مايو 7, 2024' : 'May 7, 2024',
      readTime: this.en == 'ar' ? '4 دقائق للقراءة' : '4 mins Read Time',
      // contentImageUrl: '../../assets/images/news/king-large.webp',
      contentImageUrl: '../../assets/images/news/king-news-large-4.png',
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
                    <a routerLink="['#']">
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
                    <a routerLink="['#']">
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
                        <a routerLink="['#']">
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
                        <a routerLink="['#']">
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
      imageUrl: '../../assets/images/news/news5-1.jpeg',
      location:
        this.en == 'ar'
          ? 'الرياض - المملكة العربية السعودية'
          : 'Riyadh - Saudi Arabia',
      dateEn: 'May 30, 2024',
      date: this.en == 'ar' ? 'مايو 30, 2024' : 'May 30, 2024',
      readTime: this.en == 'ar' ? 'دقيقتان للقراءة' : '2 mins Read Time',
      contentImageUrl: '../../assets/images/news/news5-1.jpeg',
      content: `
                <p>The Saudi Water Authority organized the "Mubtakeron" Hackathon from May 27 to 29, with 293 competitors representing 65 teams competing over three days in 5 different tracks to find creative solutions for developing the water sector in the Kingdom, enhancing its leadership and capabilities in facing global challenges.</p>
                </br>
                <p>The hackathon, which was launched under the title "SWA thon" in Riyadh, concluded after intense competition among innovators who presented approximately 5,500 creative ideas and 65 innovations within five practical tracks. These tracks included harnessing the Fourth Industrial Revolution and utilizing advanced technologies such as artificial intelligence and the Internet of Things, enhancing the experience of the beneficiaries of the Authority's services, operational excellence which includes achieving and maintaining operational excellence by improving the quality of the Authority's products and processes and simplifying work procedures, enhancing environmental solutions and sustainability by focusing on developing possible ideas and solutions to create an integrated and sustainable work environment in the Authority, in addition to the track of creating an innovation culture which focuses on building and developing creative initiatives and practices in the Authority.</p>
                </br>
                <p>The hackathon supports the Authority's goals in adopting creative talents, driving them towards innovation and entrepreneurship, creating a motivating success environment that encourages creativity in innovating pioneering technical projects, achieving a high level of professional performance, and raising performance efficiency, in line with the Authority's strategic role in organizing and developing the water sector and enhancing the Kingdom's global leadership.</p>
                <div class="py-5">
                    <div class="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:grid-rows-2 sm:gap-x-6 lg:gap-6">
                        <div class="group relative overflow-hidden rounded-lg sm:row-span-2 transition-all duration-300 ease-in-out hover:scale-105">
                            <img src="../../assets/images/news/news5-2.jpeg" alt="image" class="h-full w-full object-cover object-center" />
                            <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                            <div class="absolute inset-0 flex items-end p-6">
                                <div>
                                    <h3 class="font-semibold text-white">
                                        <a target="_blank" href="../../assets/images/news/news5-2.jpeg">
                                            <span class="absolute inset-0"></span>
                                        </a>
                                    </h3>
                                    <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                </div>
                            </div>
                        </div>
                        <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                            <img src="../../assets/images/news/news5-3.jpeg" alt="image" class="h-full w-full object-cover object-center" />
                            <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                            <div class="absolute inset-0 flex items-end p-6">
                                <div>
                                    <h3 class="font-semibold text-white">
                                        <a routerLink="['#']">
                                            <span class="absolute inset-0"></span>
                                        </a>
                                    </h3>
                                    <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                </div>
                            </div>
                        </div>
                        <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                            <img src="../../assets/images/news/news5-4.jpeg" alt="image" class="h-full w-full object-cover object-center" />
                            <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                            <div class="absolute inset-0 flex items-end p-6">
                                <div>
                                    <h3 class="font-semibold text-white">
                                        <a routerLink="['#']">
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
                        <img src="../../assets/images/news/news5-2.jpeg" alt="image" class="h-full w-full object-cover object-center" />
                        <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                        <div class="absolute inset-0 flex items-end p-6">
                            <div>
                                <h3 class="font-semibold text-white">
                                    <a target="_blank" href="../../assets/images/news/news5-2.jpeg">
                                        <span class="absolute inset-0"></span>
                                    </a>
                                </h3>
                                <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                            </div>
                        </div>
                    </div>
                    <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                        <img src="../../assets/images/news/news5-3.jpeg" alt="image" class="h-full w-full object-cover object-center" />
                        <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                        <div class="absolute inset-0 flex items-end p-6">
                            <div>
                                <h3 class="font-semibold text-white">
                                    <a routerLink="['#']">
                                        <span class="absolute inset-0"></span>
                                    </a>
                                </h3>
                                <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                            </div>
                        </div>
                    </div>
                    <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                        <img src="../../assets/images/news/news5-4.jpeg" alt="image" class="h-full w-full object-cover object-center" />
                        <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                        <div class="absolute inset-0 flex items-end p-6">
                            <div>
                                <h3 class="font-semibold text-white">
                                    <a routerLink="['#']">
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
      imageUrl: '../../assets/images/news/news-6-small.jpg',
      location:
        this.en == 'ar'
          ? 'مكة المكرمة - المملكة العربية السعودية'
          : 'Makkah - Saudi Arabia',
      dateEn: 'June 5, 2024',
      date: this.en == 'ar' ? 'يونيو 5, 2024' : 'June 5, 2024',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-6-2.jpg',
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
      shortTitle: 'First Water Pump Launched',
      shortTitleAr: 'تشغيل المضخة الأولى',
      title:
        'First Water Pump For Mecca Region Launched To Support Supply During Hajj Season',
      titleAr: 'تشغيل المضخة الأولى لمحافظات منطقة مكة مع بدء موسم حج 1445هـ',
      imageUrl: '../../assets/images/news/news-7.jpg',
      location:
        this.en == 'ar'
          ? 'الرياض - المملكة العربية السعودية'
          : 'Riyadh - Saudi Arabia',
      dateEn: 'June 8, 2024',
      date: this.en == 'ar' ? 'يونيو 8, 2024' : 'June 8, 2024',
      readTime: this.en == 'ar' ? '2 دقائق للقراءة' : '2 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-7.jpg',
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
      imageUrl: '../../assets/images/news/news-8-1.jpeg',
      location:
        this.en == 'ar'
          ? 'الرياض - المملكة العربية السعودية'
          : 'Riyadh - Saudi Arabia',
      dateEn: 'June 9, 2024',
      date: this.en == 'ar' ? 'يونيو 9, 2024' : 'June 9, 2024',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-8-2.jpeg',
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
                            <img src="../../assets/images/news/news-8-2.jpeg" alt="image" class="h-full w-full object-cover object-center" />
                            <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                            <div class="absolute inset-0 flex items-end p-6">
                                <div>
                                    <h3 class="font-semibold text-white">
                                        <a target="_blank" href="../../assets/images/news/news-8-2.jpeg">
                                            <span class="absolute inset-0"></span>
                                        </a>
                                    </h3>
                                    <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                </div>
                            </div>
                        </div>
                        <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                            <img src="../../assets/images/news/news-8-3.jpeg" alt="image" class="h-full w-full object-cover object-center" />
                            <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                            <div class="absolute inset-0 flex items-end p-6">
                                <div>
                                    <h3 class="font-semibold text-white">
                                       <a routerLink="['#']">
                                            <span class="absolute inset-0"></span>
                                        </a>
                                    </h3>
                                    <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                </div>
                            </div>
                        </div>
                        <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                            <img src="../../assets/images/news/news-8-4.jpeg" alt="image" class="h-full w-full object-cover object-center" />
                            <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                            <div class="absolute inset-0 flex items-end p-6">
                                <div>
                                    <h3 class="font-semibold text-white">
                                        <a routerLink="['#']">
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
                            <img src="../../assets/images/news/news-8-2.jpeg" alt="image" class="h-full w-full object-cover object-center" />
                            <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                            <div class="absolute inset-0 flex items-end p-6">
                                <div>
                                    <h3 class="font-semibold text-white">
                                        <a target="_blank" href="../../assets/images/news/news-8-2.jpeg">
                                            <span class="absolute inset-0"></span>
                                        </a>
                                    </h3>
                                    <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                </div>
                            </div>
                        </div>
                        <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                            <img src="../../assets/images/news/news-8-3.jpeg" alt="image" class="h-full w-full object-cover object-center" />
                            <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                            <div class="absolute inset-0 flex items-end p-6">
                                <div>
                                    <h3 class="font-semibold text-white">
                                        <a href="../../assets/images/news/news-8-3.jpeg">
                                            <span class="absolute inset-0"></span>
                                        </a>
                                    </h3>
                                    <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                </div>
                            </div>
                        </div>
                        <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                            <img src="../../assets/images/news/news-8-4.jpeg" alt="image" class="h-full w-full object-cover object-center" />
                            <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                            <div class="absolute inset-0 flex items-end p-6">
                                <div>
                                    <h3 class="font-semibold text-white">
                                        <a href="../../assets/images/news/news-8-4.jpeg">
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
          ? '../../assets/images/news/news-9 1.jpg'
          : '../../assets/images/news/news-9 1en.jpg',
      location:
        this.en == 'ar'
          ? 'مكة المكرمة - المملكة العربية السعودية'
          : 'Mecca - Saudi Arabia',
      dateEn: 'June 15, 2024',
      date: this.en == 'ar' ? 'يونيو 15, 2024' : 'June 15, 2024',
      readTime: this.en == 'ar' ? '2 دقائق للقراءة' : '2 mins Read Time',
      contentImageUrl:
        this.en == 'ar'
          ? '../../assets/images/news/news-9 2.jpg'
          : '../../assets/images/news/news-9 2en.jpg',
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
      imageUrl: '../../assets/images/news/news-10.jpeg',
      location:
        this.en == 'ar'
          ? 'مكة المكرمة - المملكة العربية السعودية'
          : 'Mecca - Saudi Arabia',
      dateEn: 'June 16, 2024',
      date: this.en == 'ar' ? 'يونيو 16, 2024' : 'June 16, 2024',
      readTime: this.en == 'ar' ? '4 دقائق للقراءة' : '4 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-10.jpeg',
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
      imageUrl: '../../assets/images/news/news-11.jpeg',
      location:
        this.en == 'ar'
          ? 'مكة المكرمة - المملكة العربية السعودية'
          : 'Mecca - Saudi Arabia',
      dateEn: 'June 11, 2024',
      date: this.en == 'ar' ? 'يونيو 11, 2024' : 'June 11, 2024',
      readTime: this.en == 'ar' ? '2 دقائق للقراءة' : '2 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-11.jpeg',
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
      imageUrl: '../../assets/images/news/news-12.jpeg',
      location:
        this.en == 'ar'
          ? 'مكة المكرمة - المملكة العربية السعودية'
          : 'Mecca - Saudi Arabia',
      dateEn: 'June 8, 2024',
      date: this.en == 'ar' ? 'يونيو 8, 2024' : 'June 8, 2024',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-12.jpeg',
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
      imageUrl: '../../assets/images/news/news-13.jpeg',
      location:
        this.en == 'ar'
          ? 'مكة المكرمة - المملكة العربية السعودية'
          : 'Mecca - Saudi Arabia',
      dateEn: 'June 15, 2024',
      date: this.en == 'ar' ? 'يونيو 15, 2024' : 'June 15, 2024',
      readTime: this.en == 'ar' ? '4 دقائق للقراءة' : '4 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-13.jpeg',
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
      imageUrl: '../../assets/images/news/news-14.jpeg',
      location:
        this.en == 'ar'
          ? 'مكة المكرمة - المملكة العربية السعودية'
          : 'Mecca - Saudi Arabia',
      dateEn: 'June 18, 2024',
      date: this.en == 'ar' ? 'يونيو 18, 2024' : 'June 18, 2024',
      readTime: this.en == 'ar' ? '4 دقائق للقراءة' : '4 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-14.jpeg',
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
      imageUrl: '../../assets/images/news/news-15-1.jpeg',
      location:
        this.en == 'ar'
          ? 'مكة المكرمة - المملكة العربية السعودية'
          : 'Mecca - Saudi Arabia',
      dateEn: 'June 19, 2024',
      date: this.en == 'ar' ? 'يونيو 19, 2024' : 'June 19, 2024',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-15-1.jpeg',
      content: `
                <p>The Saudi Water Authority (SWA) announced that it has pumped over 3 billion liters of fresh water into Mecca and the sacred sites during the days of Tarwiyah, Arafah, and the first day of Eid al-Adha. This significant effort is part of its operational plan aimed at ensuring a sustainable supply through production, transmission, storage, and distribution systems to accommodate the pilgrims and all beneficiaries during this year's Hajj season, 1445 AH.</p>
                </br>
                <p>The components of the water system successfully reached this significant milestone through coordinated efforts and prepared plans. Water Desalination, the interim desalination arm of SWA, along with the production systems of the Saudi Water Partnerships Company and its partners in the private sector, managed to increase the production capacity to record levels. Simultaneously, the Water Transmission and Technologies Co. delivered the produced water to the National Water Company, which concluded the integrated efforts by distributing and pumping the required quantities of water to Mecca and the Holy Sites.</p>
                </br>
                <p>The water system continued to harness its collective capabilities and efforts to serve the pilgrims and personnel, in line with the wise leadership's directives to devote all efforts to serve the pilgrims of the Holy Mosque and achieve the objectives of the Saudi Vision 2030 to ensure ease and tranquility for the pilgrims as they perform their rituals.</p>
                <div class="py-5">
                    <div class="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-1 sm:grid-rows-2 sm:gap-x-6 lg:gap-6">
                        <div class="group relative overflow-hidden rounded-lg sm:row-span-2 transition-all duration-300 ease-in-out hover:scale-105">
                            <img src="../../assets/images/news/news-15.jpeg" alt="image" class="h-full w-full object-cover object-center" />
                            <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                            <div class="absolute inset-0 flex items-end p-6">
                                <div>
                                    <h3 class="font-semibold text-white">
                                        <a target="_blank" href="../../assets/images/news/news-15.jpeg">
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
                            <img src="../../assets/images/news/news-15.jpeg" alt="image" class="h-full w-full object-cover object-center" />
                            <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                            <div class="absolute inset-0 flex items-end p-6">
                                <div>
                                    <h3 class="font-semibold text-white">
                                        <a target="_blank" href="../../assets/images/news/news-15.jpeg">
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
      imageUrl: '../../assets/images/news/news-16-1.jpeg', // Assume the image URL
      location:
        this.en == 'ar'
          ? 'مكة المكرمة - المملكة العربية السعودية'
          : 'Mecca - Saudi Arabia',
      dateEn: 'June 12, 2024',
      date: this.en == 'ar' ? 'يونيو 12, 2024' : 'June 12, 2024',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-16-2.jpeg', // Assume the content image URL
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
      imageUrl: '../../assets/images/news/news-17.jpeg', // Assume the image URL
      location:
        this.en == 'ar'
          ? 'الرياض - المملكة العربية السعودية'
          : 'Riyadh - Saudi Arabia',
      dateEn: 'July 4, 2024',
      date: this.en == 'ar' ? 'يوليو 4, 2024' : 'July 4, 2024',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-17.jpeg', // Assume the content image URL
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
      imageUrl: '../../assets/images/news/news-18-1.jpeg', // Assume the image URL
      location:
        this.en == 'ar'
          ? 'الرياض - المملكة العربية السعودية'
          : 'Riyadh - Saudi Arabia',
      dateEn: 'July 2, 2024',
      date: this.en == 'ar' ? 'يوليو 2, 2024' : 'July 2, 2024',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-18-2.jpeg', // Assume the content image URL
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
      imageUrl: '../../assets/images/news/news-19-1.jpg', // Assume the image URL
      location:
        this.en == 'ar'
          ? 'الرياض - المملكة العربية السعودية'
          : 'Riyadh - Saudi Arabia',
      dateEn: 'July 10, 2024',
      date: this.en == 'ar' ? 'يوليو 10, 2024' : 'July 10, 2024',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-19-1.jpg', // Assume the content image URL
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
      imageUrl: '../../assets/images/news/news-20.png',
      location: 'Riyadh - Saudi Arabia',
      dateEn: 'August 5, 2024',
      date: 'August 5, 2024',
      readTime: '4 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-20.png',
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
      imageUrl: '../../assets/images/news/news-21.png',
      location: 'Riyadh - Saudi Arabia',
      dateEn: 'August 4, 2024',
      date: 'August 4, 2024',
      readTime: '3 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-21.png',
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
      imageUrl: '../../assets/images/news/news-22-1.jpg',
      location:
        this.en == 'ar'
          ? 'الرياض - المملكة العربية السعودية'
          : 'Riyadh - Saudi Arabia',
      dateEn: 'August 21, 2024',
      date: this.en == 'ar' ? 'أغسطس 21, 2024' : 'August 21, 2024',
      readTime: this.en == 'ar' ? '3 دقائق للقراءة' : '3 mins Read Time',
      contentImageUrl: '../../assets/images/news/news-22-1.jpg',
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
                                <img src="../../assets/images/news/news-22-3.jpg" alt="image" class="h-full w-full object-cover object-center" />
                                <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                                <div class="absolute inset-0 flex items-end p-6">
                                    <div>
                                        <h3 class="font-semibold text-white">
                                            <a target="_blank" href="../../assets/images/news/news-22-3.jpg">
                                                <span class="absolute inset-0"></span>
                                            </a>
                                        </h3>
                                        <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                    </div>
                                </div>
                            </div>
                            <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                                <img  src="../../assets/images/news/news-22-2.jpg" alt="image" class="h-full w-full object-cover object-center" />
                                <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                                <div class="absolute inset-0 flex items-end p-6">
                                    <div>
                                        <h3 class="font-semibold text-white">
                                            <a target="_blank" href="../../assets/images/news/news-22-2.jpg">
                                                <span class="absolute inset-0"></span>
                                            </a>
                                        </h3>
                                        <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                    </div>
                                </div>
                            </div>
                            <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                                <img  src="../../assets/images/news/news-22-4.jpg" alt="image" class="h-full w-full object-cover object-center" />
                                <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                                <div class="absolute inset-0 flex items-end p-6">
                                    <div>
                                        <h3 class="font-semibold text-white">
                                            <a target="_blank" href="../../assets/images/news/news-22-4.jpg">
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
                                <img src="../../assets/images/news/news-22-3.jpg" alt="image" class="h-full w-full object-cover object-center" />
                                <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                                <div class="absolute inset-0 flex items-end p-6">
                                    <div>
                                        <h3 class="font-semibold text-white">
                                            <a target="_blank" href="../../assets/images/news/news-22-3.jpg">
                                                <span class="absolute inset-0"></span>
                                            </a>
                                        </h3>
                                        <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                    </div>
                                </div>
                            </div>
                            <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                                <img src="../../assets/images/news/news-22-2.jpg" alt="image" class="h-full w-full object-cover object-center" />
                                <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                                <div class="absolute inset-0 flex items-end p-6">
                                    <div>
                                        <h3 class="font-semibold text-white">
                                            <a target="_blank" href="../../assets/images/news/news-22-2.jpg">
                                                <span class="absolute inset-0"></span>
                                            </a>
                                        </h3>
                                        <p aria-hidden="true" class="mt-1 text-sm text-white"></p>
                                    </div>
                                </div>
                            </div>
                            <div class="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-105">
                                <img src="../../assets/images/news/news-22-4.jpg" alt="image" class="h-full w-full object-cover object-center" />
                                <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                                <div class="absolute inset-0 flex items-end p-6">
                                    <div>
                                        <h3 class="font-semibold text-white">
                                            <a target="_blank" href="../../assets/images/news/news-22-4.jpg">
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

    // Add other news items as needed
  ];

  getNewsById2(id: number): NewsItem | undefined {
    const newsItem = this.newsItems.find((item) => item.id === id);
    return newsItem;
  }

  getNewsById(id: number): Observable<NewsItem | undefined> {
    const newsItem = this.newsItems.find((item) => item.id === id);
    return of(newsItem);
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
}
