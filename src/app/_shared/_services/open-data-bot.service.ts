export interface openDataSchema {
  id: string;
  title: string;
}

// export function openDataBot(en: string): openDataSchema[] {
//   if (en == 'en') {
//     return [
//       {
//         id: 'https://e-services-swa-api.atit.sa/api/OpenData/resources?dataset=191af46a-c436-437c-bd73-0cf40083127c',
//         title:
//           'Data of incoming and outgoing calls to the Saudi Water Authority',
//       },
//       {
//         id: 'https://e-services-swa-api.atit.sa/api/OpenData/resources?dataset=4ce400bd-340d-4c6a-9972-303ee8ff3c45',
//         title: 'Data on training courses for the Saudi Water Academy',
//       },
//       {
//         id: 'https://e-services-swa-api.atit.sa/api/OpenData/resources?dataset=b8b015fd-0449-4656-b2ce-5a12eddebea2',
//         title: 'Data on Employee Training Courses',
//       },
//       {
//         id: 'https://e-services-swa-api.atit.sa/api/OpenData/resources?dataset=d84e9bea-7f86-4695-8cab-30ac7d1b0ac2',
//         title: 'Environmental sustainability reporting data',
//       },
//       {
//         id: 'https://e-services-swa-api.atit.sa/api/OpenData/resources?dataset=5067d4fd-1687-49db-842d-1bb244e593fd',
//         title: 'workshops maintenance data ',
//       },
//       {
//         id: 'https://e-services-swa-api.atit.sa/api/OpenData/resources?dataset=84cf6665-0727-4c61-9cb2-df33c3670ef0',
//         title: 'Data on research papers and patents',
//       },
//       {
//         id: 'https://e-services-swa-api.atit.sa/api/OpenData/resources?dataset=498d486b-6af8-457a-bc65-4d45515c3500',
//         title: ' Water Desalinated Data',
//       },
//       {
//         id: 'https://e-services-swa-api.atit.sa/api/OpenData/resources?dataset=2211c677-4942-4a4d-bda5-4e206834297a',
//         title: 'Data of projects that have been presented',
//       },
//       {
//         id: 'https://e-services-swa-api.atit.sa/api/OpenData/resources?dataset=79212a77-4854-4401-8735-b570231040db',
//         title: 'Statistics on the use of electronic services',
//       },
//       {
//         id: 'https://e-services-swa-api.atit.sa/api/OpenData/resources?dataset=0dccaa5b-243a-4122-9d5a-30119c723150',
//         title: 'Statistics of visits to the Saudi Water Authority website',
//       },
//       {
//         id: 'https://e-services-swa-api.atit.sa/api/OpenData/resources?dataset=687b0d05-7315-473b-945b-6c0cb557ee47',
//         title: 'Electrical power generation data',
//       },
//       {
//         id: 'https://e-services-swa-api.atit.sa/api/OpenData/resources?dataset=553e14ea-486d-4a3e-b368-9bc4701c9967',
//         title:
//           'Employee satisfaction rate on services provided by service provider',
//       },
//       {
//         id: 'https://e-services-swa-api.atit.sa/api/OpenData/resources?dataset=91d15a57-e1a8-4492-aea3-a0fd4396fd22',
//         title: 'Percentage of Saudi employees ',
//       },
//     ];
//   } else {
//     return [
//       {
//         id: 'https://e-services-swa-api.atit.sa/api/OpenData/resources?dataset=191af46a-c436-437c-bd73-0cf40083127c',
//         title: 'بيانات المكالمات الصادرة و الواردة للهيئة السعودية للمياه',
//       },
//       {
//         id: 'https://e-services-swa-api.atit.sa/api/OpenData/resources?dataset=4ce400bd-340d-4c6a-9972-303ee8ff3c45',
//         title: 'بيانات الدورات التدريبية للأكاديمية السعودية للمياه ',
//       },
//       {
//         id: 'https://e-services-swa-api.atit.sa/api/OpenData/resources?dataset=b8b015fd-0449-4656-b2ce-5a12eddebea2',
//         title: 'بيانات الدورات التدريبية للموظفين',
//       },
//       {
//         id: 'https://e-services-swa-api.atit.sa/api/OpenData/resources?dataset=d84e9bea-7f86-4695-8cab-30ac7d1b0ac2',
//         title: 'بيانات تقارير الاستدامة البيئية ',
//       },
//       {
//         id: 'https://e-services-swa-api.atit.sa/api/OpenData/resources?dataset=5067d4fd-1687-49db-842d-1bb244e593fd',
//         title: 'بيانات أعمال الصيانة الخاصة بالورش',
//       },
//       {
//         id: 'https://e-services-swa-api.atit.sa/api/OpenData/resources?dataset=84cf6665-0727-4c61-9cb2-df33c3670ef0',
//         title: 'بيانات الأوراق البحثية و براءات الاختراع',
//       },
//       {
//         id: 'https://e-services-swa-api.atit.sa/api/OpenData/resources?dataset=498d486b-6af8-457a-bc65-4d45515c3500',
//         title: 'بيانات انتاج المياه المحلاة',
//       },
//       {
//         id: 'https://e-services-swa-api.atit.sa/api/OpenData/resources?dataset=2211c677-4942-4a4d-bda5-4e206834297a',
//         title: 'بيانات المشاريع التي تم طرحها',
//       },
//       {
//         id: 'https://e-services-swa-api.atit.sa/api/OpenData/resources?dataset=79212a77-4854-4401-8735-b570231040db',
//         title: 'احصائيات استخدام الخدمات الالكترونية ',
//       },
//       {
//         id: 'https://e-services-swa-api.atit.sa/api/OpenData/resources?dataset=0dccaa5b-243a-4122-9d5a-30119c723150',
//         title: 'إحصائيات الزيارات على موقع الهيئة السعودية للمياه',
//       },
//       {
//         id: 'https://e-services-swa-api.atit.sa/api/OpenData/resources?dataset=687b0d05-7315-473b-945b-6c0cb557ee47',
//         title: 'بيانات توليد الطاقة الكهربائية',
//       },
//       {
//         id: 'https://e-services-swa-api.atit.sa/api/OpenData/resources?dataset=553e14ea-486d-4a3e-b368-9bc4701c9967',
//         title: 'نسبة رضا العاملين على الخدمات المقدمة مقدم الخدمة',
//       },
//       {
//         id: 'https://e-services-swa-api.atit.sa/api/OpenData/resources?dataset=91d15a57-e1a8-4492-aea3-a0fd4396fd22',
//         title: 'بيانات نسبة السعودة ',
//       },
//     ];
//   }
// }

