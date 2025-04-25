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
            'bg-green-100': locationCollected,
            'bg-red-100': locationError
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
            <span *ngIf="!locationError">{{
              locationCollected
                ? en === 'en'
                  ? 'Location collected successfully'
                  : 'تم جمع الموقع بنجاح'
                : en === 'en'
                ? 'Location access is required to submit this form'
                : 'إذن الموقع مطلوب لتقديم هذا النموذج'
            }}</span>
            <span *ngIf="locationError" class="text-red-700">{{
              locationErrorMessage
            }}</span>
          </div>
          <button
            *ngIf="!locationCollected && isBrowser"
            (click)="getLocation()"
            class="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
            [disabled]="isGettingLocation"
          >
            <span *ngIf="!isGettingLocation">
              {{ en === 'en' ? 'Allow Location' : 'السماح بالموقع' }}
            </span>
            <span *ngIf="isGettingLocation">
              {{
                en === 'en'
                  ? 'Getting Location...'
                  : 'جاري الحصول على الموقع...'
              }}
            </span>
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
  locationError = false;
  locationErrorMessage = '';
  isGettingLocation = false;
  en = $localize`:@@en:en`;
  isBrowser: boolean;

  // Geolocation options with better defaults
  geoOptions: PositionOptions = {
    enableHighAccuracy: true,
    timeout: 10000, // 10 second timeout
    maximumAge: 0, // Don't use cached position
  };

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
    // Don't automatically request on init - better to wait for user interaction
    // This prevents premature permission dialogs that users might dismiss
  }

  getLocation(): void {
    // Reset any previous errors
    this.locationError = false;
    this.locationErrorMessage = '';

    if (!this.isBrowser) {
      console.error('Not in browser environment, cannot access geolocation');
      return;
    }

    if (!navigator.geolocation) {
      this.locationError = true;
      this.locationErrorMessage =
        this.en === 'en'
          ? 'Geolocation is not supported by this browser.'
          : 'خدمة تحديد الموقع غير مدعومة في هذا المتصفح.';
      return;
    }

    this.isGettingLocation = true;

    // Use a more reliable approach with a timeout
    const timeoutId = setTimeout(() => {
      this.isGettingLocation = false;
      this.locationError = true;
      this.locationErrorMessage =
        this.en === 'en'
          ? 'Location request timed out. Please try again.'
          : 'انتهت مهلة طلب الموقع. يرجى المحاولة مرة أخرى.';
    }, 15000); // 15 seconds timeout as a fallback

    navigator.geolocation.getCurrentPosition(
      (position) => {
        clearTimeout(timeoutId);
        this.isGettingLocation = false;
        this.handleLocationSuccess(position);
      },
      (error) => {
        clearTimeout(timeoutId);
        this.isGettingLocation = false;
        this.handleLocationError(error);
      },
      this.geoOptions
    );
  }

  private handleLocationSuccess(position: GeolocationPosition): void {
    const lat = position.coords.latitude;
    const lng = position.coords.longitude;

    // Log for debugging
    console.log(`Location retrieved: ${lat}, ${lng}`);

    // Update map data
    this.mapData = [
      {
        name: this.en === 'en' ? 'Your Current Location' : 'موقعك الحالي',
        coords: [lat, lng],
      },
    ];

    this.center = [lat, lng];
    this.locationCollected = true;
    this.locationError = false;

    // Emit location data
    this.locationDataChange.emit({ lat, lng });
    this.locationCollectedChange.emit(true);
  }

  private handleLocationError(error: GeolocationPositionError): void {
    console.error('Error getting location:', error);
    this.locationError = true;

    switch (error.code) {
      case error.PERMISSION_DENIED:
        this.locationErrorMessage =
          this.en === 'en'
            ? 'Location permission denied. Please allow location access in your browser settings.'
            : 'تم رفض إذن الموقع. يرجى السماح بالوصول إلى الموقع في إعدادات المتصفح.';
        break;
      case error.POSITION_UNAVAILABLE:
        this.locationErrorMessage =
          this.en === 'en'
            ? 'Location information is unavailable. Please try again later.'
            : 'معلومات الموقع غير متوفرة. يرجى المحاولة مرة أخرى لاحقًا.';
        break;
      case error.TIMEOUT:
        this.locationErrorMessage =
          this.en === 'en'
            ? 'Location request timed out. Please try again.'
            : 'انتهت مهلة طلب الموقع. يرجى المحاولة مرة أخرى.';
        break;
      default:
        this.locationErrorMessage =
          this.en === 'en'
            ? 'An unknown error occurred while retrieving location.'
            : 'حدث خطأ غير معروف أثناء الحصول على الموقع.';
    }

    this.locationCollected = false;
    this.locationCollectedChange.emit(false);
  }
}
