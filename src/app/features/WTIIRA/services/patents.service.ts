import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PatentsService {

  private patentsSubject: BehaviorSubject<any[]> = new BehaviorSubject<any[]>([]);
  public patents$: Observable<any[]> = this.patentsSubject.asObservable();
  private patentsData!: any[];

  constructor() {
    // Initialize with some data if needed
    this.loadInitialData();
  }

  private loadInitialData() {
    // Fetch initial data and update the subject
    const initialData = [
      {
        id: 1,
        TitleAr: 'جهاز إدارة تشغيل المبخر، مولد المياه العذبة بجهاز إدارة التشغيل، طريقة إدارة تشغيل المبخر، وطريقة توليد المياه العذبة',
        TitleEn: 'Evaporator operation management device, fresh water generator with operation management device, evaporator operation management method, and fresh water generation method',
        typeAr: 'براءة اختراع',
        typeEn: 'Patents',
        statusAr: 'ممنوحة',
        statusEn: 'Granted',
        date: '2011',
        url: 'https://patents.google.com/patent/JP4743727B2/en?oq=JP4743727B2'
      },
      {
        id: 2,
        TitleAr: 'مولد المياه العذبة وطريقة توليد المياه العذبة',
        TitleEn: 'Fresh water generator and fresh water generation method',
        typeAr: 'براءة اختراع',
        typeEn: 'Patents',
        statusAr: 'ممنوحة',
        statusEn: 'Granted',
        date: '2012',
        url: 'https://patents.google.com/patent/JP4917962B2/en?oq=JP4917962B2'
      },
      {
        id: 3,
        TitleAr: 'جهاز تحلية المياه وطريقة تحلية المياه',
        TitleEn: 'Desalination apparatus and method of desalination',
        typeAr: 'براءة اختراع',
        typeEn: 'Patents',
        statusAr: 'ممنوحة',
        statusEn: 'Granted',
        date: '2012',
        url: 'https://patents.google.com/patent/KR101196344B1/en?oq=KR20097023708A'
      },
      {
        id: 4,
        TitleAr: 'تصميم تحلية المياه وطريقة توليد المياه العذبة',
        TitleEn: 'Desalination Configuration and Method of Generating Fresh Water',
        typeAr: 'براءة اختراع',
        typeEn: 'Patents',
        statusAr: 'ممنوحة',
        statusEn: 'Granted',
        date: '2012',
        url: 'https://patents.google.com/patent/SA08290221B1/en?oq=SA08290221B1'
      },
      {
        id: 5,
        TitleAr: 'مولد المياه العذبة وطريقة توليد المياه العذبة',
        TitleEn: 'Fresh water generator and fresh water generation method',
        typeAr: 'براءة اختراع',
        typeEn: 'Patents',
        statusAr: 'ممنوحة',
        statusEn: 'Granted',
        date: '2012',
        url: 'https://patents.google.com/patent/JP5089236B2/en?oq=JP5089236B2'
      },
      {
        id: 6,
        TitleAr: 'جهاز إدارة التشغيل لجهاز التبخير، مولد المياه العذبة المزوّد بجهاز إدارة التشغيل، وطريقة إدارة التشغيل وطريقة توليد المياه العذبة لجهاز التبخير',
        TitleEn: 'Operation management device for a vaporization device, fresh water generator provided with the operation management device, and operation management method and fresh water-generating method for vaporization devices',
        typeAr: 'براءة اختراع',
        typeEn: 'Patents',
        statusAr: 'ممنوحة',
        statusEn: 'Granted',
        date: '2013',
        url: 'https://patents.google.com/patent/CN102066264B/en?oq=CN102066264B'
      },
      {
        id: 7,
        TitleAr: 'جهاز تحلية المياه وطريقة تحلية المياه',
        TitleEn: 'Desalination apparatus and method of desalination',
        typeAr: 'براءة اختراع',
        typeEn: 'Patents',
        statusAr: 'ممنوحة',
        statusEn: 'Granted',
        date: '2013',
        url: 'https://patents.google.com/patent/CN101687668B/en?oq=CN101687668B'
      },
      {
        id: 8,
        TitleAr: 'جهاز تحلية المياه وطريقة تحلية المياه',
        TitleEn: 'Desalination apparatus and method of desalination',
        typeAr: 'براءة اختراع',
        typeEn: 'Patents',
        statusAr: 'ممنوحة',
        statusEn: 'Granted',
        date: '2013',
        url: 'https://patents.google.com/patent/CN101679076B/en?oq=CN101679076B'
      },
      {
        id: 9,
        TitleAr: 'جهاز تحلية المياه وطريقة تحلية المياه',
        TitleEn: 'Desalination apparatus and method of desalination',
        typeAr: 'براءة اختراع',
        typeEn: 'Patents',
        statusAr: 'ممنوحة',
        statusEn: 'Granted',
        date: '2015',
        url: 'https://patents.google.com/patent/KR101539339B1/en?oq=KR20100015981'
      },
      {
        id: 10,
        TitleAr: 'جهاز إدارة تشغيل المبخر، مولد المياه العذبة بجهاز إدارة التشغيل، طريقة إدارة تشغيل المبخر، وطريقة توليد المياه العذبة',
        TitleEn: 'Operation management device for a vaporization device, fresh water generator provided with the operation management device, and operation management method and fresh water-generating method for vaporization devices',
        typeAr: 'براءة اختراع',
        typeEn: 'Patents',
        statusAr: 'ممنوحة',
        statusEn: 'Granted',
        date: '2016',
        url: 'https://patents.google.com/patent/KR101666920B1/en?oq=KR101666920B1'
      },
      {
        id: 11,
        TitleAr: 'نظام غسل بالماء المالح المركز وطريقة غسل بالماء المالح',
        TitleEn: 'Backwashing system with concentrated brine and backwashing method therewith',
        typeAr: 'براءة اختراع',
        typeEn: 'Patents',
        statusAr: 'ممنوحة',
        statusEn: 'Granted',
        date: '2019',
        url: 'https://patents.google.com/patent/KR102024927B1/en?oq=KR102024927B1'
      },
      {
        id: 12,
        TitleAr: 'تركيبة مثبطة للتآكل وطرق منع التآكل',
        TitleEn: 'Corrosion inhibitor composition and methods of inhibiting corrosion',
        typeAr: 'براءة اختراع',
        typeEn: 'Patents',
        statusAr: 'ممنوحة',
        statusEn: 'Granted',
        date: '2021',
        url: 'https://patents.google.com/patent/US11180856B1/en?oq=US11180856B1'
      },
      {
        id: 13,
        TitleAr: 'نظام تركيز محلول التحلية وطريقة تركيز محلول التحلية',
        TitleEn: 'Desalination brine concentration system and method',
        typeAr: 'براءة اختراع',
        typeEn: 'Patents',
        statusAr: 'ممنوحة',
        statusEn: 'Granted',
        date: '2021',
        url: 'https://patents.google.com/patent/US10947143B2/en?oq=US10947143'
      },
      {
        id: 14,
        TitleAr: 'نظام تركيز محلول التحلية وطريقة تركيز محلول التحلية',
        TitleEn: 'Desalination brine concentration system and method',
        typeAr: 'براءة اختراع',
        typeEn: 'Patents',
        statusAr: 'منشورة',
        statusEn: 'Published',
        date: '2022',
        url: 'https://patents.google.com/patent/EP3946694A1/en?oq=EP3946694A1'
      },
      {
        id: 15,
        TitleAr: 'نظام تركيز محلول التحلية وطريقة تركيز محلول التحلية',
        TitleEn: 'Desalination brine concentration system and method',
        typeAr: 'براءة اختراع',
        typeEn: 'Patents',
        statusAr: 'منشورة',
        statusEn: 'Published',
        date: '2022',
        url: 'https://patents.google.com/patent/CN114096342A/en?oq=CN114096342A'
      },
      {
        id: 16,
        TitleAr: 'طريقة ونظام لاستخراج المعادن بناءً على الكاتيونات الثنائية من المحلول الملحي',
        TitleEn: 'Method and system for extraction of minerals based on divalent cations from brine',
        typeAr: 'براءة اختراع',
        typeEn: 'Patents',
        statusAr: 'ممنوحة',
        statusEn: 'Granted',
        date: '2023',
        url: 'https://patents.google.com/patent/US11806668B2/en?oq=US11806668'
      },
      {
        id: 17,
        TitleAr: 'تركيز الأيونات متعددة التكافؤ باستخدام الترشيح النانوي متعدد المراحل',
        TitleEn: 'Multi-valent ion concentration using multi-stage nanofiltration',
        typeAr: 'براءة اختراع',
        typeEn: 'Patents',
        statusAr: 'ممنوحة',
        statusEn: 'Granted',
        date: '2023',
        url: 'https://patents.google.com/patent/US11795071B2/en?oq=US11795071'
      },
      {
        id: 18,
        TitleAr: 'طريقة ونظام لاستخراج المعادن بناءً على الكاتيونات الثنائية من المحلول الملحي',
        TitleEn: 'Method and system for extraction of minerals based on divalent cations from brine',
        typeAr: 'براءة اختراع',
        typeEn: 'Patents',
        statusAr: 'منشورة',
        statusEn: 'Published',
        date: '2023',
        url: 'https://patents.google.com/patent/US20230405526A1/en?oq=US20230405526'
      },
      {
        id: 19,
        TitleAr: 'طريقة ونظام لاستخراج المعادن بناءً على الكاتيونات الثنائية من المحلول الملحي',
        TitleEn: 'Method and system for extraction of minerals based on divalent cations from brine',
        typeAr: 'براءة اختراع',
        typeEn: 'Patents',
        statusAr: 'منشورة',
        statusEn: 'Published',
        date: '2023',
        url: 'https://patents.google.com/patent/WO2023111865A1/en?oq=WO2023111865'
      },
      {
        id: 20,
        TitleAr: 'نظام وطريقة لتنقية الأيونات الأحادية التكافؤ باستخدام الترشيح النانوي متعدد التمريرات مع إعادة التدوير',
        TitleEn: 'System and method for monovalent ion purification using multi-pass nanofiltration with recirculation',
        typeAr: 'براءة اختراع',
        typeEn: 'Patents',
        statusAr: 'منشورة',
        statusEn: 'Published',
        date: '2023',
        url: 'https://patents.google.com/patent/WO2023111991A1/en?oq=WO2023111991'
      },
      {
        id: 21,
        TitleAr: 'تركيز الأيونات متعددة التكافؤ باستخدام الترشيح النانوي متعدد المراحل',
        TitleEn: 'Multi-valent ion concentration using multi-stage nanofiltration',
        typeAr: 'براءة اختراع',
        typeEn: 'Patents',
        statusAr: 'منشورة',
        statusEn: 'Published',
        date: '2023',
        url: 'https://patents.google.com/patent/US20230399244A1/en?oq=US20230399244'
      },
      {
        id: 22,
        TitleAr: 'نظام تركيز محلول التحلية وطريقة تركيز محلول التحلية',
        TitleEn: 'Desalination brine concentration system and method',
        typeAr: 'براءة اختراع',
        typeEn: 'Patents',
        statusAr: 'ممنوحة',
        statusEn: 'Granted',
        date: '2024',
        url: 'https://patents.google.com/patent/US11884567B2/en?oq=US11884567'
      },
      {
        id: 23,
        TitleAr: 'نظام تركيز محلول التحلية وطريقة تركيز محلول التحلية',
        TitleEn: 'Desalination brine concentration system and method',
        typeAr: 'براءة اختراع',
        typeEn: 'Patents',
        statusAr: 'منشورة',
        statusEn: 'Published',
        date: '2024',
        url: 'https://patentcenter.uspto.gov/applications/18545457'
      }
    ];; // Replace with actual data fetching logic
    this.patentsData = initialData;
    this.patentsSubject.next(initialData);
  }

  getPatentsData(): any[] {
    return this.patentsData;
  }

}
