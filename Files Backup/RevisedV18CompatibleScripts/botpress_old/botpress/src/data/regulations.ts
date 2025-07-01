export interface RegulationsItem {
  id: number;
  'Title English': string;
  'Title Arabic': string;
  'Category English': string;
  'Category Arabic': string;
}

export class RegulationsData {
  private allRegulations!: any[];

  constructor() {
    this.allRegulations = [
      {
        id: '1',
        TitleAr:
          'قرار مجلس الوزراء رقم (918) وتاريخ 28/10/1445هـ والترتيبات التنظيمية للهيئة السعودية للمياه',
        TitleEn:
          'Council of Ministers Resolution No. (918), dated 28/10/1445H (The Regulatory Arrangements of Saudi Water Authority)',
        categoryAr: 'القرارات',
        categoryEn: 'Decisions',
      },
      {
        id: '2',
        TitleAr: 'نظام المياه لعام 1441هـ',
        TitleEn: 'Water Law 1441H',
        categoryAr: 'الأنظمة واللوائح',
        categoryEn: 'Regulations and rules',
      },
      {
        id: '3',
        TitleAr:
          'المرسوم الملكي رقم (68) وتاريخ 28/5/1444هـ القاضي بتمديد المدة المحددة في المادة (73) من نظام المياه لعام 1441هـ سنة إضافية',
        TitleEn:
          'Royal Decree No. (68) dated 28/5/1444H extending the period specified in Article (73) of the Water Law of 1441H by an additional year',
        categoryAr: 'الأنظمة واللوائح',
        categoryEn: 'Regulations and rules',
      },
      {
        id: '4',
        TitleAr: 'قرار مجلس الوزراء رقم (32) وتاريخ 11/1/1441هـ',
        TitleEn: 'Council of Ministers Resolution No. (32), dated 11/1/1441H',
        categoryAr: 'القرارات',
        categoryEn: 'Decisions',
      },
      {
        id: '5',
        TitleAr: 'قرار مجلس الوزراء رقم (652) وتاريخ 22/11/1443هـ',
        TitleEn: 'Council of Ministers Resolution No. (652), dated 22/11/1443H',
        categoryAr: 'القرارات',
        categoryEn: 'Decisions',
      },
      {
        id: '6',
        TitleAr: 'الاستراتيجية الوطنية للمياه لعام 1439هـ',
        TitleEn: 'National Water Strategy 1439H',
        categoryAr: 'القرارات',
        categoryEn: 'Decisions',
      },
      // {
      //   id: '7',
      //   TitleAr: 'اللائحة التنفيذية لحماية مرافق المؤسسة العامة لتحلية المياه المالحة لعام 1414هـ',
      //   TitleEn: 'Executive Regulations for the Protection of the Facilities of the Saline Water Conversion Corporation for 1414H',
      //   categoryAr: 'الأنظمة واللوائح',
      //   categoryEn: 'Regulations and rules',
      // },
      // {
      //   id: '8',
      //   TitleAr: 'تعديل المادة (9-2) من اللائحة التنفيذية لحماية مرافق المؤسسة العامة لتحلية المياه المالحة لعام 1414هـ',
      //   TitleEn: 'Amendment of Article (9-2) of the Executive Regulations for the Protection of the Facilities of the Saline Water Conversion Corporation',
      //   categoryAr: 'القرارات',
      //   categoryEn: 'Decisions',
      // },
      // {
      //   id: '9',
      //   TitleAr: 'توجيهات بشأن الاستراتيجية الوطنية للمياه',
      //   TitleEn: 'Guidelines Regarding the National Water Strategy',
      //   categoryAr: 'الأنظمة واللوائح',
      //   categoryEn: 'Regulations and rules',
      // },
      // {
      //   id: '10',
      //   TitleAr: 'دليل تقديم خدمات المياه والصرف الصحي',
      //   TitleEn: 'Guide for Water and Sanitation Services Provision',
      //   categoryAr: 'القرارات',
      //   categoryEn: 'Decisions',
      // },

      // {
      //   id: '11',
      //   TitleAr: 'شروط وضوابط إصدار رخص المياه السطحية وتصنيف مخالفاتها',
      //   TitleEn: 'Conditions and Regulations for Issuing Surface Water Licenses and Classifying Violations',
      //   categoryAr: 'الأنظمة واللوائح',
      //   categoryEn: 'Regulations and rules',
      // },
      // {
      //   id: '12',
      //   TitleAr: 'شروط وضوابط إصدار رخص (استخدام) مصادر المياه الجوفية (الآبار) وتصنيف مخالفاتها',
      //   TitleEn: 'Conditions and Regulations for Issuing Licenses for the Use of Groundwater Sources (Wells) and Classifying Violations',
      //   categoryAr: 'القرارات',
      //   categoryEn: 'Decisions',
      // }
      {
        id: '13',
        TitleAr:
          'الأمر السامي رقم 32508 وتاريخ 4/7/1439هـ بشأن توجيهات بشأن الاستراتيجية الوطنية للمياه',
        TitleEn: 'High Order No. (32508), dated 4/7/1439H',
        categoryAr: 'القرارات',
        categoryEn: 'Decisions',
      },
    ];
  }

  getAllRegulations(): any[] {
    return this.allRegulations;
  }
}
