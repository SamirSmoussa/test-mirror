// import { Component, OnInit } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Router } from '@angular/router';
// import { ILocalizedItem } from '../_shared/_models/ILocalizedItem.interface';
// import { IPreviousRoutes } from '../_shared/components/page-container/IPreviousRoutes.interface';
// import { environment } from 'src/environments/environment';

// @Component({
//   selector: 'app-licensed-entities',
//   template: `
//     <app-page-container
//       [language]="language"
//       [previousRoutes]="previousRoutes"
//       [pageName]="pageName"
//     >
//     </app-page-container>
//     <div class="container mx-auto px-4 py-8">
//       <h2 class="text-2xl md:text-3xl font-bold mb-6 text-center text-gray-800">
//         {{ pageName[language] }}
//       </h2>

//       <div *ngIf="loading" class="text-center">
//         <p class="text-gray-600">
//           {{
//             language == 'en' ? 'Loading entities...' : 'جاري تحميل المنشآت...'
//           }}
//         </p>
//       </div>

//       <div *ngIf="error" class="text-center text-red-500 mb-4">
//         {{ error }}
//       </div>

//       <div
//         *ngIf="!loading && !error"
//         class="bg-white shadow-lg rounded-lg overflow-x-auto"
//       >
//         <div class="min-w-max">
//           <div
//             class="bg-gray-200 flex text-xs sm:text-sm md:text-base font-semibold"
//           >
//             <div class="p-2 md:p-3 w-[30%] min-w-[120px]">
//               {{ language == 'en' ? 'Entity Name' : 'اسم المنشأة' }}
//             </div>
//             <div class="p-2 md:p-3 w-[15%] min-w-[80px]">
//               {{ language == 'en' ? 'Entity No.' : 'رقم المنشأة' }}
//             </div>
//             <div class="p-2 md:p-3 w-[15%] min-w-[100px]">
//               {{ language == 'en' ? 'Registration Date' : 'تاريخ التسجيل' }}
//             </div>
//             <div class="p-2 md:p-3 w-[10%] min-w-[60px]">
//               {{ language == 'en' ? 'Licenses' : 'التراخيص' }}
//             </div>
//             <div class="p-2 md:p-3 w-[15%] min-w-[80px]">
//               {{ language == 'en' ? 'Legal Form' : 'الشكل القانوني' }}
//             </div>
//             <div class="p-2 md:p-3 w-[15%] min-w-[60px]">
//               {{ language == 'en' ? 'Status' : 'الحالة' }}
//             </div>
//           </div>
//           <div
//             *ngFor="let entity of entities; let even = even"
//             [ngClass]="{ 'bg-gray-100': even }"
//             class="flex text-xs sm:text-sm md:text-base border-b border-gray-200 hover:bg-gray-50"
//           >
//             <div
//               class="p-2 md:p-3 w-[30%] min-w-[120px] overflow-hidden text-ellipsis"
//             >
//               <a
//                 [routerLink]="['/licensed-entities', entity.id]"
//                 class=" text-blue-600 hover:text-blue-800 hover:underline"
//               >
//                 {{
//                   language == 'en'
//                     ? entity.companyNameEnglish
//                     : entity.companyName
//                 }}
//               </a>
//             </div>
//             <div
//               class="p-2 md:p-3 w-[15%] min-w-[80px] overflow-hidden text-ellipsis"
//             >
//               {{ entity.commercialRegisterNumber }}
//             </div>
//             <div class="p-2 md:p-3 w-[15%] min-w-[100px]">
//               {{ entity.commercialRegisterEntryDate | date : 'yyyy-MM-dd' }}
//             </div>
//             <div class="p-2 md:p-3 w-[10%] min-w-[60px] text-center">
//               {{ entity.licenses.length }}
//             </div>
//             <div
//               class="p-2 md:p-3 w-[15%] min-w-[80px] overflow-hidden text-ellipsis"
//             >
//               {{
//                 language == 'en' ? entity.legalFormEnglish : entity.legalForm
//               }}
//             </div>
//             <div class="p-2 md:p-3 w-[15%] min-w-[60px]">
//               {{
//                 language == 'en'
//                   ? entity.status
//                   : getArabicStatus(entity.status)
//               }}
//             </div>
//           </div>
//         </div>
//       </div>

//       <div
//         *ngIf="!loading && !error && entities.length === 0"
//         class="text-center text-gray-600 mt-4"
//       >
//         {{
//           language == 'en'
//             ? 'No licensed entities currently available.'
//             : 'لا توجد منشآت مرخصة حالياً.'
//         }}
//       </div>
//     </div>
//   `,
//   styleUrls: ['./licensed-entities.component.scss'],
// })
// export class LicensedEntitiesComponent implements OnInit {
//   entities: any[] = [];
//   loading: boolean = true;
//   error: string | null = null;

//   language: string = $localize`:@@en:en`;
//   previousRoutes: IPreviousRoutes[] = [
//     { title: { en: 'Home', ar: 'الرئيسية' }, link: { path: '/home' } },
//   ];
//   pageName: ILocalizedItem = { en: 'Licensed Entities', ar: 'المنشآت المرخصة' };

//   constructor(private http: HttpClient, private router: Router) {}

//   ngOnInit(): void {
//     this.fetchEntities();
//   }

//   fetchEntities(): void {
//     let apiUrl = environment.apiUrl;
//     this.loading = true;
//     this.http.get<any[]>(`${apiUrl}/api/companies/public`).subscribe(
//       (data) => {
//         this.entities = data;
//         this.loading = false;
//       },
//       (error) => {
//         this.error =
//           this.language == 'en'
//             ? 'Failed to load entities. Please try again later.'
//             : 'فشل في تحميل المنشآت. يرجى المحاولة مرة أخرى لاحقًا.';
//         this.loading = false;
//       }
//     );
//   }

//   getArabicStatus(status: string): string {
//     const statusMap: { [key: string]: string } = {
//       Active: 'نشط',
//       Pending: 'قيد الانتظار',
//       Disabled: 'معطل',
//       SentForEdit: 'مرسل للتعديل',
//     };
//     return statusMap[status] || status;
//   }
// }
