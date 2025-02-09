import { Pipe, PipeTransform } from '@angular/core';
import { SaudiCitiesService, SaudiProvince } from '../_services/saudi-cities.service';

@Pipe({
  name: 'regionByCode',
  standalone: true,
})
export class RegionByCodePipe implements PipeTransform {
  allRegions: SaudiProvince[] = [];
  constructor(private saudiCitiesService: SaudiCitiesService) {
    this.loadRegions();
  }
  loadRegions() {
    this.allRegions = this.saudiCitiesService.getProvinces();
  }

  transform(code: any, language: any): any {
    const region = this.allRegions.find((c) => c.code === code);
    if (region) {
      return language == 'en' ? region?.nameEn : region?.nameAr;
    }
    return null;
  }
}
