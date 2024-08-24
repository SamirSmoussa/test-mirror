import { CommonModule } from '@angular/common';
import { Component, inject, makeStateKey, PLATFORM_ID, TransferState } from '@angular/core';
import { SafeUrl, DomSanitizer } from '@angular/platform-browser';
import { FileService } from '../../_shared/_services/file.service';

// const dataKey = makeStateKey<{ data: string }>("data")


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  registerMode = false;
  users: any;
  en = $localize`:@@en:en`;


}
