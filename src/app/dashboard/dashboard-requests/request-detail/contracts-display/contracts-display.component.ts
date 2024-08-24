import { Component, Input, OnInit } from '@angular/core';
import { ContractDto, ContractStatus, ContractType } from '../../../../_shared/_models/contract';
import { CommonModule } from '@angular/common';
import { FileDisplayComponent } from '../../../../_shared/_forms/file-display/file-display.component';
import { LicenseService } from '../../../../_shared/_services/license.service';
import { environment } from '../../../../../environments/environment';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-contracts-display',
  imports: [CommonModule, FileDisplayComponent],
  standalone: true,
  templateUrl: './contracts-display.component.html',
  styleUrls: ['./contracts-display.component.css']
})
export class ContractsDisplayComponent implements OnInit {
  en = $localize`:@@en:en`;
  @Input() contracts: ContractDto[] | undefined;

  constructor(private licenseService: LicenseService, private toastr: ToastrService) { }

  ngOnInit() {
  }
  
  downloadContractFile(contractId: number, filename: string) {
    this.licenseService.downloadContractFile(contractId, filename).subscribe(
      (blob) => this.downloadBlob(blob, filename),
      (error) => this.toastr.error('Failed to download contract file')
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
  
  getContractTypeName(type: ContractType): string {
    switch (type) {
      case ContractType.Wholesale:
        return this.en === 'en' ? 'Wholesale' : 'بيع بالجملة';
      case ContractType.Retail:
        return this.en === 'en' ? 'Retail' : 'بيع بالتجزئة';
      case ContractType.Other:
        return this.en === 'en' ? 'Other' : 'أخرى';
      default:
        return '';
    }
  }

  getContractStatusName(status: ContractStatus): string {
    switch (status) {
      case ContractStatus.UnderExecution:
        return this.en === 'en' ? 'Under Execution' : 'قيد التنفيذ';
      case ContractStatus.Negotiation:
        return this.en === 'en' ? 'Negotiation' : 'التفاوض';
      case ContractStatus.Other:
        return this.en === 'en' ? 'Other' : 'أخرى';
      default:
        return '';
    }
  }

}
