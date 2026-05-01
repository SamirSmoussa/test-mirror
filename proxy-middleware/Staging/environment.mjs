// environment.mjs
export default {
  production: false,
  staging: true,
  // apiUrl: 'https://e-services-swa-api.atit.sa',
  apiUrl: "https://e-services-tst-api.swa.gov.sa",
  //url: 'https://altswa.atit.sa',
  url: "https://tst.swa.gov.sa",

  // tarasulUrl: 'https://tarasul2.swcc.gov.sa/ECM7/api/Integration/GetDocumentStatus',
  // tarasulUrl:
  //   "https://tarasul2.swcc.gov.sa/ECMID/api/Integration/GetDocumentStatus",
   tarasulUrl:
    "https://tarasul2.swa.gov.sa/ECMID/api/Integration/GetDocumentStatus",
  tarasulKey: "1OnyrjfJgqyYPc2Vz5KzLB4y9WjhhGmYBb6+n0RoX+8=",
  tarasuldepartmentListUrl:
    "https://tarasul2.swcc.gov.sa/ecm7/api/Integration/GetFcntctLkData",

  coopTrainingUrl: "https://apitest.swcc.gov.sa/K2Intgration",
  coopTrainingKey:
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6Ikpv",

  siteAuth: { username: "devswa", password: "S7aging$2025" },
};
