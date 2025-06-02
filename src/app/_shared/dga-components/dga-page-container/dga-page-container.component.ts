import { Component, Input, OnInit } from '@angular/core';
import { ILocalizedItem } from '../../_models/ILocalizedItem.interface';
import { ILink, IPreviousRoutes } from './IPreviousRoutes.interface';
import { Router, RouterModule } from '@angular/router';
import { NgxPaginationModule } from 'ngx-pagination';
import { RatingComponent } from '../../components/rating/rating.component';
import { DgaCardOpenDataComponent } from '../dga-card-open-data/dga-card-open-data.component';
import { CommonModule } from '@angular/common';
import { DgaBreadcrumbComponent } from '../dga-breadcrumb/dga-breadcrumb.component';
import { IconsBoxComponent } from '../components-list/icons-box/icons-box.component';
import { PaginationComponent } from '../components-list/pagination/pagination.component';
import { ReusableHeaderBreadcrumbComponent } from '../components-list/reusable-header-breadcrumb/reusable-header-breadcrumb.component';

@Component({
  standalone: true,
  selector: 'app-dga-page-container',
  templateUrl: './dga-page-container.component.html',
  styleUrls: ['./dga-page-container.component.scss'],
  imports: [
    CommonModule, RouterModule, NgxPaginationModule, RatingComponent, DgaCardOpenDataComponent, IconsBoxComponent, DgaPageContainerComponent, ReusableHeaderBreadcrumbComponent, PaginationComponent, DgaBreadcrumbComponent],
})
export class DgaPageContainerComponent implements OnInit {
  @Input() language: string = $localize`:@@en:en`;
  @Input() isBodyOverlapped: boolean = false;
  @Input() previousRoutes: IPreviousRoutes[] = [];


  @Input() pageName!: ILocalizedItem;
  @Input() headerContent!: ILocalizedItem;
  @Input() buttonContent!: ILocalizedItem;
  @Input() link = '';
  @Input() inlineLinks = '';
  @Input() inlineContent!: ILocalizedItem;

  constructor(private router: Router) { }
  ngOnInit(): void { }
  en = $localize`:@@en:en`;

  navigateTo(link: ILink) {
    this.router.navigate([link.path], { fragment: link.fragment });
  }
}
