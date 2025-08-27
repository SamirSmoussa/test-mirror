import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class EventsCalendarService {
  mockEvents = [
    {
      id: 1,
      title: {
        ar: 'مؤتمر التقنية الحديثة',
        en: 'Modern Technology Conference',
      },
      img: 'https://example.com/images/tech-conference.jpg',
      address: {
        ar: 'مركز الرياض للمؤتمرات، الرياض',
        en: 'Riyadh Convention Center, Riyadh',
      },
      eventType: {
        ar: 'مؤتمر',
        en: 'Conference',
      },
      eventStatus: 'upcoming',
      dateGregorian: {
        startDate: '2025-09-15',
        endDate: '2025-09-17',
      },
      dateHijri: {
        startDate: '1447-03-22',
        endDate: '1447-03-24',
      },
      startTime: '09:00',
      endTime: '17:00',
      organizer: {
        ar: 'وزارة الاتصالات',
        en: 'Ministry of Communications',
      },
      description: {
        ar: 'مؤتمر يركز على أحدث التقنيات والابتكارات في مجالات متعددة.',
        en: 'A conference focusing on the latest technologies and innovations across various fields.',
      },
      tags: ['AI', 'Cloud', 'IoT'],
      price: 'Free',
    },
    {
      id: 2,
      title: {
        ar: 'مهرجان الطعام العالمي',
        en: 'World Food Festival',
      },
      img: 'https://example.com/images/food-festival.jpg',
      address: {
        ar: 'الواجهة البحرية، جدة',
        en: 'Waterfront, Jeddah',
      },
      eventType: {
        ar: 'مهرجان',
        en: 'Festival',
      },
      eventStatus: 'ongoing',
      dateGregorian: {
        startDate: '2025-08-30',
        endDate: '2025-09-05',
      },
      dateHijri: {
        startDate: '1447-02-28',
        endDate: '1447-03-05',
      },
      startTime: '16:00',
      endTime: '23:59',
      organizer: {
        ar: 'هيئة الترفيه',
        en: 'Entertainment Authority',
      },
      description: {
        ar: 'احتفال عالمي يضم مطابخ متنوعة وتجارب طعام من ثقافات مختلفة.',
        en: 'A global celebration featuring diverse cuisines and cultural food experiences.',
      },
      tags: ['Food', 'Culture', 'Family'],
      price: '50 SAR',
    },
    {
      id: 3,
      title: {
        ar: 'ورشة عمل في التصميم',
        en: 'Design Workshop',
      },
      img: 'https://example.com/images/design-workshop.jpg',
      address: {
        ar: 'جامعة الملك سعود، الرياض',
        en: 'King Saud University, Riyadh',
      },
      eventType: {
        ar: 'ورشة عمل',
        en: 'Workshop',
      },
      eventStatus: 'finished',
      dateGregorian: {
        startDate: '2025-07-10',
        endDate: '2025-07-10',
      },
      dateHijri: {
        startDate: '1446-12-14',
        endDate: '1446-12-14',
      },
      startTime: '10:00',
      endTime: '14:00',
      organizer: {
        ar: 'كلية الهندسة',
        en: 'College of Engineering',
      },
      description: {
        ar: 'ورشة عملية لتطوير مهارات التصميم باستخدام أحدث الأدوات.',
        en: 'A hands-on workshop to enhance design skills with the latest tools.',
      },
      tags: ['Design', 'Creativity', 'Students'],
      price: '100 SAR',
    },
    {
      id: 4,
      title: {
        ar: 'معرض الفن التشكيلي',
        en: 'Fine Arts Exhibition',
      },
      img: 'https://example.com/images/art-exhibition.jpg',
      address: {
        ar: 'مركز الملك فهد الثقافي، الرياض',
        en: 'King Fahd Cultural Center, Riyadh',
      },
      eventType: {
        ar: 'معرض',
        en: 'Exhibition',
      },
      eventStatus: 'upcoming',
      dateGregorian: {
        startDate: '2025-10-20',
        endDate: '2025-10-25',
      },
      dateHijri: {
        startDate: '1447-04-27',
        endDate: '1447-05-02',
      },
      startTime: '10:00',
      endTime: '22:00',
      organizer: {
        ar: 'وزارة الثقافة',
        en: 'Ministry of Culture',
      },
      description: {
        ar: 'معرض يجمع أعمال فنانين محليين وعالميين في مجالات متنوعة.',
        en: 'An exhibition showcasing the works of local and international artists in various fields.',
      },
      tags: ['Art', 'Culture', 'Exhibition'],
      price: 'Free',
    },
    {
      id: 5,
      title: {
        ar: 'سباق الجري الخيري',
        en: 'Charity Run',
      },
      img: 'https://example.com/images/charity-run.jpg',
      address: {
        ar: 'طريق الكورنيش، الخبر',
        en: 'Corniche Road, Khobar',
      },
      eventType: {
        ar: 'فعالية رياضية',
        en: 'Sports Event',
      },
      eventStatus: 'upcoming',
      dateGregorian: {
        startDate: '2025-11-05',
        endDate: '2025-11-05',
      },
      dateHijri: {
        startDate: '1447-05-13',
        endDate: '1447-05-13',
      },
      startTime: '06:00',
      endTime: '10:00',
      organizer: {
        ar: 'جمعية الرياضة للجميع',
        en: 'Sports for All Association',
      },
      description: {
        ar: 'سباق جري يهدف لجمع التبرعات لدعم الأنشطة الخيرية.',
        en: 'A running race aimed at raising funds to support charitable activities.',
      },
      tags: ['Sports', 'Charity', 'Fitness'],
      price: '50 SAR',
    },
    {
      id: 6,
      title: {
        ar: 'مؤتمر الأمن السيبراني',
        en: 'Cybersecurity Conference',
      },
      img: 'https://example.com/images/cyber-conference.jpg',
      address: {
        ar: 'فندق الفيصلية، الرياض',
        en: 'Al Faisaliah Hotel, Riyadh',
      },
      eventType: {
        ar: 'مؤتمر',
        en: 'Conference',
      },
      eventStatus: 'finished',
      dateGregorian: {
        startDate: '2025-06-25',
        endDate: '2025-06-26',
      },
      dateHijri: {
        startDate: '1446-11-29',
        endDate: '1446-11-30',
      },
      startTime: '09:30',
      endTime: '16:30',
      organizer: {
        ar: 'هيئة الأمن السيبراني',
        en: 'Cybersecurity Authority',
      },
      description: {
        ar: 'لقاء يجمع خبراء الأمن السيبراني لمناقشة أحدث التهديدات والحلول.',
        en: 'A gathering of cybersecurity experts to discuss the latest threats and solutions.',
      },
      tags: ['Cybersecurity', 'IT', 'Security'],
      price: '300 SAR',
    },
    {
      id: 7,
      title: {
        ar: 'مهرجان التراث السعودي',
        en: 'Saudi Heritage Festival',
      },
      img: 'https://example.com/images/heritage-festival.jpg',
      address: {
        ar: 'قرية الجنادرية، الرياض',
        en: 'Janadriyah Village, Riyadh',
      },
      eventType: {
        ar: 'مهرجان',
        en: 'Festival',
      },
      eventStatus: 'ongoing',
      dateGregorian: {
        startDate: '2025-08-20',
        endDate: '2025-09-02',
      },
      dateHijri: {
        startDate: '1447-02-18',
        endDate: '1447-03-02',
      },
      startTime: '16:00',
      endTime: '22:00',
      organizer: {
        ar: 'وزارة السياحة',
        en: 'Ministry of Tourism',
      },
      description: {
        ar: 'احتفال بالتراث السعودي الأصيل، يضم عروض فلكلورية وحرف يدوية.',
        en: 'A celebration of authentic Saudi heritage, featuring folklore shows and handicrafts.',
      },
      tags: ['Heritage', 'Culture', 'Tourism'],
      price: 'Free',
    },
    {
      id: 8,
      title: {
        ar: 'ورشة عمل في الذكاء الاصطناعي',
        en: 'AI Workshop',
      },
      img: 'https://example.com/images/ai-workshop.jpg',
      address: {
        ar: 'مدينة الملك عبدالله للعلوم والتقنية، الرياض',
        en: 'King Abdullah City for Science and Technology, Riyadh',
      },
      eventType: {
        ar: 'ورشة عمل',
        en: 'Workshop',
      },
      eventStatus: 'upcoming',
      dateGregorian: {
        startDate: '2025-10-01',
        endDate: '2025-10-01',
      },
      dateHijri: {
        startDate: '1447-04-08',
        endDate: '1447-04-08',
      },
      startTime: '09:00',
      endTime: '13:00',
      organizer: {
        ar: 'مركز الذكاء الاصطناعي',
        en: 'AI Center',
      },
      description: {
        ar: 'ورشة عمل لتعليم أساسيات الذكاء الاصطناعي وتطبيقاته العملية.',
        en: 'A workshop to teach the fundamentals of AI and its practical applications.',
      },
      tags: ['AI', 'Technology', 'Education'],
      price: '150 SAR',
    },
    {
      id: 9,
      title: {
        ar: 'حفل موسيقي',
        en: 'Music Concert',
      },
      img: 'https://example.com/images/concert.jpg',
      address: {
        ar: 'مسرح أبو بكر سالم، الرياض',
        en: 'Abu Bakr Salem Theatre, Riyadh',
      },
      eventType: {
        ar: 'حفل',
        en: 'Concert',
      },
      eventStatus: 'upcoming',
      dateGregorian: {
        startDate: '2025-12-10',
        endDate: '2025-12-10',
      },
      dateHijri: {
        startDate: '1447-06-20',
        endDate: '1447-06-20',
      },
      startTime: '20:00',
      endTime: '23:00',
      organizer: {
        ar: 'هيئة الموسيقى',
        en: 'Music Authority',
      },
      description: {
        ar: 'حفل غنائي يحييه فنانون محليون وعالميون.',
        en: 'A musical concert featuring local and international artists.',
      },
      tags: ['Music', 'Entertainment', 'Live'],
      price: '200 SAR',
    },
    {
      id: 10,
      title: {
        ar: 'مؤتمر الاقتصاد الرقمي',
        en: 'Digital Economy Conference',
      },
      img: 'https://example.com/images/digital-economy.jpg',
      address: {
        ar: 'مركز الرياض للمؤتمرات والمعارض',
        en: 'Riyadh International Convention & Exhibition Center',
      },
      eventType: {
        ar: 'مؤتمر',
        en: 'Conference',
      },
      eventStatus: 'upcoming',
      dateGregorian: {
        startDate: '2026-01-15',
        endDate: '2026-01-16',
      },
      dateHijri: {
        startDate: '1447-07-25',
        endDate: '1447-07-26',
      },
      startTime: '09:00',
      endTime: '18:00',
      organizer: {
        ar: 'وزارة الاقتصاد والتخطيط',
        en: 'Ministry of Economy and Planning',
      },
      description: {
        ar: 'يجمع المؤتمر قادة الأعمال لمناقشة مستقبل الاقتصاد الرقمي في المنطقة.',
        en: 'The conference brings together business leaders to discuss the future of the digital economy in the region.',
      },
      tags: ['Economy', 'Digital', 'Business'],
      price: '500 SAR',
    },
  ];

  events = signal<any>(this.mockEvents);

  constructor() {}
}
