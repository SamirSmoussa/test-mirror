import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, map, of, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class EServicesService {
  baseUrl = environment.apiUrl;
  isProduction = environment.production;

  private apiUrl = `${this.baseUrl}/api/eservicesexternal`;

  constructor(private http: HttpClient) {
    if (!this.isProduction) {
      // this.apiUrl = `https://e-services-swa-api.atit.sa/api/eservicesexternal`;
      this.apiUrl = `https://e-services-tst-api.swa.gov.sa/api/eservicesexternal`;
      // this.apiUrl = `http://localhost:5000/api/eservicesexternal`;
    }
  }

  getPosts(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  getEservice2(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  getEservice(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getEserviceBySlug(slug: string): Observable<any[]> {
    if (slug === 'water-bill-calculator-details') {
      return of({
          id: '2',
          serviceTitle: 'Water Bill Calculator',
          serviceTitleAr: 'حاسبة فاتورة المياه',
          serviceDescription:
            'The Water Bill Calculator helps users estimate their water bill based on their consumption. It calculates costs according to applied tariffs, making it easier to manage water expenses.',
          serviceDescriptionAr:
            'حاسبة فاتورة المياه تساعد المستخدمين في تقدير فاتورة المياه بناءً على استهلاكهم، حيث تحسب التكاليف وفقًا للاستهلاك والتعريفات المطبقة، مما يسهل إدارة نفقات المياه.',
          serviceLink: '/services/service-calculator/water-bill-calculator',
          category: 'Calculator',
          serviceGuideAr: 'https://swa-cdn.swa.gov.sa/ServiceGuides/ar/Water_Bill_Calculator_Service_AR.pdf',
          serviceGuideEn: 'https://swa-cdn.swa.gov.sa/ServiceGuides/en/Water_Bill_Calculator_Service_EN.pdf',
          steps: [
            {
              id: 1,
              descriptionEn: 'Click on "Start Service" to access the calculator.',
              descriptionAr: 'اضغط على "بدء الخدمة" للوصول إلى الحاسبة.',
            },
            {
              id: 2,
              descriptionEn:
                'Select your category (Residential, Non-Residential, or Governmental).',
              descriptionAr: 'اختر الفئة (سكني، غير سكني، أو حكومي).',
            },
            {
              id: 3,
              descriptionEn:
                'Enter your water consumption and other required details.',
              descriptionAr: 'أدخل استهلاك المياه والتفاصيل المطلوبة الأخرى.',
            },
            {
              id: 4,
              descriptionEn: 'Click "Calculate Bill" to see the estimated cost.',
              descriptionAr: 'اضغط على "احسب الفاتورة" لرؤية التكلفة التقديرية.',
            },
          ],
          beneficiaries: ['Individual', 'Business', 'Government'],
          beneficiariesAr: ['الأفراد', 'قطاع الأعمال', 'الجهات الحكومية'],
          timeToDeliver: 'Immediate',
          timeToDeliverAr: 'فوري',
          duration: 'Immediate',
          durationAr: 'فوري',
          cost: 'Free',
          costAr: 'مجاني',
          contactNumber: '199101',
          requirements: [],
          policies: [],
          slug: 'water-bill-calculator-details',
        } as any);
    }
    if (slug === 'water-consumption-calculator-details') {
      return of({
        id: '100',
        serviceTitle: 'Water Consumption Estimation Calculator',
        serviceTitleAr: ' حاسبة تقدير استهلاك المياه',
        serviceDescription:
          'helps you estimate your monthly water consumption based on the number of residents and daily water usage, contributing to improved water-use efficiency.',
        serviceDescriptionAr:
          'حاسبة تقدير استهلاك المياه تساعدك في تقدير استهلاكك الشهري بشكل تقريبي بناءً على عدد الأفراد واستخداماتك اليومية، لتتمكن من تقدير استهلاكك ورفع الكفاءة في استخدام المياه.',
        serviceLink: '/services/service-calculator/water-consumption-calculator',
        category: 'Calculator',
        serviceGuideAr: 'https://swa-cdn.swa.gov.sa/ServiceGuides/ar/Water_Consumption_Estimation_Calculator_Service_AR.pdf',
        serviceGuideEn: 'https://swa-cdn.swa.gov.sa/ServiceGuides/en/Water_Consumption_Estimation_Calculator_Service_EN.pdf',
        steps: [
          {
            id: 1,
            descriptionEn: 'Click on "Start Service" to access the calculator.',
            descriptionAr: 'اضغط على "بدء الخدمة" للوصول إلى الحاسبة.',
          },
          {
            id: 2,
            descriptionEn:
              'Select the number of residents in your household.',
            descriptionAr: 'اختر عدد الأفراد في منزلك.',
          },
          {
            id: 3,
            descriptionEn:
              'Enter your daily water usage habits.',
            descriptionAr: 'أدخل عادات استهلاكك اليومي للمياه.',
          },
          {
            id: 4,
            descriptionEn: 'View your estimated monthly consumption.',
            descriptionAr: 'اطلع على تقدير استهلاكك الشهري.',
          },
        ],
        beneficiaries: ['Individual'],
        beneficiariesAr: ['الأفراد'],
        timeToDeliver: 'Immediate',
        timeToDeliverAr: 'فوري',
        duration: 'Immediate',
        durationAr: 'فوري',
        cost: 'Free',
        costAr: 'مجاني',
        contactNumber: '199101',
        requirements: [],
        policies: [],
        slug: 'water-consumption-calculator-details',
      } as any);
    }
    const url = `${this.apiUrl}/${slug}`;
    return this.http.get<any[]>(url).pipe(catchError(this.handleError));
  }

  getEserviceBySlugLocal(slug: string): Observable<any> {
    return this.getEservice().pipe(
      map((eservices: any[]) => {
        return eservices.find((eservice) => eservice.slug === slug);
      })
    );
  }

  getSwiperData(): Observable<any[]> {
    return this.http.get<any[]>('../../../assets/data/swiperImage.json');
  }

  getGuidelinesData(): Observable<any[]> {
    return this.http.get<any[]>('../../../assets/data/guidelines.json');
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An error occurred';

    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }

    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }

  /**
   * Loads all services with filtering based on category and specific service IDs
   * @returns Observable of filtered services array
   */
  loadAllServices(): Observable<any[]> {
    // Return an observable that will emit the filtered services
    return this.getEservice().pipe(
      map((data: any[]) => {
        if (!data || !Array.isArray(data)) {
          console.warn('Invalid data format received from getEservice()');
          return [];
        }

        // Filter services based on category and specific IDs
        let filteredServices = data.filter(
          (item: { category: string; id: string }) =>
            item.category === 'License' ||
            ['18', '21', '22', '23', '24'].includes(item.id)
        );

        // Add Saudi Water Quality Index service
        filteredServices.push(
          {
            id: '2',
            serviceTitle: 'Water Bill Calculator',
            serviceTitleAr: 'حاسبة فاتورة المياه',
            serviceDescription:
              'The Water Bill Calculator helps users estimate their water bill based on their consumption. It calculates costs according to applied tariffs, making it easier to manage water expenses.',
            serviceDescriptionAr:
              'حاسبة فاتورة المياه تساعد المستخدمين في تقدير فاتورة المياه بناءً على استهلاكهم، حيث تحسب التكاليف وفقًا للاستهلاك والتعريفات المطبقة، مما يسهل إدارة نفقات المياه.',
            beneficiaries: ['Individual', 'Business', 'Government'],
            beneficiariesAr: ['الأفراد', 'قطاع الأعمال', 'الجهات الحكومية'],
            icon: '../../assets/images/dga-icons/calc.svg',
            slug: 'water-bill-calculator-details',
          },
          {
            id: '100',
            serviceTitle: 'Water Consumption Estimation Calculator',
            serviceTitleAr: ' حاسبة تقدير استهلاك المياه',
            serviceDescription:
              'helps you estimate your monthly water consumption based on the number of residents and daily water usage, contributing to improved water-use efficiency.',
            serviceDescriptionAr:
              'حاسبة تقدير استهلاك المياه تساعدك في تقدير استهلاكك الشهري بشكل تقريبي بناءً على عدد الأفراد واستخداماتك اليومية، لتتمكن من تقدير استهلاكك ورفع الكفاءة في استخدام المياه.',
            beneficiariesAr: ['الأفراد'],
            beneficiaries: ['Individual'],
            icon: '../../assets/images/dga-icons/calc.svg',
            slug: 'water-consumption-calculator-details',
          },
          {
            id: '260',
            serviceTitle: 'Saudi Water Quality Index',
            serviceTitleAr: 'مؤشر جودة المياه السعودي',
            serviceDescription:
              'An advanced tool for assessing and monitoring water quality using scientific methods. It provides insights into safety, risks, and environmental health for informed decision-making.',
            serviceDescriptionAr:
              'أداة متقدمة لتقييم جودة المياه باستخدام منهجيات علمية، حيث توفر رؤى​ حول السلامة، والمخاطر، والصحة البيئية؛​لدعم اتخاذ القرارات المستنيرة.',
            beneficiariesAr: ['الأفراد'],
            beneficiaries: ['Individual'],
            icon: '../../assets/images/dga-icons/calc.svg',
            serviceGuideAr: 'https://swa-cdn.swa.gov.sa/ServiceGuides/ar/Saudi_Water_Quality_Index_Service_AR.pdf',
            serviceGuideEn: 'https://swa-cdn.swa.gov.sa/ServiceGuides/en/Saudi_Water_Quality_Index_Service_EN.pdf',
            slug: 'request-saudi-water-quality-index',
          },
          // hide coop training
          // {
          //   id: '270',
          //   serviceTitle: 'Co-op Training Program',
          //   serviceTitleAr: 'برنامج التدريب التعاوني',
          //   serviceDescription:
          //     'This service allows beneficiaries to apply for cooperative training at the Saudi Water Authority, and to inquire about the status of their application and follow up on its details with ease.',
          //   serviceDescriptionAr:
          //     'تتيح هذه الخدمة للمستفيدين التقديم على طلب تدريب تعاوني لدى الهيئة السعودية للمياه.',
          //   //   serviceTitle: 'King Fahd University of Petroleum and Minerals Career Fair',
          //   //   serviceTitleAr: 'معرض التوظيف جامعة الملك فهد للبترول والمعادن',
          //   //   serviceDescription: 'This service allows Visitors of the career fair to apply for opportunities and training programs at the Saudi Water Authority.',
          //   //   serviceDescriptionAr: 'تتيح هذه الخدمة لزوار المعرض التقديم على الفرص الوظيفية والبرامج التدريبيه لدى الهيئة السعودية للمياه',
          //   beneficiariesAr: ['الأفراد'],
          //   beneficiaries: ['Individual'],
          //   icon: '../../assets/images/dga-icons/droplet.svg',
          //   slug: 'request-coop-training-program',
          // }
        );

        // Add staging-only services
        if (environment.staging) {
          filteredServices.push({
            id: '255',
            serviceTitle: 'Document Status Inquiry',
            serviceTitleAr: 'الاستعلام عن المعاملات',
            serviceDescription:
              'The Document Status Inquiry Service ensures transparent, efficient tracking of transaction statuses, enhancing operational effectiveness.',
            serviceDescriptionAr:
              'تتيح خدمة الاستعلام عن المعاملات بقطاع المياه الأفراد والمؤسسات من متابعة حالة معاملاتهم بوضوح وسهولة، مما يعزز سرعة الاستجابة والكفاءة.',
            beneficiariesAr: ['الأفراد', 'القطاع الخاص و القطاع العام'],
            beneficiaries: ['Individual', 'Business'],
            icon: '../../assets/images/dga-icons/droplet.svg',
            slug: 'request-transaction-inquiry',
          });

          // Commented out Co-op Training Program service kept for reference
          // but removed from the actual code for clarity
        }

        return filteredServices;
      }),
      catchError((error) => {
        return of([]); // Return empty array on error
      })
    );
  }

  loadAllServicesV2ForRedesignDec2025(): Observable<any[]> {
    // Return an observable that will emit the filtered services
    const ORDER = ['26', '27', '2', '18', '23', '21', '22'];

    return this.getEservice().pipe(
      map((data: any[]) => {
        if (!data || !Array.isArray(data)) {
          console.warn('Invalid data format received from getEservice()');
          return [];
        }

        // Filter services based on category and specific IDs
        let filteredServices = data.filter(
          (item: { category: string; id: string }) => ORDER.includes(item.id)
        );

        // Sort by custom order
        filteredServices.sort(
          (a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id)
        );

        filteredServices.forEach((service: any) => {
          service.icon = '../../assets/images/dga-icons/droplet.svg';

          if (service.id == '21') {
            service.icon = '../../assets/images/dga-icons/calc.svg';
          }
        });

        return filteredServices;
      }),
      catchError((error) => {
        return of([]); // Return empty array on error
      })
    );
  }
}
