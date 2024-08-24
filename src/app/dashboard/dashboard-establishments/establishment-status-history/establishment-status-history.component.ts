import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import {
  CompanyStatus,
  CompanyStatusHistoryDto,
  STATUS_OPTIONS,
  STATUS_OPTIONS_Action,
  getFriendlyStatus,
} from '../../../_shared/_models/company';
import { CompaniesService } from '../../../_shared/_services/companies.service';
import { ToastrService } from 'ngx-toastr';
import { TextInputModernComponent } from '../../../_shared/_forms/text-input-modern/text-input-modern.component';
import Swal from 'sweetalert2';
import { SweetAlertService } from '../../../_shared/_services/sweet-alert.service';
import { HasRoleDirective } from '../../../_shared/directives/has-role.directive';

@Component({
  selector: 'app-establishment-status-history',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TextInputModernComponent, HasRoleDirective],
  templateUrl: './establishment-status-history.component.html',
  styleUrl: './establishment-status-history.component.scss',
})
export class EstablishmentStatusHistoryComponent implements OnInit {
  statusUpdateForm: FormGroup;
  statusOptionsAction = STATUS_OPTIONS_Action; // different lables for the same status
  statusOptions = STATUS_OPTIONS;
  getFriendlyStatus = getFriendlyStatus;
  en = $localize`:@@en:en`;

  currentStatus!: CompanyStatus;
  statusHistory: CompanyStatusHistoryDto[] = [];
  companyId!: number;

  constructor(
    private fb: FormBuilder,
    private companiesService: CompaniesService,
    private toastr: ToastrService,
    private route: ActivatedRoute,
    private sweetAlertService: SweetAlertService
  ) {
    this.statusUpdateForm = this.fb.group({
      newStatus: [CompanyStatus.Pending, Validators.required],
      comment: ['', Validators.required],
    });
  }

  ngOnInit() {
    this.route.params.subscribe((params) => {
      this.companyId = +params['companyId']; // Convert string to number
      this.loadCompanyData();
      this.loadStatusHistory();
    });
  }

  loadCompanyData() {
    this.companiesService.getCompanyById(this.companyId).subscribe({
      next: (company) => {
        this.currentStatus = company.company.status;
        this.statusUpdateForm.patchValue({ newStatus: this.currentStatus });
      },
      // error: (error) => {
      //   this.toastr.error('Failed to load company data');
      // },
    });
  }

  loadStatusHistory() {
    this.companiesService.getCompanyStatusHistory(this.companyId).subscribe({
      next: (history) => {
        this.statusHistory = history;
        // console.log('history');
        // console.log(history);
      },
      // error: (error) => {
      //   this.toastr.error('Failed to load status history');
      // },
    });
  }

  get isNewStatusSameAsCurrent(): boolean {
    return this.statusUpdateForm.get('newStatus')?.value == this.currentStatus;
  }

  onUpdateStatus() {
    if (this.statusUpdateForm.valid) {
      const { newStatus, comment } = this.statusUpdateForm.value;
      const numericStatus = Number(newStatus);

      this.companiesService.updateCompanyStatus(this.companyId, numericStatus, comment).subscribe({
        next: () => {
          this.sweetAlertService.success(
            this.en == 'en' ? 'Success!' : 'تم بنجاح!',
            this.en == 'en' ? 'Status updated successfully.' : 'تم تحديث الحالة بنجاح.',
            this.en == 'en' ? 'OK' : 'حسناً'
          );

          this.loadStatusHistory();
          this.loadCompanyData();
          // this.statusUpdateForm.patchValue({ comment: '' });
          this.statusUpdateForm.reset();
        },
        error: (error) => {
          this.toastr.error('Failed to update status');
        },
      });
    }
  }
}
