import { Component, Input, OnInit } from '@angular/core';
import { getFriendlyTechnologyType, ProductionPlantDto, TechnologyType } from '../../../../_shared/_models/production-plant';
import { CommonModule } from '@angular/common';
import { SaudiCitiesService } from '../../../../_shared/_services/saudi-cities.service';
import { CompanyAssetsService } from '../../../../_shared/_services/company-assets.service';
import { CompanyAssetStatus } from '../../../../_shared/_models/enums';

@Component({
  selector: 'app-production-plant-display',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './production-plant-display.component.html',
  styleUrls: ['./production-plant-display.component.css']
})
export class ProductionPlantDisplayComponent implements OnInit {
  en = $localize`:@@en:en`;
  @Input() productionPlantsData: ProductionPlantDto[] | undefined;
  @Input() hideStatus: boolean = false;
  CompanyAssetStatus = CompanyAssetStatus;
  
  getFriendlyTechnologyType = getFriendlyTechnologyType;

  constructor(private service: CompanyAssetsService, private saudiCitiesService: SaudiCitiesService) {}
    
  ngOnInit() {
  }

  getCityName(cityCode: string): string {
    const city = this.saudiCitiesService.getCityByCode(cityCode);
    return city ? (this.en === 'en' ? city.nameEn : city.nameAr) : cityCode;
  }

  downloadFile(plantId: number, filename: string) {
    this.service.downloadP_PlantFile(plantId, filename).subscribe(
      (blob) => this.downloadBlob(blob, filename),
      // (error) => this.toastr.error('Failed to download contract file')
    );
  }
  
  private downloadBlob(blob: Blob, filename: string) {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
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
