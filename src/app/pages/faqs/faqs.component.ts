import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DummyService } from '../../_shared/_services/dummy.service';

@Component({
  selector: 'app-faqs',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './faqs.component.html',
  styleUrl: './faqs.component.scss',
})
export class FAQsComponent {
  faqs: any;
  constructor(private service: DummyService) {}

  ngOnInit(): void {
    this.loadInitialData();
  }

  loadInitialData() {
    this.service.getFaqsData().subscribe((data: any) => {
      this.faqs = data;
    });
  }
  en = $localize`:@@en:en`;

  toggleAccordion(id: any) {
    const content = document.getElementById(id + '-content');
    const icon = document.getElementById(id + '-icon');
    if (content && icon) {
      if (content.classList.contains('hidden')) {
        content.classList.remove('hidden');
        icon.classList.add('rotate-90');
      } else {
        content.classList.add('hidden');
        icon.classList.remove('rotate-90');
      }
    }
  }
}
