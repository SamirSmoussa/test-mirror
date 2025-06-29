import {
  Component,
  ElementRef,
  HostListener,
  Inject,
  OnInit,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { UrlService } from '../../../../core/services/url.service';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { ICardWithContent } from '../../../../_shared/_models/ICard.interface';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';
import { NewsItem, NewsService } from '../../../news/services/news.service';
import { EventPopupComponent } from "../../../../_shared/dga-components/event-popup/event-popup.component";
import { DgaButtonComponent } from "../../../../_shared/dga-components/dga-button/dga-button.component";
import { DgaCardInfoComponent } from "../../../../_shared/dga-components/dga-card-info/dga-card-info.component";
import { DgaLatestNewsComponent } from "../../../news/components/dga-latest-news/dga-latest-news.component";
import { EventSectionComponent } from "../../../../_shared/dga-components/event-section/event-section.component";
import { DgaSlideServicesComponent } from "../../../../_shared/dga-components/dga-slide-services/dga-slide-services.component";

@Component({
  selector: 'app-dga-home',
  templateUrl: './dga-home.component.html',
  styleUrls: ['./dga-home.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, EventPopupComponent, DgaButtonComponent, DgaCardInfoComponent, DgaLatestNewsComponent, EventSectionComponent, DgaSlideServicesComponent]
})
export class DgaHomeComponent implements OnInit {
  ngOnInit(): void {
  }
  

}
