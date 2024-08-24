import { Component, Input, OnInit } from '@angular/core';
import { getFriendlySector, getFriendlyTankType, StrategicStorageUnit } from '../../../../_shared/_models/strategic-storage';
import { CommonModule } from '@angular/common';
import { SaudiCitiesService } from '../../../../_shared/_services/saudi-cities.service';
import { CompanyAssetStatus } from '../../../../_shared/_models/enums';

@Component({
  selector: 'app-strategic-storage-display',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './strategic-storage-display.component.html',
  styleUrls: ['./strategic-storage-display.component.css']
})
export class StrategicStorageDisplayComponent implements OnInit {
  en = $localize`:@@en:en`;
  @Input() storageUnitsData: StrategicStorageUnit[] | undefined;
  @Input() hideStatus: boolean = false;
  CompanyAssetStatus = CompanyAssetStatus;

  getFriendlyTankType = getFriendlyTankType;
  getFriendlySector = getFriendlySector;
  
  constructor(private saudiCitiesService: SaudiCitiesService) {}

  getCityName(cityCode: string): string {
    const city = this.saudiCitiesService.getCityByCode(cityCode);
    return city ? (this.en === 'en' ? city.nameEn : city.nameAr) : cityCode;
  }

  ngOnInit() {
  }

  getStatusName(status: CompanyAssetStatus): string { // todo ro shared
    switch (status) {
      case CompanyAssetStatus.Unlicensed:
        return this.en === 'en' ? 'Unlicensed' : 'غير مرخص';
      case CompanyAssetStatus.Licensed:
        return this.en === 'en' ? 'Licensed' : 'مرخص';
      case CompanyAssetStatus.Expired:
        return this.en === 'en' ? 'Expired' : 'منتهي الصلاحية';
      default:
        return this.en === 'en' ? 'Unknown' : 'غير معروف';
    }
  }
}
