import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { DgaLoaderComponent } from "../../_shared/dga-components/dga-loader/dga-loader.component";
import { DgaPageContainerComponent } from "../../_shared/dga-components/dga-page-container/dga-page-container.component";
import { TextInputModernComponent2 } from "../../_shared/_forms/text-input-modern2/text-input-modern.component2";
import { DgaButtonComponent } from "../../_shared/dga-components/dga-button/dga-button.component";
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CheckboxInputComponent } from '../../_shared/_forms/checkbox-input/checkbox-input.component';
import { DropdownInputComponent } from '../../_shared/_forms/dropdown-input/dropdown-input.component';
import { FileDropzoneComponent } from '../../_shared/_forms/file-dropzone/file-dropzone.component';
import { IPreviousRoutes } from '../../_shared/components/page-container/IPreviousRoutes.interface';
import { ILocalizedItem } from '../../_shared/_models/ILocalizedItem.interface';
import { EscalationsService } from '../complaint-v2/services/escalations.service';
import { NafathService } from '../../_shared/_services/nafath.service';
import { finalize, take } from 'rxjs';
import { SweetAlertService } from '../../_shared/_services/sweet-alert.service';
import { ElmComplaintEscalationService } from '../../_shared/_services/elm-complaint-escalation.service';

@Component({
  selector: 'app-elm-complaint-inquiry',
  standalone: true,
  imports: [
    DgaLoaderComponent,
    DgaPageContainerComponent,
    TextInputModernComponent2,
    DgaButtonComponent,
    CommonModule,
    RouterModule,
    DgaPageContainerComponent,
    TextInputModernComponent2,
    FormsModule,
    ReactiveFormsModule,
    DgaButtonComponent
  ],
  templateUrl: './elm-complaint-inquiry.component.html',
  styleUrl: './elm-complaint-inquiry.component.scss'
})

export class ElmComplaintInquiryComponent implements OnInit {

  language = $localize`:@@en:en`;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Services', ar: 'الخدمات الإلكترونية' },
      link: { path: '/services' },
    },
  ];

  pageName: ILocalizedItem = {
    ar: 'خدمة الاستعلام عن الشكوى',
    en: 'Complaint Inquiry Service',
  };

  inquiryForm: FormGroup;
  form: FormGroup;
  isSending: boolean = false;
  showLogo = false;
  complaint: any | null = null;
  statuses: any[] = [];

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private fb: FormBuilder,
    private escalationsService: ElmComplaintEscalationService,
    private nafathService: NafathService,
    private sweetAlertService: SweetAlertService
  ) {

    this.form = this.fb.group({
      ticketNo: [''],
      mobileNo: [''],
      englishServiceName: [''],
      arabicServiceName: [''],
      finalSolution: [null],
      arStatus: [''],
      enStatus: [''],
      isClosed: [false],
      closingDate: [''],
      closeTime: [null],
      closedByName: [null],
      lastUpdatedDate: [''],
      updateTime: [null],
      updatedBy: [null],
      createdDate: [''],
      createdTime: [null],
      createdBy: [null]
    });

    this.inquiryForm = this.fb.group({
      mobileNumber: ['', [Validators.required]],
      beneficiaryId: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.statuses = this.escalationsService.status;
  }

  inquiryComplaint() {
    if (this.inquiryForm.invalid) return;
    this.isSending = true;
    let query = {
      ...this.inquiryForm.value,
    };

    this.showLogo = true;
    this.nafathService
      .startNafathAuthentication(query.beneficiaryId)
      .pipe(take(1))
      .subscribe({

        next: (res) => {
          if (res === 'COMPLETED') {
            this.escalationsService
              .getByIdAndPhone(query.mobileNumber, query.beneficiaryId)
              .pipe(
                finalize(() => {
                  this.showLogo = false;
                  this.isSending = false;
                })
              )
              .subscribe({
                next: (res) => {
                  console.log('API Response:', res);
                  this.showLogo = false;

                  // Transform the response to match template expectations
                  this.complaint = {
                    data: res.complaints || []  // Map "complaints" to "data"
                  };

                  this.form.patchValue(this.complaint);
                },
                error: (err) => {
                  this.showLogo = false;
                  this.isSending = false;
                  this.complaint = null;
                  this.sweetAlertService.error(
                    this.language === 'en' ? 'Error' : 'هنالك خطأ ',
                    this.language === 'en'
                      ? 'There is no complaint request'
                      : 'لا يوجد طلب شكوى',

                    this.language === 'en' ? 'Ok' : 'موافق'
                  );
                },
              });
          }
          this.showLogo = false;
          this.isSending = false;


        },
        error: (error) => {
          this.isSending = false;
          this.showLogo = false;
          this.sweetAlertService.error(
            this.language === 'en' ? 'Error' : 'هنالك خطاء',
            this.language === 'en'
              ? 'There is no complaint request'
              : 'لا يوجد طلب شكوى',
            this.language === 'en' ? 'Ok' : 'موافق'
          );
        }
      })
  }

  onQueryIdNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.inquiryForm.get('beneficiaryId')?.setValue(input.value);
  }

  onQueryComplaintIdNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.inquiryForm.get('mobileNumber')?.setValue(input.value);
  }

}
