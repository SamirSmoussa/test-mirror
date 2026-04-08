// environment.prod.ts

export const environment = {
  production: true,
  staging: false,
  apiUrl: 'https://e-services-api.swa.gov.sa',
  url: 'https://www.swa.gov.sa',
  eservicesUrl: 'https://eservices.swa.gov.sa',
  // url: 'http://localhost:4000',
  recaptchaSiteKey: '6Lc4IrQaAAAAAJSPhkAYO76esanclJVFdVQrz-b3',

  //Search
  // indexUrl: 'https://swaprd.atit.sa', // Update with local URL in the future
  indexUrl: 'https://www.swa.gov.sa',
  searchUrl: 'https://www.swa.gov.sa',
  // indexUrl: 'http://localhost:4200',
  // searchUrl:'http://localhost:4200',

  //Botpress chatbot (Production - swa.gov.sa)
  clientId: 'e29327c5-f5f9-4882-bf23-1e8e90f6a31a',
  botId: 'b883d4f3-cd73-48bc-a919-7f6aabc52669',

  aiSummarizationActive: false,
  LLMEngineEndpoint: 'https://www.swa.gov.sa/proxy/api/chat',

  cdnUrl: 'https://swa-cdn.swa.gov.sa/'
};
