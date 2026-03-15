// environment.staging.ts

export const environment = {
  production: false,
  staging: true,
  eservicesUrl: 'https://swacrmportal-sit.swa.gov.sa',
  // apiUrl: 'https://e-services-swa-api.atit.sa', // revert back to original api
  apiUrl: 'https://e-services-tst-api.swa.gov.sa',
  url: 'https://tst.swa.gov.sa',
  // url: 'https://swa-dga.atit.sa',
  recaptchaSiteKey: '6Lc4IrQaAAAAAJSPhkAYO76esanclJVFdVQrz-b3',

  //Search
  indexUrl: 'https://tst.swa.gov.sa',
  searchUrl: 'https://tst.swa.gov.sa',
  // indexUrl: 'https://swa.atit.sa',
  // searchUrl: 'https://swa.atit.sa',
  // indexUrl: 'https://swa-dga.atit.sa',
  // searchUrl: 'https://swa-dga.atit.sa',
  // indexUrl: 'http://localhost:4200',
  // searchUrl: 'http://localhost:4200',

  //Botpress chatbot (Staging - tst.swa.gov.sa)
  clientId: '7d0670e0-7e5a-4188-9108-149675297565',
  botId: '79c561ad-5794-4a90-8612-a7947aa1799a',

  //Reports Summarizing AI Tool - in /reports
  aiSummarizationActive: true,
  LLMEngineEndpoint: 'https://tst.swa.gov.sa/proxy/api/chat',

  // cdnUrl: 'https://swacdn.atit.sa/'
  cdnUrl: 'https://swa-cdn.swa.gov.sa/',
};
