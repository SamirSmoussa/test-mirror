import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  PLATFORM_ID,
  Inject,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  IAddressNew,
  ILocationAddress,
} from '../../_models/IAddress.interface';
import { LeafletMapComponent } from '../leaflet-map/leaflet-map.component';

@Component({
  selector: 'app-auto-location',
  standalone: true,
  imports: [CommonModule, LeafletMapComponent],
  template: `
    <div class="location-container">
      <!-- Geolocation Status -->
      <div class="geolocation-status mb-4">
        <div
          class="flex items-center justify-between p-3 rounded-md"
          [ngClass]="{
            'bg-yellow-100': !locationCollected,
            'bg-green-100': locationCollected
          }"
        >
          <div class="flex items-center">
            <span class="mr-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
            </span>
            <span>{{
              locationCollected
                ? en === 'en'
                  ? 'Location collected successfully'
                  : 'تم جمع الموقع بنجاح'
                : en === 'en'
                ? 'Location access is required to submit this form'
                : 'إذن الموقع مطلوب لتقديم هذا النموذج'
            }}</span>
          </div>
          <button
            *ngIf="!locationCollected && isBrowser"
            (click)="getLocation()"
            class="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            {{ en === 'en' ? 'Allow Location' : 'السماح بالموقع' }}
          </button>
        </div>
      </div>

      <!-- Map with current location pin -->
      <div *ngIf="locationCollected" class="map-container mb-4">
        <app-leaflet-map
          [mapData]="mapData"
          [center]="center"
          [zoom]="16"
          [popupTemplate]="popupTemplate"
          [iconSelector]="iconSelector"
          [isDraggable]="isDraggable"
          [mapClass]="
            'h-[250px] w-full shadow-dashboard-card rounded ring-1 ring-blue-500 z-0'
          "
          mapId="user-current-location-map"
        >
        </app-leaflet-map>
      </div>
    </div>
  `,
  styles: [
    `
      .location-container {
        width: 100%;
      }
      .map-container {
        border-radius: 6px;
        overflow: hidden;
      }
    `,
  ],
})
export class AutoLocationComponent implements OnInit {
  @Input() locationData: ILocationAddress | null = null;
  @Output() locationCollectedChange = new EventEmitter<boolean>();
  @Output() locationDataChange = new EventEmitter<{
    lat: number;
    lng: number;
  }>();

  locationCollected = false;
  en = $localize`:@@en:en`;
  isBrowser: boolean;

  // Map related properties
  mapData: any[] = [];
  center: [number, number] = [24.0, 45.0]; // Default Saudi Arabia center

  iconSelector = (entry: any): string => {
    return 'red'; // Use red icon for current location
  };

  isDraggable = (entry: any): boolean => {
    return false;
  };

  popupTemplate = (entry: any) => {
    return `
      <div class="p-2 text-center">
        <div class="font-semibold text-lg mb-1 text-blue-main">
          ${this.en === 'en' ? 'Your Current Location' : 'موقعك الحالي'}
        </div>
      </div>
    `;
  };

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    // Only try to get location when in browser environment
    if (this.isBrowser) {
      this.getLocation();
    }
  }

  getLocation(): void {
    if (this.isBrowser && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          this.handleLocationSuccess(position);
        },
        (error) => {
          this.handleLocationError(error);
        },
        { enableHighAccuracy: true }
      );
    } else if (this.isBrowser) {
      console.error('Geolocation is not supported by this browser.');
    }
  }

  private handleLocationSuccess(position: GeolocationPosition): void {
    const lat = position.coords.latitude;
    const lng = position.coords.longitude;

    // Update map data
    this.mapData = [
      {
        name: this.en === 'en' ? 'Your Current Location' : 'موقعك الحالي',
        coords: [lat, lng],
      },
    ];

    this.center = [lat, lng];
    this.locationCollected = true;

    // Emit location data
    this.locationDataChange.emit({ lat, lng });
    this.locationCollectedChange.emit(true);
  }

  private handleLocationError(error: GeolocationPositionError): void {
    console.error('Error getting location:', error);

    let errorMessage = '';
    switch (error.code) {
      case error.PERMISSION_DENIED:
        errorMessage =
          this.en === 'en'
            ? 'Location permission denied. Please allow location access to submit this form.'
            : 'تم رفض إذن الموقع. يرجى السماح بالوصول إلى الموقع لتقديم هذا النموذج.';
        break;
      case error.POSITION_UNAVAILABLE:
        errorMessage =
          this.en === 'en'
            ? 'Location information is unavailable.'
            : 'معلومات الموقع غير متوفرة.';
        break;
      case error.TIMEOUT:
        errorMessage =
          this.en === 'en'
            ? 'Location request timed out.'
            : 'انتهت مهلة طلب الموقع.';
        break;
    }

    // Alert the user about the error - only in browser
    if (this.isBrowser) {
      alert(errorMessage);
    }

    this.locationCollected = false;
    this.locationCollectedChange.emit(false);
  }
}
