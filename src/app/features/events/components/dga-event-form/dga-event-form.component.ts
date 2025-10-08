import { CommonModule } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Component, Inject, PLATFORM_ID } from "@angular/core";
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators } from "@angular/forms";
import { Title } from "@angular/platform-browser";
import { RouterModule, ActivatedRoute } from "@angular/router";
import { Router } from "@angular/router";
import { CheckboxInputComponent } from "../../../../_shared/_forms/checkbox-input/checkbox-input.component";
import { DropdownInputComponent } from "../../../../_shared/_forms/dropdown-input/dropdown-input.component";
import { FileDropzoneComponent } from "../../../../_shared/_forms/file-dropzone/file-dropzone.component";
import { TextInputModernComponent2 } from "../../../../_shared/_forms/text-input-modern2/text-input-modern.component2";
import { countries } from "../../../../_shared/_models/countries-list";
import { AcademicQualification, WaterResearchDTO } from "../../../../_shared/_models/event.interface";
import { ILocalizedItem } from "../../../../_shared/_models/ILocalizedItem.interface";
import { EventService } from "../../../../_shared/_services/event-service.service";
import { MetaTagsService } from "../../../../_shared/_services/meta-tags.service";
import { SweetAlertService } from "../../../../_shared/_services/sweet-alert.service";
import { IPreviousRoutes } from "../../../../_shared/components/page-container/IPreviousRoutes.interface";
import { DgaPageContainerComponent } from "../../../../_shared/dga-components/dga-page-container/dga-page-container.component";
import { UrlService } from "../../../../core/services/url.service";
import { OpenDataService } from "../../../open-data/services/opendata.service";

@Component({
  selector: 'app-dga-event-form',
  templateUrl: './dga-event-form.component.html',
  styleUrls: ['./dga-event-form.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent, TextInputModernComponent2, DropdownInputComponent, FileDropzoneComponent, CheckboxInputComponent, FormsModule, ReactiveFormsModule]
})
export class DgaEventFormComponent {
  isBrowser?: boolean;
  showLogo = true;
  //eventForm: FormGroup;
  en: string = $localize`:@@en:en`;
  dataAccuracyChecked: boolean = false;
  isSending: boolean = false;
  FieldsOfInterest = [
    {
      id: 0,
      title: {
        en: 'Sustainability and Advanced Materials',
        ar: 'الاستدامة والمواد المتقدمة',
      },
    },
    {
      id: 1,
      title: {
        en: 'Renewable and Clean Energy',
        ar: 'الطاقة المتجددة والنظيفة',
      },
    },
    {
      id: 2,
      title: { en: 'Process Innovation', ar: 'ابتكار العمليات' },
    },
    {
      id: 3,
      title: { en: 'Circular Economy', ar: 'الاقتصاد الدائري' },
    },
  ];


  countriesList = countries;

  isBodyOverlapped: boolean = true;

   //iframeLang: string = this.en === 'en' ? 'https://lookerstudio.google.com/embed/reporting/6e42682a-61f2-4b87-9bc3-6ed01a83e228/page/p_3x4pwxdwwd' : 'https://yahoo.com'


  
}
