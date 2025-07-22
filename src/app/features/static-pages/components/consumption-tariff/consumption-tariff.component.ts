import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SearchInputComponent } from '../../../../_shared/_forms/search-input/search-input.component';
import { DgaBreadcrumbComponent } from '../../../../_shared/dga-components/dga-breadcrumb/dga-breadcrumb.component';
import { accordionAnimation } from '../../../faqs/components/dga-faq/accordion-animation';
import { IFAQ } from '../../../faqs/components/dga-faq/IFAQ.interface';

@Component({
  selector: 'app-consumption-tariff',
  standalone: true,
  imports: [CommonModule, RouterModule, DgaBreadcrumbComponent, CommonModule,
    FormsModule,
    ReactiveFormsModule,],
  animations: [accordionAnimation],

  templateUrl: './consumption-tariff.component.html',
  styleUrl: './consumption-tariff.component.scss'
})
export class ConsumptionTariffComponent {


  language: string = $localize`:@@en:en`;
  isBrowser: boolean;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },

  ];

  pageName: ILocalizedItem = {
    en: 'Consumption Tariff',
    ar: 'تعريفة الاستهلاك',
  };

  description: ILocalizedItem = {
    en: 'The Consumption Tariff page provides clear information on water usage pricing, helping beneficiaries understand how their water bills are calculated based on consumption levels and approved tariffs.',
    ar: 'توفر صفحة تعريفة الاستهلاك معلومات واضحة حول تسعير استهلاك المياه، مما يساعد المستفيدين على فهم كيفية احتساب فاتورة المياه بناءً على مستويات الاستهلاك والتعريفات المعتمدة.',
  };

  keywords: ILocalizedItem = {
    en: 'Consumption Tariff, Water Pricing, Water Bill, Saudi Water Authority, Usage Levels, Tariff Rates, Water Costs',
    ar: 'تعريفة الاستهلاك، تسعير المياه، فاتورة المياه، الهيئة السعودية للمياه، مستويات الاستهلاك، أسعار التعرفة، تكاليف المياه',
  };


  selectedId: number | null = null;
  currentTab = 0;
  sectors = [
    {
      id: 1,
      sectorName: {
        ar: "القطاع السكني",
        en: "Residential Sector"
      },
      categories: [
        {
          id: 1,
          name: {
            ar: "الشقق والفلل السكنية وما شابهها",
            en: "Residential apartments, villas, and similar housing units"
          }
        },
        {
          id: 2,
          name: {
            ar: "المنشآت السكنية الخاصة بالمصانع والمستشفيات والشركات",
            en: "Residential facilities affiliated with factories, hospitals, or companies."
          }
        },
        {
          id: 3,
          name: {
            ar: "المنشآت السكنية التابعة للجهات الحكومية",
            en: "Residential facilities affiliated with government entities."
          }
        },
        {
          id: 4,
          name: {
            ar: "المنشآت السكنية التابعة للجمعيات الخيرية أو المساجد",
            en: "Residential facilities affiliated with charitable associations or mosques. "
          }
        }
      ],
      consumptionTariff: {
        title: {
          ar: "تعريفة الاستهلاك",
          en: "Consumption Tariff"
        },
        headers: [
          {
            ar: "شريحة الاستهلاك (م³/شهر)",
            en: "Consumption Tariff (m³/month)"
          },
          {
            ar: "تعريفة خدمة المياه (ريال/م³)",
            en: "Water Service Tariff (SAR/m³)"
          },
          {
            ar: "تعريفة خدمة الصرف الصحي (ريال/م³)",
            en: "Sanitation Service Tariff (SAR/m³)"
          }
        ],
        tiers: [
          {
            consumptionRange: {
              ar: "15 واقل",
              en: "Less than 15"
            },
            unit: {
              ar: "م³/شهر",
              en: "m³/month"
            },
            waterTariff: {
              value: 0.1,
              unit: {
                ar: "ريال/م³",
                en: "SAR/m³"
              }
            },
            sewageTariff: {
              value: 0.05,
              unit: {
                ar: "ريال/م³",
                en: "SAR/m³"
              }
            }
          },
          {
            consumptionRange: {
              ar: "16 - 30",
              en: "16 - 30"
            },
            unit: {
              ar: "م³/شهر",
              en: "m³/month"
            },
            waterTariff: {
              value: 1,
              unit: {
                ar: "ريال/م³",
                en: "SAR/m³"
              }
            },
            sewageTariff: {
              value: 0.5,
              unit: {
                ar: "ريال/م³",
                en: "SAR/m³"
              }
            }
          },
          {
            consumptionRange: {
              ar: "31 - 45",
              en: "31 - 45"
            },
            unit: {
              ar: "م³/شهر",
              en: "m³/month"
            },
            waterTariff: {
              value: 3,
              unit: {
                ar: "ريال/م³",
                en: "SAR/m³"
              }
            },
            sewageTariff: {
              value: 1.5,
              unit: {
                ar: "ريال/م³",
                en: "SAR/m³"
              }
            }
          },
          {
            consumptionRange: {
              ar: "60 - 40",
              en: "60 - 40"
            },
            unit: {
              ar: "م³/شهر",
              en: "m³/month"
            },
            waterTariff: {
              value: 4,
              unit: {
                ar: "ريال/م³",
                en: "SAR/m³"
              }
            },
            sewageTariff: {
              value: 2,
              unit: {
                ar: "ريال/م³",
                en: "SAR/m³"
              }
            }
          },
          {
            consumptionRange: {
              ar: "61 واكثر",
              en: "61 and above"
            },
            unit: {
              ar: "م³/شهر",
              en: "m³/month"
            },
            waterTariff: {
              value: 6,
              unit: {
                ar: "ريال/م³",
                en: "SAR/m³"
              }
            },
            sewageTariff: {
              value: 3,
              unit: {
                ar: "ريال/م³",
                en: "SAR/m³"
              }
            }
          }
        ]
      },
      waterMeterServiceTariff: {
        title: {
          ar: "تعريفة خدمة عداد المياه",
          en: "Water Meter Service Tariff"
        },
        headers: [
          {
            ar: "قطر عداد المياه (ملم)",
            en: "Water Meter Diameter (mm)"
          },
          {
            ar: "تعريفة خدمة عداد المياه (ريال/شهر/عداد)",
            en: "Water Meter Service Tariff (SAR/month/meter)"
          }
        ],
        tiers: [
          {
            meterDiameter: {
              ar: "0 - 20",
              en: "0 - 20"
            },
            unit: {
              ar: "ملم",
              en: "mm"
            },
            tariff: {
              value: 5,
              unit: {
                ar: "ريال/شهر/عداد",
                en: "SAR/month/meter"
              }
            }
          },
          {
            meterDiameter: {
              ar: "25 - 40",
              en: "25 - 40"
            },
            unit: {
              ar: "ملم",
              en: "mm"
            },
            tariff: {
              value: 10,
              unit: {
                ar: "ريال/شهر/عداد",
                en: "SAR/month/meter"
              }
            }
          },
          {
            meterDiameter: {
              ar: "50  واكثر",
              en: "50 and above"
            },
            unit: {
              ar: "ملم",
              en: "mm"
            },
            tariff: {
              value: 15,
              unit: {
                ar: "ريال/شهر/عداد",
                en: "SAR/month/meter"
              }
            }
          }
        ]
      }
    },
    {
      id: 2,
      sectorName: {
        ar: "القطاع غير السكني (صناعي – تجاري)",
        en: "Commercial Sector"
      },
      categories: [
        {
          id: 1,
          name: {
            ar: "المصانع الخاصة بالجهات التجارية أو الأدوية أو الوحدات الإنشائية",
            en: "Factories affiliated with commercial entities, pharmaceutical facilities, or construction units. "
          }
        },
        {
          id: 2,
          name: {
            ar: "المصانع المستأجرة أو المملوكة من القطاع الخاص.",
            en: "Factories owned or leased by the private sector."
          }
        },
        {
          id: 3,
          name: {
            ar: "جميع أنواع المصانع عدا المصانع الحكومية.",
            en: "All types of factories except government-owned factories."
          }
        },
        {
          id: 4,
          name: {
            ar: "الفنادق والمحلات والمكاتب التجارية وما شابهها",
            en: "Hotels, shops, commercial offices, and similar establishments."
          }
        },
        {
          id: 5,
          name: {
            ar: "المساجد الخيرية (التي لا يتم تسديد مقابل استهلاكها من قبل الجهات الحكومية).",
            en: "Charitable mosques (whose electricity consumption is not paid by government entities)."
          }
        },
        {
          id: 6,
          name: {
            ar: "المنشآت الخاصة بالجمعيات والجهات الخيرية",
            en: "Facilities affiliated with charitable organizations and associations."
          }
        }
      ],
      consumptionTariff: {
        title: {
          ar: "تعريفة الاستهلاك",
          en: "Consumption Tariff"
        },
        headers: [
          {
            ar: "شريحة الاستهلاك (م³/شهر)",
            en: "Consumption Tariff (m³/month)"
          },
          {
            ar: "تعريفة خدمة المياه (ريال/م³)",
            en: "Water Service Tariff (SAR/m³)"
          },
          {
            ar: "تعريفة خدمة الصرف الصحي (ريال/م³)",
            en: "Sanitation Service Tariff (SAR/m³)"
          }
        ],
        tiers: [
          {
            consumptionRange: {
              ar: "15 وأقل",
              en: "15 and below"
            },
            unit: {
              ar: "م³/شهر",
              en: "m³/month"
            },
            waterTariff: {
              value: 1,
              unit: {
                ar: "ريال/م³",
                en: "SAR/m³"
              }
            },
            sewageTariff: {
              value: 0.05,
              unit: {
                ar: "ريال/م³",
                en: "SAR/m³"
              }
            }
          },
          {
            consumptionRange: {
              ar: "16 - 30",
              en: "16 - 30"
            },
            unit: {
              ar: "م³/شهر",
              en: "m³/month"
            },
            waterTariff: {
              value: 2,
              unit: {
                ar: "ريال/م³",
                en: "SAR/m³"
              }
            },
            sewageTariff: {
              value: 0.5,
              unit: {
                ar: "ريال/م³",
                en: "SAR/m³"
              }
            }
          },
          {
            consumptionRange: {
              ar: "31 - 45",
              en: "31 - 45"
            },
            unit: {
              ar: "م³/شهر",
              en: "m³/month"
            },
            waterTariff: {
              value: 3,
              unit: {
                ar: "ريال/م³",
                en: "SAR/m³"
              }
            },
            sewageTariff: {
              value: 1.5,
              unit: {
                ar: "ريال/م³",
                en: "SAR/m³"
              }
            }
          },
          {
            consumptionRange: {
              ar: "60 - 40",
              en: "60 - 40"
            },
            unit: {
              ar: "م³/شهر",
              en: "m³/month"
            },
            waterTariff: {
              value: 4,
              unit: {
                ar: "ريال/م³",
                en: "SAR/m³"
              }
            },
            sewageTariff: {
              value: 2,
              unit: {
                ar: "ريال/م³",
                en: "SAR/m³"
              }
            }
          },
          {
            consumptionRange: {
              ar: "61 وأكثر",
              en: "61 and above"
            },
            unit: {
              ar: "م³/شهر",
              en: "m³/month"
            },
            waterTariff: {
              value: 6,
              unit: {
                ar: "ريال/م³",
                en: "SAR/m³"
              }
            },
            sewageTariff: {
              value: 3,
              unit: {
                ar: "ريال/م³",
                en: "SAR/m³"
              }
            }
          }
        ]
      },
      waterMeterServiceTariff: {
        title: {
          ar: "تعريفة خدمة عداد المياه",
          en: "Water Meter Service Tariff"
        },
        headers: [
          {
            ar: "قطر عداد المياه (ملم)",
            en: "Water Meter Diameter (mm)"
          },
          {
            ar: "تعريفة خدمة عداد المياه (ريال/شهر/عداد)",
            en: "Water Meter Service Tariff (SAR/month/meter)"
          }
        ],
        tiers: [
          {
            meterDiameter: {
              ar: "20 - 5",
              en: "5 - 20"
            },
            unit: {
              ar: "ملم",
              en: "mm"
            },
            tariff: {
              value: 5,
              unit: {
                ar: "ريال/شهر/عداد",
                en: "SAR/month/meter"
              }
            }
          },
          {
            meterDiameter: {
              ar: "40 - 25",
              en: "25 - 40"
            },
            unit: {
              ar: "ملم",
              en: "mm"
            },
            tariff: {
              value: 10,
              unit: {
                ar: "ريال/شهر/عداد",
                en: "SAR/month/meter"
              }
            }
          },
          {
            meterDiameter: {
              ar: "50 وأكثر",
              en: "50 and above"
            },
            unit: {
              ar: "ملم",
              en: "mm"
            },
            tariff: {
              value: 15,
              unit: {
                ar: "ريال/شهر/عداد",
                en: "SAR/month/meter"
              }
            }
          }
        ]
      }
    },
    {
      id: 3,
      sectorName: {
        ar: "القطاع الحكومي",
        en: "Government Sector"
      },
      categories: [
        {
          id: 1,
          name: {
            ar: "المستشفيات والمجمّعات الطبية الحكومية",
            en: "Government hospitals and medical complexes "
          }
        },
        {
          id: 2,
          name: {
            ar: "المساجد التابعة لوزارة الشؤون الإسلامية والدعوة والإرشاد",
            en: "Mosques affiliated with the Ministry of Islamic Affairs, Dawah, and Guidance "
          }
        },
        {
          id: 3,
          name: {
            ar: "المؤسسات التعليمية الحكومية",
            en: "Government educational institutions "
          }
        },
        {
          id: 4,
          name: {
            ar: "المصانع الحكومية",
            en: "Government-owned factories"
          }
        },
        {
          id: 5,
          name: {
            ar: "المنشآت الحكومية التي تسدد فواتير استهلاكها من قبل الحكومة",
            en: "Government facilities whose consumption bills are paid by the government "
          }
        }
      ],
      consumptionTariff: {
        title: {
          ar: "تعريفة الاستهلاك",
          en: "Consumption Tariff"
        },
        headers: [
          {
            ar: "شريحة الاستهلاك (م³/شهر)",
            en: "Consumption Tariff (m³/month)"
          },
          {
            ar: "تعريفة خدمة المياه (ريال/م³)",
            en: "Water Service Tariff (SAR/m³)"
          },
          {
            ar: "تعريفة خدمة الصرف الصحي (ريال/م³)",
            en: "Sanitation Service Tariff (SAR/m³)"
          }
        ],
        tiers: [
          {
            consumptionRange: {
              ar: "1 وأكثر",
              en: "1 and above"
            },
            unit: {
              ar: "م³/شهر",
              en: "m³/month"
            },
            waterTariff: {
              value: 6,
              unit: {
                ar: "ريال/م³",
                en: "SAR/m³"
              }
            },
            sewageTariff: {
              value: 3,
              unit: {
                ar: "ريال/م³",
                en: "SAR/m³"
              }
            }
          }
        ]
      },
      waterMeterServiceTariff: {
        title: {
          ar: "تعريفة خدمة عداد المياه",
          en: "Water Meter Service Tariff"
        },
        headers: [
          {
            ar: "قطر عداد المياه (ملم)",
            en: "Water Meter Diameter (mm)"
          },
          {
            ar: "تعريفة خدمة عداد المياه (ريال / شهر / عداد)",
            en: "Water Meter Service Tariff (SAR / month / meter)"
          }
        ],
        tiers: [
          {
            meterDiameter: {
              ar: "1000",
              en: "1000"
            },
            unit: {
              ar: "ملم",
              en: "mm"
            },
            tariff: {
              value: 500,
              unit: {
                ar: "ريال / شهر / عداد",
                en: "SAR / month / meter"
              }
            }
          }
        ]
      }
    }


  ];


  faqs = [
    {
      id: 1,
      type: {
        en: 'Residential Sector',
        ar: 'القطاع السكني'
      },
      content: {
        en: `
          <p class="text-[16px] font-bold text-[var(--dga-green-text-color)]">Residential Consumption Categories</p>
          <ol class="list-decimal list-inside px-4">
            <li class="my-2">Residential apartments and villas and similar properties.</li>
            <li class="my-2">Residential facilities for factories, hospitals, and companies.</li>
            <li class="my-2">Residential facilities belonging to government entities.</li>
            <li class="my-2">Residential facilities belonging to charitable organizations or mosques.</li>
          </ol>
          <br>
          <p class="text-[16px] font-bold text-[var(--dga-green-text-color)] mb-4">Consumption Tariff</p>

          <!-- Mobile Cards (Hidden on MD and up) -->
          <div class="block md:hidden space-y-4 px-4">
            <div class="bg-white border border-[#D2D6DB] rounded-xl p-4 shadow-sm">
              <div class="space-y-3">
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Consumption Tariff (m³/month)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">0 - 15</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Water Service Tariff (SAR/m³)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">0.1</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Sewerage Service Tariff (SAR/m³)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">0.05</span>
                </div>
              </div>
            </div>

            <div class="bg-white border border-[#D2D6DB] rounded-xl p-4 shadow-sm">
              <div class="space-y-3">
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Consumption Tariff (m³/month)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">16 - 30</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Water Service Tariff (SAR/m³)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">1</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Sewerage Service Tariff (SAR/m³)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">0.5</span>
                </div>
              </div>
            </div>

            <div class="bg-white border border-[#D2D6DB] rounded-xl p-4 shadow-sm">
              <div class="space-y-3">
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Consumption Tariff (m³/month)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">31 - 45</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Water Service Tariff (SAR/m³)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">3</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Sewerage Service Tariff (SAR/m³)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">1.5</span>
                </div>
              </div>
            </div>

            <div class="bg-white border border-[#D2D6DB] rounded-xl p-4 shadow-sm">
              <div class="space-y-3">
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Consumption Tariff (m³/month)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">Above 61</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Water Service Tariff (SAR/m³)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">6</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Sewerage Service Tariff (SAR/m³)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">3</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Desktop Table (Hidden on SM and down) -->
          <div class="hidden md:block">
            <div class="mx-auto w-full overflow-x-auto px-4">
              <div data-aos="fade-up" data-aos-duration="500" data-aos-easing="ease-in-out">
                <div class="block h-auto overflow-auto no-scrollbar border border-[#D2D6DB] rounded-xl">
                  <table class="w-full text-nowrap overflow-hidden table-fixed">
                    <!-- Table Header -->
                    <thead class="sticky text-start top-0 z-10 bg-[#F3F4F6] border-b border-[#D2D6DB]">
                      <tr class="text-md font-bold">
                        <th class="text-start w-1/3 border-l border-[#D2D6DB] px-4 py-2 text-wrap">Consumption Tariff (m³/month)</th>
                        <th class="text-start w-1/3 border-l border-[#D2D6DB] px-4 py-2 text-wrap">Water Service Tariff (SAR/m³)</th>
                        <th class="text-start w-1/3 px-4 py-2">Sewerage Service Tariff (SAR/m³)</th>
                      </tr>
                    </thead>
                    <!-- Table Body -->
                    <tbody data-aos="fade-up" data-aos-duration="500" data-aos-easing="ease-in-out">
                      <tr class="dga-text-title-desc border-b-2 border-[#EDEDED]">
                        <td class="w-1/3 text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">0 - 15</td>
                        <td class="w-1/3 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">0.1</span>
                        </td>
                        <td class="w-1/3 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">0.05</span>
                        </td>
                      </tr>
                      <tr class="dga-text-title-desc border-b-2 border-[#EDEDED]">
                        <td class="w-1/3 text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">16 - 30</td>
                        <td class="w-1/3 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">1</span>
                        </td>
                        <td class="w-1/3 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">0.5</span>
                        </td>
                      </tr>
                      <tr class="dga-text-title-desc border-b-2 border-[#EDEDED]">
                        <td class="w-1/3 text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">31 - 45</td>
                        <td class="w-1/3 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">3</span>
                        </td>
                        <td class="w-1/3 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">1.5</span>
                        </td>
                      </tr>
                      <tr class="dga-text-title-desc">
                        <td class="w-1/3 text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">Above 61</td>
                        <td class="w-1/3 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">6</span>
                        </td>
                        <td class="w-1/3 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">3</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          <br>
          <p class="text-[16px] font-bold text-[var(--dga-green-text-color)] mb-4">Water Meter Service Tariff</p>

          <!-- Mobile Cards (Hidden on MD and up) -->
          <div class="block md:hidden space-y-4 px-4">
            <div class="bg-white border border-[#D2D6DB] rounded-xl p-4 shadow-sm">
              <div class="space-y-3">
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Water Meter Diameter (mm)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">0 - 20</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Water Meter Service Tariff (SAR/month/meter)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">5</span>
                </div>
              </div>
            </div>

            <div class="bg-white border border-[#D2D6DB] rounded-xl p-4 shadow-sm">
              <div class="space-y-3">
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Water Meter Diameter (mm)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">25 - 40</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Water Meter Service Tariff (SAR/month/meter)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">10</span>
                </div>
              </div>
            </div>

            <div class="bg-white border border-[#D2D6DB] rounded-xl p-4 shadow-sm">
              <div class="space-y-3">
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Water Meter Diameter (mm)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">Above 50</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Water Meter Service Tariff (SAR/month/meter)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">15</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Desktop Table (Hidden on SM and down) -->
          <div class="hidden md:block">
            <div class="mx-auto w-full overflow-x-auto px-4">
              <div data-aos="fade-up" data-aos-duration="500" data-aos-easing="ease-in-out">
                <div class="block h-auto overflow-auto no-scrollbar border border-[#D2D6DB] rounded-xl">
                  <table class="w-full text-nowrap overflow-hidden table-fixed">
                    <!-- Table Header -->
                    <thead class="sticky text-start top-0 z-10 bg-[#F3F4F6] border-b border-[#D2D6DB]">
                      <tr class="text-md font-bold">
                        <th class="text-start w-1/2 border-l border-[#D2D6DB] px-4 py-2">Water Meter Diameter (mm)</th>
                        <th class="text-start w-1/2 px-4 py-2">Water Meter Service Tariff (SAR/month/meter)</th>
                      </tr>
                    </thead>
                    <!-- Table Body -->
                    <tbody data-aos="fade-up" data-aos-duration="500" data-aos-easing="ease-in-out">
                      <tr class="dga-text-title-desc border-b-2 border-[#EDEDED]">
                        <td class="w-1/2 text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">0 - 20</td>
                        <td class="w-1/2 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">5</span>
                        </td>
                      </tr>
                      <tr class="dga-text-title-desc border-b-2 border-[#EDEDED]">
                        <td class="w-1/2 text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">25 - 40</td>
                        <td class="w-1/2 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">10</span>
                        </td>
                      </tr>
                      <tr class="dga-text-title-desc">
                        <td class="w-1/2 text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">Above 50</td>
                        <td class="w-1/2 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">15</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        `,
        ar: `

        `
      }
    },


    {
      id: 1,
      type: {
        en: 'Residential Sector',
        ar: 'القطاع السكني'
      },
      content: {
        en: `
          <p class="text-[16px] font-bold text-[var(--dga-green-text-color)]">Residential Consumption Categories</p>
          <ol class="list-decimal list-inside px-4">
            <li class="my-2">Residential apartments and villas and similar properties.</li>
            <li class="my-2">Residential facilities for factories, hospitals, and companies.</li>
            <li class="my-2">Residential facilities belonging to government entities.</li>
            <li class="my-2">Residential facilities belonging to charitable organizations or mosques.</li>
          </ol>
          <br>
          <p class="text-[16px] font-bold text-[var(--dga-green-text-color)] mb-4">Consumption Tariff</p>

          <!-- Mobile Cards (Hidden on MD and up) -->
          <div class="block md:hidden space-y-4 px-4">
            <div class="bg-white border border-[#D2D6DB] rounded-xl p-4 shadow-sm">
              <div class="space-y-3">
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Consumption Tariff (m³/month)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">0 - 15</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Water Service Tariff (SAR/m³)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">0.1</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Sewerage Service Tariff (SAR/m³)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">0.05</span>
                </div>
              </div>
            </div>

            <div class="bg-white border border-[#D2D6DB] rounded-xl p-4 shadow-sm">
              <div class="space-y-3">
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Consumption Tariff (m³/month)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">16 - 30</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Water Service Tariff (SAR/m³)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">1</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Sewerage Service Tariff (SAR/m³)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">0.5</span>
                </div>
              </div>
            </div>

            <div class="bg-white border border-[#D2D6DB] rounded-xl p-4 shadow-sm">
              <div class="space-y-3">
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Consumption Tariff (m³/month)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">31 - 45</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Water Service Tariff (SAR/m³)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">3</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Sewerage Service Tariff (SAR/m³)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">1.5</span>
                </div>
              </div>
            </div>

            <div class="bg-white border border-[#D2D6DB] rounded-xl p-4 shadow-sm">
              <div class="space-y-3">
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Consumption Tariff (m³/month)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">Above 61</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Water Service Tariff (SAR/m³)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">6</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Sewerage Service Tariff (SAR/m³)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">3</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Desktop Table (Hidden on SM and down) -->
          <div class="hidden md:block">
            <div class="mx-auto w-full overflow-x-auto px-4">
              <div data-aos="fade-up" data-aos-duration="500" data-aos-easing="ease-in-out">
                <div class="block h-auto overflow-auto no-scrollbar border border-[#D2D6DB] rounded-xl">
                  <table class="w-full text-nowrap overflow-hidden table-fixed">
                    <!-- Table Header -->
                    <thead class="sticky text-start top-0 z-10 bg-[#F3F4F6] border-b border-[#D2D6DB]">
                      <tr class="text-md font-bold">
                        <th class="text-start w-1/3 border-l border-[#D2D6DB] px-4 py-2 text-wrap">Consumption Tariff (m³/month)</th>
                        <th class="text-start w-1/3 border-l border-[#D2D6DB] px-4 py-2 text-wrap">Water Service Tariff (SAR/m³)</th>
                        <th class="text-start w-1/3 px-4 py-2">Sewerage Service Tariff (SAR/m³)</th>
                      </tr>
                    </thead>
                    <!-- Table Body -->
                    <tbody data-aos="fade-up" data-aos-duration="500" data-aos-easing="ease-in-out">
                      <tr class="dga-text-title-desc border-b-2 border-[#EDEDED]">
                        <td class="w-1/3 text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">0 - 15</td>
                        <td class="w-1/3 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">0.1</span>
                        </td>
                        <td class="w-1/3 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">0.05</span>
                        </td>
                      </tr>
                      <tr class="dga-text-title-desc border-b-2 border-[#EDEDED]">
                        <td class="w-1/3 text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">16 - 30</td>
                        <td class="w-1/3 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">1</span>
                        </td>
                        <td class="w-1/3 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">0.5</span>
                        </td>
                      </tr>
                      <tr class="dga-text-title-desc border-b-2 border-[#EDEDED]">
                        <td class="w-1/3 text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">31 - 45</td>
                        <td class="w-1/3 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">3</span>
                        </td>
                        <td class="w-1/3 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">1.5</span>
                        </td>
                      </tr>
                      <tr class="dga-text-title-desc">
                        <td class="w-1/3 text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">Above 61</td>
                        <td class="w-1/3 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">6</span>
                        </td>
                        <td class="w-1/3 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">3</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          <br>
          <p class="text-[16px] font-bold text-[var(--dga-green-text-color)] mb-4">Water Meter Service Tariff</p>

          <!-- Mobile Cards (Hidden on MD and up) -->
          <div class="block md:hidden space-y-4 px-4">
            <div class="bg-white border border-[#D2D6DB] rounded-xl p-4 shadow-sm">
              <div class="space-y-3">
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Water Meter Diameter (mm)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">0 - 20</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Water Meter Service Tariff (SAR/month/meter)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">5</span>
                </div>
              </div>
            </div>

            <div class="bg-white border border-[#D2D6DB] rounded-xl p-4 shadow-sm">
              <div class="space-y-3">
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Water Meter Diameter (mm)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">25 - 40</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Water Meter Service Tariff (SAR/month/meter)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">10</span>
                </div>
              </div>
            </div>

            <div class="bg-white border border-[#D2D6DB] rounded-xl p-4 shadow-sm">
              <div class="space-y-3">
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Water Meter Diameter (mm)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">Above 50</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">Water Meter Service Tariff (SAR/month/meter)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">15</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Desktop Table (Hidden on SM and down) -->
          <div class="hidden md:block">
            <div class="mx-auto w-full overflow-x-auto px-4">
              <div data-aos="fade-up" data-aos-duration="500" data-aos-easing="ease-in-out">
                <div class="block h-auto overflow-auto no-scrollbar border border-[#D2D6DB] rounded-xl">
                  <table class="w-full text-nowrap overflow-hidden table-fixed">
                    <!-- Table Header -->
                    <thead class="sticky text-start top-0 z-10 bg-[#F3F4F6] border-b border-[#D2D6DB]">
                      <tr class="text-md font-bold">
                        <th class="text-start w-1/2 border-l border-[#D2D6DB] px-4 py-2">Water Meter Diameter (mm)</th>
                        <th class="text-start w-1/2 px-4 py-2">Water Meter Service Tariff (SAR/month/meter)</th>
                      </tr>
                    </thead>
                    <!-- Table Body -->
                    <tbody data-aos="fade-up" data-aos-duration="500" data-aos-easing="ease-in-out">
                      <tr class="dga-text-title-desc border-b-2 border-[#EDEDED]">
                        <td class="w-1/2 text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">0 - 20</td>
                        <td class="w-1/2 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">5</span>
                        </td>
                      </tr>
                      <tr class="dga-text-title-desc border-b-2 border-[#EDEDED]">
                        <td class="w-1/2 text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">25 - 40</td>
                        <td class="w-1/2 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">10</span>
                        </td>
                      </tr>
                      <tr class="dga-text-title-desc">
                        <td class="w-1/2 text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">Above 50</td>
                        <td class="w-1/2 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">15</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        `,
        ar: `
          <p class="text-[16px] font-bold text-[var(--dga-green-text-color)]">فئات الاستهلاك السكني</p>
          <ol class="list-decimal list-inside px-4">
            <li class="my-2">الشقق والفلل السكنية وما شابهها.</li>
            <li class="my-2">المنشآت السكنية الخاصة بالمصانع والمستشفيات والشركات.</li>
            <li class="my-2">المنشآت السكنية التابعة للجهات الحكومية.</li>
            <li class="my-2">المنشآت السكنية التابعة للجمعيات الخيرية أو المساجد.</li>
          </ol>
          <br>
          <p class="text-[16px] font-bold text-[var(--dga-green-text-color)] mb-4">تعريفة الاستهلاك</p>

          <!-- Mobile Cards (Hidden on MD and up) -->
          <div class="block md:hidden space-y-4 px-4">
            <div class="bg-white border border-[#D2D6DB] rounded-xl p-4 shadow-sm">
              <div class="space-y-3">
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">شريحة الاستهلاك (م³/شهر)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">0 - 15</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">تعريفة خدمة المياه (ريال/م³)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">0.1</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">تعريفة خدمة الصرف الصحي (ريال/م³)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">0.05</span>
                </div>
              </div>
            </div>

            <div class="bg-white border border-[#D2D6DB] rounded-xl p-4 shadow-sm">
              <div class="space-y-3">
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">شريحة الاستهلاك (م³/شهر)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">16 - 30</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">تعريفة خدمة المياه (ريال/م³)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">1</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">تعريفة خدمة الصرف الصحي (ريال/م³)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">0.5</span>
                </div>
              </div>
            </div>

            <div class="bg-white border border-[#D2D6DB] rounded-xl p-4 shadow-sm">
              <div class="space-y-3">
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">شريحة الاستهلاك (م³/شهر)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">31 - 45</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">تعريفة خدمة المياه (ريال/م³)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">3</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">تعريفة خدمة الصرف الصحي (ريال/م³)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">1.5</span>
                </div>
              </div>
            </div>

            <div class="bg-white border border-[#D2D6DB] rounded-xl p-4 shadow-sm">
              <div class="space-y-3">
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">شريحة الاستهلاك (م³/شهر)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">فوق 61</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">تعريفة خدمة المياه (ريال/م³)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">6</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">تعريفة خدمة الصرف الصحي (ريال/م³)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">3</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Desktop Table (Hidden on SM and down) -->
          <div class="hidden md:block">
            <div class="mx-auto w-full overflow-x-auto px-4">
              <div data-aos="fade-up" data-aos-duration="500" data-aos-easing="ease-in-out">
                <div class="block h-auto overflow-auto no-scrollbar border border-[#D2D6DB] rounded-xl">
                  <table class="w-full text-nowrap overflow-hidden table-fixed">
                    <!-- Table Header -->
                    <thead class="sticky text-start top-0 z-10 bg-[#F3F4F6] border-b border-[#D2D6DB]">
                      <tr class="text-md font-bold">
                        <th class="text-start w-1/3 border-l border-[#D2D6DB] px-4 py-2 text-wrap ">تعريفة الاستهلاك (م3/ شهر)</th>
                        <th class="text-start w-1/3 border-l border-[#D2D6DB] px-4 py-2 text-wrap ">تعريفة خدمة المياه (ريال/م3)</th>
                        <th class="text-start w-1/3 px-4 py-2 text-wrap">تعريفة خدمة الصرف الصحي (ريال/م3)</th>
                      </tr>
                    </thead>
                    <!-- Table Body -->
                    <tbody data-aos="fade-up" data-aos-duration="500" data-aos-easing="ease-in-out">
                      <tr class="dga-text-title-desc border-b-2 border-[#EDEDED]">
                        <td class="w-1/3 text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">0 - 15</td>
                        <td class="w-1/3 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">0.1</span>
                        </td>
                        <td class="w-1/3 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">0.05</span>
                        </td>
                      </tr>
                      <tr class="dga-text-title-desc border-b-2 border-[#EDEDED]">
                        <td class="w-1/3 text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">16 - 30</td>
                        <td class="w-1/3 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">1</span>
                        </td>
                        <td class="w-1/3 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">0.5</span>
                        </td>
                      </tr>
                      <tr class="dga-text-title-desc border-b-2 border-[#EDEDED]">
                        <td class="w-1/3 text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">31 - 45</td>
                        <td class="w-1/3 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">3</span>
                        </td>
                        <td class="w-1/3 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">1.5</span>
                        </td>
                      </tr>
                      <tr class="dga-text-title-desc">
                        <td class="w-1/3 text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">فوق 61</td>
                        <td class="w-1/3 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">6</span>
                        </td>
                        <td class="w-1/3 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">3</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          <br>
          <p class="text-[16px] font-bold text-[var(--dga-green-text-color)] mb-4">تعريفة خدمة عداد المياه</p>

          <!-- Mobile Cards (Hidden on MD and up) -->
          <div class="block md:hidden space-y-4 px-4">
            <div class="bg-white border border-[#D2D6DB] rounded-xl p-4 shadow-sm">
              <div class="space-y-3">
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">قطر عداد المياه (ملم)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">0 - 20</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">تعريفة خدمة عداد المياه (ريال/شهر/عداد)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">5</span>
                </div>
              </div>
            </div>

            <div class="bg-white border border-[#D2D6DB] rounded-xl p-4 shadow-sm">
              <div class="space-y-3">
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">قطر عداد المياه (ملم)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">25 - 40</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">تعريفة خدمة عداد المياه (ريال/شهر/عداد)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">10</span>
                </div>
              </div>
            </div>

            <div class="bg-white border border-[#D2D6DB] rounded-xl p-4 shadow-sm">
              <div class="space-y-3">
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">قطر عداد المياه (ملم)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">فوق 50</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm font-semibold text-gray-700">تعريفة خدمة عداد المياه (ريال/شهر/عداد)</span>
                  <span class="font-bold text-[var(--dga-green-text-color)]">15</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Desktop Table (Hidden on SM and down) -->
          <div class="hidden md:block">
            <div class="mx-auto w-full overflow-x-auto px-4">
              <div data-aos="fade-up" data-aos-duration="500" data-aos-easing="ease-in-out">
                <div class="block h-auto overflow-auto no-scrollbar border border-[#D2D6DB] rounded-xl">
                  <table class="w-full text-nowrap overflow-hidden table-fixed">
                    <!-- Table Header -->
                    <thead class="sticky text-start top-0 z-10 bg-[#F3F4F6] border-b border-[#D2D6DB]">
                      <tr class="text-md font-bold">
                        <th class="text-start w-1/2 border-l border-[#D2D6DB] px-4 py-2">قطر عداد المياه (ملم)</th>
                        <th class="text-start w-1/2 px-4 py-2">تعريفة خدمة عداد المياه (ريال / شهر / عداد)</th>
                      </tr>
                    </thead>
                    <!-- Table Body -->
                    <tbody data-aos="fade-up" data-aos-duration="500" data-aos-easing="ease-in-out">
                      <tr class="dga-text-title-desc border-b-2 border-[#EDEDED]">
                        <td class="w-1/2 text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">0 - 20</td>
                        <td class="w-1/2 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">5</span>
                        </td>
                      </tr>
                      <tr class="dga-text-title-desc border-b-2 border-[#EDEDED]">
                        <td class="w-1/2 text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">25 - 40</td>
                        <td class="w-1/2 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">10</span>
                        </td>
                      </tr>
                      <tr class="dga-text-title-desc">
                        <td class="w-1/2 text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">فوق 50</td>
                        <td class="w-1/2 px-4 py-2">
                          <span class="text-wrap px-4 py-2  text-[var(--dga-green-text-color)]">15</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        `
      }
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
