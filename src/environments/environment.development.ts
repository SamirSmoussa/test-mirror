// environment.ts

export const environment = {
  production: false,
  staging: true,
  serve: true,
  eservicesUrl: 'https://swacrmportal-sit.swa.gov.sa',
  // apiUrl: 'https://e-services-api.swa.gov.sa', // production
  // apiUrl: 'https://e-services-swa-api.atit.sa', // staging
  apiUrl: 'https://e-services-tst-api.swa.gov.sa',
  // apiUrl: 'http://localhost:5000', // local
  // apiUrl: 'https://localhost:5000', // local https

  url: 'http://localhost:4000',
  recaptchaSiteKey: '6Lc4IrQaAAAAAJSPhkAYO76esanclJVFdVQrz-b3',

  indexUrl: 'http://localhost:4200',
  // searchUrl: 'http://localhost:4200',
  searchUrl: 'https://www.swa.gov.sa',

  //Botpress chatbot (Staging - tst.swa.gov.sa)
  clientId: '7d0670e0-7e5a-4188-9108-149675297565',
  botId: '79c561ad-5794-4a90-8612-a7947aa1799a',

  //Botpress chatbot (Exhausted Credits)
  // clientId: 'e38f1685-50ff-4318-af36-ea829ab16fe2',
  // botId: 'b0ab9434-cfbb-44f4-a77a-f5d5e80c81ed',

  // Botpress chatbot (Personal - TestAccount)
  // clientId: 'df450ddb-1e58-44ad-8f1b-c609b7ce9fc1',
  // botId: '0ac2def5-744a-46b1-b50d-0bc42b188410',

  //Reports Summarizing AI Tool - in /reports
  aiSummarizationActive: true,
  LLMEngineEndpoint: 'http://localhost:4200/proxy/api/chat',

  cdnUrl: 'https://swa-cdn.swa.gov.sa/',
};
