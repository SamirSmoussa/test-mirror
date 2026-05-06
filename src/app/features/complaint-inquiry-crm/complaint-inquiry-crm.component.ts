import { Component } from '@angular/core';
import { IPreviousRoutes } from '../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';
import { ILocalizedItem } from '../../_shared/_models/ILocalizedItem.interface';
import { DgaPageContainerComponent } from '../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { DgaLoaderComponent } from '../../_shared/dga-components/dga-loader/dga-loader.component';
import { TextInputModernComponent2 } from '../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { DgaButtonComponent } from '../../_shared/dga-components/dga-button/dga-button.component';
import { RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-complaint-inquiry-crm',
  standalone: true,
  imports: [DgaPageContainerComponent, DgaLoaderComponent, TextInputModernComponent2, DgaButtonComponent, RouterModule, FormsModule, ReactiveFormsModule],
  templateUrl: './complaint-inquiry-crm.component.html',
  styleUrl: './complaint-inquiry-crm.component.scss'
})
export class ComplaintInquiryCrmComponent {
  en = $localize`:@@en:en`;
  language: string = $localize`:@@en:en`;
  isLoading: boolean = false;
  showLogo = false;
  apiError: string | null = null;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Services', ar: 'الخدمات الإلكترونية' },
      link: { path: '/services' },
    },
  ];

  pageName: ILocalizedItem = {
    en: 'Complaint inquiry service',
    ar: 'خدمة الاستعلام عن الشكوى',
  };

  headerContent: ILocalizedItem = {
    en: 'This platform allows all beneficiaries to inquire about the status and details of their water and sewage complaints.',
    ar: 'تتيح هذه المنصة للمستفيدين الاستعلام عن حالة وتفاصيل شكاوى المياه والصرف الصحي الخاصة بهم.',
  };

  inquiryForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient
  ) {
    this.inquiryForm = this.fb.group({
      complaintId: ['', Validators.required],
      nationalId: ['', Validators.required],
    });
  }

  onQueryComplaintIdNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    this.inquiryForm.get('complaintId')?.setValue(input.value);
  }

  onQuerynationalIdNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.inquiryForm.get('nationalId')?.setValue(input.value);
  }

  complaints: any[] = [
    {
      complaintId: '123',
      nationalId: '123456789',
      subject: 'Subject 1',
      region: 'Region 1',
      authority: 'Authority 1',
      status: 'Status 1',
      response: 'Response 1',
      // attachments: ['Attachment 1', 'Attachment 2'],
    },
    {
      complaintId: '124',
      nationalId: '123456789',
      subject: 'Subject 2',
      region: 'Region 2',
      authority: 'Authority 2',
      status: 'Status 2',
      response: 'Response 2',
      // attachments: ['Attachment 2', 'Attachment 3'],
    },
    {
      complaintId: '125',
      nationalId: '123456789',
      subject: 'Subject 3',
      region: 'Region 3',
      authority: 'Authority 3',
      status: 'Status 3',
      response: 'Response 3',
      // attachments: ['Attachment 3', 'Attachment 4'],
    },
  ];

  inquiryComplaint() {
    if (this.inquiryForm.invalid) {
      this.inquiryForm.markAllAsTouched();
      return;
    }

    const complaintId = this.inquiryForm.get('complaintId')?.value;
    const nationalId = this.inquiryForm.get('nationalId')?.value;

    this.isLoading = true;
    this.apiError = null;

    this.http.post<any>('https://swacrmportal-sit-be.swa.gov.sa/api/complaint/search', {
      caseTypeId: "3",
      ticketId: complaintId,
      nationalId: nationalId
    }).subscribe({
      next: (res) => {
        this.isLoading = false;

        this.complaints = Array.isArray(res) ? res : res.data || [];

      },
      error: (err) => {
        this.isLoading = false;
        console.error(err);
        this.apiError = 'حدث خطأ أثناء جلب البيانات';
      }
    });
  }

}
