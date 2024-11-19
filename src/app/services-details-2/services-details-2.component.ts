import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { EServicesService } from '../_shared/EServices.service';
import { Title, Meta } from '@angular/platform-browser';
import { switchMap, tap } from 'rxjs/operators';
import { CommonModule, isPlatformBrowser, isPlatformServer } from '@angular/common';
import { TransferState, makeStateKey } from '@angular/platform-browser';

const SERVICE_KEY = makeStateKey<any>('service');

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule],
  selector: 'app-services-details-2',
  styleUrls: ['./services-details-2.component.scss'],
  template: `
    <br />
    <br />
    <br />
    <br />
    <br />
    <div *ngIf="service">
      <h1>{{ service.serviceTitle }}</h1>
      <img class="w-10" [src]="service.imgSrc" [alt]="service.serviceTitle" />
      <p>{{ service.serviceDescription }}</p>
      <p>Category: {{ service.category }}</p>
      <p>Type: {{ service.serviceType }}</p>
      <p>Beneficiaries: {{ service.beneficiaries }}</p>
      <p>Application Method: {{ service.applicationMethod }}</p>
      <p>Duration: {{ service.duration }}</p>
      <p>Concerned Parties: {{ service.concernedParties }}</p>
      <p>Contact: {{ service.contactEmail }} | {{ service.contactNumber }}</p>
      <a [href]="service.serviceLink">Service Link</a>

      <h2>Requirements</h2>
      <ul>
        <li *ngFor="let req of service.requirements">{{ req.requirement }}</li>
      </ul>

      <h2>Policies</h2>
      <ul>
        <li *ngFor="let policy of service.policies">{{ policy.policy }}</li>
      </ul>
    </div>
  `,
})
export class ServicesDetails2Component implements OnInit {
  service: any;

  constructor(
    private route: ActivatedRoute,
    private apiService: EServicesService,
    private titleService: Title,
    private metaService: Meta,
    private transferState: TransferState,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    this.route.paramMap
      .pipe(
        switchMap((params) => {
          const slug = params.get('slug');
          if (this.transferState.hasKey(SERVICE_KEY)) {
            // If the state is available (on client), use it
            return [this.transferState.get<any>(SERVICE_KEY, null)];
          } else {
            // Otherwise, fetch the data
            return this.apiService.getEserviceBySlug(slug!).pipe(
              tap((service) => {
                if (isPlatformServer(this.platformId)) {
                  // If on server, store the fetched data in transfer state
                  this.transferState.set(SERVICE_KEY, service);
                }
              })
            );
          }
        })
      )
      .subscribe(
        (service: any) => {
          this.service = service;
          this.updateMetadata();
        },
        (error) => {
          console.error('Error fetching service:', error);
          // Handle error (e.g., redirect to 404 page)
        }
      );
  }

  private updateMetadata(): void {
    if (this.service) {
      this.titleService.setTitle(this.service.serviceTitle);
      this.metaService.updateTag({
        name: 'description',
        content: this.service.serviceDescription,
      });
      // Add more meta tags as needed
    }
  }
}
