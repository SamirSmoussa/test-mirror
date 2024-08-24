import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { DummyService } from '../../_shared/_services/dummy.service';
import { isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-service-details',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './service-details.component.html',
  styleUrl: './service-details.component.scss',
})

export class ServiceDetailsComponent {
  service: any;
  steps: any = [
    '1. Visit the e-services website and log in, select the establishment, then choose the service (transfer worker service with border number).',
    '2. Enter the establishment number and the border number for the expatriate, then click (Add). After adding all the workers to issue temporary licenses, click (Submit).',
    '3. A confirmation message will appear if the expatriate is affiliated with the establishment, or an authorization from the Ministry.',
  ];
  selectedTab = 'Description';

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private eService: DummyService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.getSingleService();
  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
    }
  }

  getSingleService() {
    const id = this.route.snapshot.paramMap.get('id');
    this.eService.getEservice().subscribe(
      (data: any) => {
        this.service = data.find((s: any) => s.id === id);
      },
      (error) => {
        console.log('Error fetching service details:', error);
      }
    );
  }

  navigateToServiceDetails() {
    this.router.navigate(['auth/login']);
  }

  selectTab(tab: string) {
    this.selectedTab = tab;
  }
}
