import { Component, Input } from '@angular/core';
import { ILocalizedItem } from '../../_models/ILocalizedItem.interface';
import { ILink, IPreviousRoutes } from '../dga-page-container/IPreviousRoutes.interface';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dga-breadcrumb',
  templateUrl: './dga-breadcrumb.component.html',
  styleUrls: ['./dga-breadcrumb.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class DgaBreadcrumbComponent {
  @Input() previousRoutes: IPreviousRoutes[] = [];
  @Input() pageName!: ILocalizedItem;
  @Input() language: string = $localize`:@@en:en`;
  @Input() textColor = 'text-white';
  @Input() noLink = "text-[#c0c3c7]";

  constructor(private router: Router) { }


  navigateTo(link: ILink) {
    this.router.navigate([link.path], { fragment: link.fragment });
  }

  ngOnInit(): void {
  }



}