export function openDataBot(en: string): openDataSchema[] {
  if (en == 'en') {
    return [
      {
        id: 'https://e-services-tst-api.swa.gov.sa/api/OpenData/resources?dataset=191af46a-c436-437c-bd73-0cf40083127c',
        title:
          'Data of incoming and outgoing calls to the Saudi Water Authority',
      },
      {
        id: 'https://e-services-tst-api.swa.gov.sa/api/OpenData/resources?dataset=4ce400bd-340d-4c6a-9972-303ee8ff3c45',
        title: 'Data on training courses for the Saudi Water Academy',
      },
      {
        id: 'https://e-services-tst-api.swa.gov.sa/api/OpenData/resources?dataset=b8b015fd-0449-4656-b2ce-5a12eddebea2',
        title: 'Data on Employee Training Courses',
      },
      {
        id: 'https://e-services-tst-api.swa.gov.sa/api/OpenData/resources?dataset=d84e9bea-7f86-4695-8cab-30ac7d1b0ac2',
        title: 'Environmental sustainability reporting data',
      },
      {
        id: 'https://e-services-tst-api.swa.gov.sa/api/OpenData/resources?dataset=5067d4fd-1687-49db-842d-1bb244e593fd',
        title: 'workshops maintenance data ',
      },
      {
        id: 'https://e-services-tst-api.swa.gov.sa/api/OpenData/resources?dataset=84cf6665-0727-4c61-9cb2-df33c3670ef0',
        title: 'Data on research papers and patents',
      },
      {
        id: 'https://e-services-tst-api.swa.gov.sa/api/OpenData/resources?dataset=498d486b-6af8-457a-bc65-4d45515c3500',
        title: ' Water Desalinated Data',
      },
      {
        id: 'https://e-services-tst-api.swa.gov.sa/api/OpenData/resources?dataset=2211c677-4942-4a4d-bda5-4e206834297a',
        title: 'Data of projects that have been presented',
      },
      {
        id: 'https://e-services-tst-api.swa.gov.sa/api/OpenData/resources?dataset=79212a77-4854-4401-8735-b570231040db',
        title: 'Statistics on the use of electronic services',
      },
      {
        id: 'https://e-services-tst-api.swa.gov.sa/api/OpenData/resources?dataset=0dccaa5b-243a-4122-9d5a-30119c723150',
        title: 'Statistics of visits to the Saudi Water Authority website',
      },
      {
        id: 'https://e-services-tst-api.swa.gov.sa/api/OpenData/resources?dataset=687b0d05-7315-473b-945b-6c0cb557ee47',
        title: 'Electrical power generation data',
      },
      {
        id: 'https://e-services-tst-api.swa.gov.sa/api/OpenData/resources?dataset=553e14ea-486d-4a3e-b368-9bc4701c9967',
        title:
          'Employee satisfaction rate on services provided by service provider',
      },
      {
        id: 'https://e-services-tst-api.swa.gov.sa/api/OpenData/resources?dataset=91d15a57-e1a8-4492-aea3-a0fd4396fd22',
        title: 'Percentage of Saudi employees ',
      },
    ];
  } else {
    return [
      {
        id: 'https://e-services-tst-api.swa.gov.sa/api/OpenData/resources?dataset=191af46a-c436-437c-bd73-0cf40083127c',
        title: 'بيانات المكالمات الصادرة و الواردة للهيئة السعودية للمياه',
      },
      {
        id: 'https://e-services-tst-api.swa.gov.sa/api/OpenData/resources?dataset=4ce400bd-340d-4c6a-9972-303ee8ff3c45',
        title: 'بيانات الدورات التدريبية للأكاديمية السعودية للمياه ',
      },
      {
        id: 'https://e-services-tst-api.swa.gov.sa/api/OpenData/resources?dataset=b8b015fd-0449-4656-b2ce-5a12eddebea2',
        title: 'بيانات الدورات التدريبية للموظفين',
      },
      {
        id: 'https://e-services-tst-api.swa.gov.sa/api/OpenData/resources?dataset=d84e9bea-7f86-4695-8cab-30ac7d1b0ac2',
        title: 'بيانات تقارير الاستدامة البيئية ',
      },
      {
        id: 'https://e-services-tst-api.swa.gov.sa/api/OpenData/resources?dataset=5067d4fd-1687-49db-842d-1bb244e593fd',
        title: 'بيانات أعمال الصيانة الخاصة بالورش',
      },
      {
        id: 'https://e-services-tst-api.swa.gov.sa/api/OpenData/resources?dataset=84cf6665-0727-4c61-9cb2-df33c3670ef0',
        title: 'بيانات الأوراق البحثية و براءات الاختراع',
      },
      {
        id: 'https://e-services-tst-api.swa.gov.sa/api/OpenData/resources?dataset=498d486b-6af8-457a-bc65-4d45515c3500',
        title: 'بيانات انتاج المياه المحلاة',
      },
      {
        id: 'https://e-services-tst-api.swa.gov.sa/api/OpenData/resources?dataset=2211c677-4942-4a4d-bda5-4e206834297a',
        title: 'بيانات المشاريع التي تم طرحها',
      },
      {
        id: 'https://e-services-tst-api.swa.gov.sa/api/OpenData/resources?dataset=79212a77-4854-4401-8735-b570231040db',
        title: 'احصائيات استخدام الخدمات الالكترونية ',
      },
      {
        id: 'https://e-services-tst-api.swa.gov.sa/api/OpenData/resources?dataset=0dccaa5b-243a-4122-9d5a-30119c723150',
        title: 'إحصائيات الزيارات على موقع الهيئة السعودية للمياه',
      },
      {
        id: 'https://e-services-tst-api.swa.gov.sa/api/OpenData/resources?dataset=687b0d05-7315-473b-945b-6c0cb557ee47',
        title: 'بيانات توليد الطاقة الكهربائية',
      },
      {
        id: 'https://e-services-tst-api.swa.gov.sa/api/OpenData/resources?dataset=553e14ea-486d-4a3e-b368-9bc4701c9967',
        title: 'نسبة رضا العاملين على الخدمات المقدمة مقدم الخدمة',
      },
      {
        id: 'https://e-services-tst-api.swa.gov.sa/api/OpenData/resources?dataset=91d15a57-e1a8-4492-aea3-a0fd4396fd22',
        title: 'بيانات نسبة السعودة ',
      },
    ];
  }
}
