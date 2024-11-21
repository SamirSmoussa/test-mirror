export interface PatentData {
  id: number;
  title: string;
  type: string;
  status: string;
  date: string;
  url: string;
}

export function createPatentData(en: string): PatentData[] {
  return [
    {
      id: 1,
      title:
        en === 'ar'
          ? 'جهاز إدارة تشغيل المبخر، مولد المياه العذبة بجهاز إدارة التشغيل، طريقة إدارة تشغيل المبخر، وطريقة توليد المياه العذبة'
          : 'Evaporator operation management device, fresh water generator with operation management device, evaporator operation management method, and fresh water generation method',
      type: en === 'ar' ? 'براءة اختراع' : 'Patents',
      status: en === 'ar' ? 'ممنوحة' : 'Granted',
      date: '2011',
      url: 'https://patents.google.com/patent/JP4743727B2/en?oq=JP4743727B2',
    },
    {
      id: 2,
      title:
        en === 'ar'
          ? 'مولد المياه العذبة وطريقة توليد المياه العذبة'
          : 'Fresh water generator and fresh water generation method',
      type: en === 'ar' ? 'براءة اختراع' : 'Patents',
      status: en === 'ar' ? 'ممنوحة' : 'Granted',
      date: '2012',
      url: 'https://patents.google.com/patent/JP4917962B2/en?oq=JP4917962B2',
    },
    {
      id: 3,
      title:
        en === 'ar'
          ? 'جهاز تحلية المياه وطريقة تحلية المياه'
          : 'Desalination apparatus and method of desalination',
      type: en === 'ar' ? 'براءة اختراع' : 'Patents',
      status: en === 'ar' ? 'ممنوحة' : 'Granted',
      date: '2012',
      url: 'https://patents.google.com/patent/KR101196344B1/en?oq=KR20097023708A',
    },
    {
      id: 4,
      title:
        en === 'ar'
          ? 'تصميم تحلية المياه وطريقة توليد المياه العذبة'
          : 'Desalination Configuration and Method of Generating Fresh Water',
      type: en === 'ar' ? 'براءة اختراع' : 'Patents',
      status: en === 'ar' ? 'ممنوحة' : 'Granted',
      date: '2012',
      url: 'https://patents.google.com/patent/SA08290221B1/en?oq=SA08290221B1',
    },
    {
      id: 5,
      title:
        en === 'ar'
          ? 'مولد المياه العذبة وطريقة توليد المياه العذبة'
          : 'Fresh water generator and fresh water generation method',
      type: en === 'ar' ? 'براءة اختراع' : 'Patents',
      status: en === 'ar' ? 'ممنوحة' : 'Granted',
      date: '2012',
      url: 'https://patents.google.com/patent/JP5089236B2/en?oq=JP5089236B2',
    },
    {
      id: 6,
      title:
        en === 'ar'
          ? 'جهاز إدارة التشغيل لجهاز التبخير، مولد المياه العذبة المزوّد بجهاز إدارة التشغيل، وطريقة إدارة التشغيل وطريقة توليد المياه العذبة لجهاز التبخير'
          : 'Operation management device for a vaporization device, fresh water generator provided with the operation management device, and operation management method and fresh water-generating method for vaporization devices',
      type: en === 'ar' ? 'براءة اختراع' : 'Patents',
      status: en === 'ar' ? 'ممنوحة' : 'Granted',
      date: '2013',
      url: 'https://patents.google.com/patent/CN102066264B/en?oq=CN102066264B',
    },
    {
      id: 7,
      title:
        en === 'ar'
          ? 'جهاز تحلية المياه وطريقة تحلية المياه'
          : 'Desalination apparatus and method of desalination',
      type: en === 'ar' ? 'براءة اختراع' : 'Patents',
      status: en === 'ar' ? 'ممنوحة' : 'Granted',
      date: '2013',
      url: 'https://patents.google.com/patent/CN101687668B/en?oq=CN101687668B',
    },
    {
      id: 8,
      title:
        en === 'ar'
          ? 'جهاز تحلية المياه وطريقة تحلية المياه'
          : 'Desalination apparatus and method of desalination',
      type: en === 'ar' ? 'براءة اختراع' : 'Patents',
      status: en === 'ar' ? 'ممنوحة' : 'Granted',
      date: '2013',
      url: 'https://patents.google.com/patent/CN101679076B/en?oq=CN101679076B',
    },
    {
      id: 9,
      title:
        en === 'ar'
          ? 'جهاز تحلية المياه وطريقة تحلية المياه'
          : 'Desalination apparatus and method of desalination',
      type: en === 'ar' ? 'براءة اختراع' : 'Patents',
      status: en === 'ar' ? 'ممنوحة' : 'Granted',
      date: '2015',
      url: 'https://patents.google.com/patent/KR101539339B1/en?oq=KR20100015981',
    },
    {
      id: 10,
      title:
        en === 'ar'
          ? 'جهاز إدارة تشغيل المبخر، مولد المياه العذبة بجهاز إدارة التشغيل، طريقة إدارة تشغيل المبخر، وطريقة توليد المياه العذبة'
          : 'Operation management device for a vaporization device, fresh water generator provided with the operation management device, and operation management method and fresh water-generating method for vaporization devices',
      type: en === 'ar' ? 'براءة اختراع' : 'Patents',
      status: en === 'ar' ? 'ممنوحة' : 'Granted',
      date: '2016',
      url: 'https://patents.google.com/patent/KR101666920B1/en?oq=KR101666920B1',
    },
    {
      id: 11,
      title:
        en === 'ar'
          ? 'نظام غسل بالماء المالح المركز وطريقة غسل بالماء المالح'
          : 'Backwashing system with concentrated brine and backwashing method therewith',
      type: en === 'ar' ? 'براءة اختراع' : 'Patents',
      status: en === 'ar' ? 'ممنوحة' : 'Granted',
      date: '2019',
      url: 'https://patents.google.com/patent/KR102024927B1/en?oq=KR102024927B1',
    },
    {
      id: 12,
      title:
        en === 'ar'
          ? 'تركيبة مثبطة للتآكل وطرق منع التآكل'
          : 'Corrosion inhibitor composition and methods of inhibiting corrosion',
      type: en === 'ar' ? 'براءة اختراع' : 'Patents',
      status: en === 'ar' ? 'ممنوحة' : 'Granted',
      date: '2021',
      url: 'https://patents.google.com/patent/US11180856B1/en?oq=US11180856B1',
    },
    {
      id: 13,
      title:
        en === 'ar'
          ? 'نظام تركيز محلول التحلية وطريقة تركيز محلول التحلية'
          : 'Desalination brine concentration system and method',
      type: en === 'ar' ? 'براءة اختراع' : 'Patents',
      status: en === 'ar' ? 'ممنوحة' : 'Granted',
      date: '2021',
      url: 'https://patents.google.com/patent/US10947143B2/en?oq=US10947143',
    },
    {
      id: 14,
      title:
        en === 'ar'
          ? 'نظام تركيز محلول التحلية وطريقة تركيز محلول التحلية'
          : 'Desalination brine concentration system and method',
      type: en === 'ar' ? 'براءة اختراع' : 'Patents',
      status: en === 'ar' ? 'منشورة' : 'Published',
      date: '2022',
      url: 'https://patents.google.com/patent/EP3946694A1/en?oq=EP3946694A1',
    },
    {
      id: 15,
      title:
        en === 'ar'
          ? 'نظام تركيز محلول التحلية وطريقة تركيز محلول التحلية'
          : 'Desalination brine concentration system and method',
      type: en === 'ar' ? 'براءة اختراع' : 'Patents',
      status: en === 'ar' ? 'منشورة' : 'Published',
      date: '2022',
      url: 'https://patents.google.com/patent/CN114096342A/en?oq=CN114096342A',
    },
    {
      id: 16,
      title:
        en === 'ar'
          ? 'طريقة ونظام لاستخراج المعادن بناءً على الكاتيونات الثنائية من المحلول الملحي'
          : 'Method and system for extraction of minerals based on divalent cations from brine',
      type: en === 'ar' ? 'براءة اختراع' : 'Patents',
      status: en === 'ar' ? 'ممنوحة' : 'Granted',
      date: '2023',
      url: 'https://patents.google.com/patent/US11806668B2/en?oq=US11806668',
    },
    {
      id: 17,
      title:
        en === 'ar'
          ? 'تركيز الأيونات متعددة التكافؤ باستخدام الترشيح النانوي متعدد المراحل'
          : 'Multi-valent ion concentration using multi-stage nanofiltration',
      type: en === 'ar' ? 'براءة اختراع' : 'Patents',
      status: en === 'ar' ? 'ممنوحة' : 'Granted',
      date: '2023',
      url: 'https://patents.google.com/patent/US11795071B2/en?oq=US11795071',
    },
    {
      id: 18,
      title:
        en === 'ar'
          ? 'طريقة ونظام لاستخراج المعادن بناءً على الكاتيونات الثنائية من المحلول الملحي'
          : 'Method and system for extraction of minerals based on divalent cations from brine',
      type: en === 'ar' ? 'براءة اختراع' : 'Patents',
      status: en === 'ar' ? 'منشورة' : 'Published',
      date: '2023',
      url: 'https://patents.google.com/patent/US20230405526A1/en?oq=US20230405526',
    },
    {
      id: 19,
      title:
        en === 'ar'
          ? 'طريقة ونظام لاستخراج المعادن بناءً على الكاتيونات الثنائية من المحلول الملحي'
          : 'Method and system for extraction of minerals based on divalent cations from brine',
      type: en === 'ar' ? 'براءة اختراع' : 'Patents',
      status: en === 'ar' ? 'منشورة' : 'Published',
      date: '2023',
      url: 'https://patents.google.com/patent/WO2023111865A1/en?oq=WO2023111865',
    },
    {
      id: 20,
      title:
        en === 'ar'
          ? 'نظام وطريقة لتنقية الأيونات الأحادية التكافؤ باستخدام الترشيح النانوي متعدد التمريرات مع إعادة التدوير'
          : 'System and method for monovalent ion purification using multi-pass nanofiltration with recirculation',
      type: en === 'ar' ? 'براءة اختراع' : 'Patents',
      status: en === 'ar' ? 'منشورة' : 'Published',
      date: '2023',
      url: 'https://patents.google.com/patent/WO2023111991A1/en?oq=WO2023111991',
    },
    {
      id: 21,
      title:
        en === 'ar'
          ? 'تركيز الأيونات متعددة التكافؤ باستخدام الترشيح النانوي متعدد المراحل'
          : 'Multi-valent ion concentration using multi-stage nanofiltration',
      type: en === 'ar' ? 'براءة اختراع' : 'Patents',
      status: en === 'ar' ? 'منشورة' : 'Published',
      date: '2023',
      url: 'https://patents.google.com/patent/US20230399244A1/en?oq=US20230399244',
    },
    {
      id: 22,
      title:
        en === 'ar'
          ? 'نظام تركيز محلول التحلية وطريقة تركيز محلول التحلية'
          : 'Desalination brine concentration system and method',
      type: en === 'ar' ? 'براءة اختراع' : 'Patents',
      status: en === 'ar' ? 'ممنوحة' : 'Granted',
      date: '2024',
      url: 'https://patents.google.com/patent/US11884567B2/en?oq=US11884567',
    },
    {
      id: 23,
      title:
        en === 'ar'
          ? 'نظام تركيز محلول التحلية وطريقة تركيز محلول التحلية'
          : 'Desalination brine concentration system and method',
      type: en === 'ar' ? 'براءة اختراع' : 'Patents',
      status: en === 'ar' ? 'منشورة' : 'Published',
      date: '2024',
      url: 'https://patentcenter.uspto.gov/applications/18545457',
    },
  ];
}
