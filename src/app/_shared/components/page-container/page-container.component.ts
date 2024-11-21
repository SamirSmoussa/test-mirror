import { Component, Input, OnInit } from '@angular/core';
import { ILocalizedItem } from '../../_models/ILocalizedItem.interface';
import { ILink, IPreviousRoutes } from './IPreviousRoutes.interface';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-page-container',
  templateUrl: './page-container.component.html',
  styleUrls: ['./page-container.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class PageContainerComponent implements OnInit {
  @Input() language: string = $localize`:@@en:en`;
  @Input() isBodyOverlapped: boolean = false;
  @Input() previousRoutes: IPreviousRoutes[] = [];

  // ! Example of previous routes is [
  // !{ title: { en: 'Main Page', ar: ' الرئيسية' }, link: {route :'/home', fragment:'#section'} },
  // !];

  @Input() pageName!: ILocalizedItem;
  @Input() headerContent!: ILocalizedItem;
  constructor( private router: Router) {}
  ngOnInit(): void {}

  navigateTo(link:ILink) {
    this.router.navigate([link.path], { fragment: link.fragment });
  }
}
