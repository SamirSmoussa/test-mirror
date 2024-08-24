import { Injectable } from '@angular/core';


export interface Companies {
  id: string;
  nameEn: string;
  nameAr: string;
}

@Injectable({
  providedIn: 'root',
})

export class CompaniesService {

  private companies: Companies[] = [
    { id: "1", nameEn: 'National Water Company', nameAr: 'شركة المياه الوطنية' },
    { id: "2", nameEn: 'Marafiq Company', nameAr: 'شركة مرافق' },
  ];

  getAllCompanies(): Companies[] {
    return this.companies;
  }

  getCompaniesOptions(language: 'en' | 'ar'): { value: string; label: string }[] {
    return this.companies.map((company) => ({
      value: company.id,
      label: language === 'en' ? company.nameEn : company.nameAr,
    }));
  }
}
