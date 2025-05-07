// auto-location.component.ts

import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  OnDestroy,
  Output,
  PLATFORM_ID,
  Inject,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ILocationAddress } from '../../_models/IAddress.interface';
import { LeafletMapComponent } from '../leaflet-map/leaflet-map.component';

@Component({
  selector: 'app-auto-location',
  standalone: true,
  imports: [CommonModule, LeafletMapComponent],
  template: `
    <!-- auto-location.component.html -->

    <div class="location-container">
      <!-- Geolocation Status -->
      <div class="mb-4">
        <div
          class="flex items-center justify-between p-3 rounded-md"
          [ngClass]="{
            'bg-yellow-100': !locationCollected && !locationError,
            'bg-green-100': locationCollected,
            'bg-red-100': locationError
          }"
        >
          <div class="flex items-center">
            <span class="me-2">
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
                  ? continuousTracking
                    ? 'Continuously tracking your location'
                    : 'Location collected successfully'
                  : continuousTracking
                  ? 'يتم تتبع موقعك باستمرار'
                  : 'تم تحديد موقعك بنجاح'
                : en === 'en'
                ? 'Location access is required to submit this form'
                : 'إذن الموقع مطلوب لتقديم هذا النموذج'
            }}</span>
            <span *ngIf="locationError" class="text-red-700">{{
              locationErrorMessage
            }}</span>
          </div>
          <div class="flex items-center gap-2">
            <button
              *ngIf="!locationCollected && isBrowser"
              (click)="getLocation()"
              class="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
              [disabled]="isGettingLocation"
            >
              <span *ngIf="!isGettingLocation">
                {{
                  en === 'en'
                    ? 'Allow Location Access'
                    : 'السماح بإذن الوصول إلى الموقع'
                }}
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
      </div>

      <!-- Map with current location pin -->
      <div *ngIf="locationCollected" class="mb-4">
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

      <!-- Show location update info when continuous tracking is enabled -->
      <div
        *ngIf="continuousTracking && showLastUpdateTime && locationCollected"
        class="text-xs text-gray-600 mb-2 text-right"
      >
        <span>
          {{ en === 'en' ? 'Last updated: ' : 'آخر تحديث: ' }}
          {{ lastUpdateTime | date : 'medium' }}
        </span>
      </div>
    </div>
  `,
  styles: [
    `
      .location-container {
        width: 100%;
      }
    `,
  ],
})
export class AutoLocationComponent implements OnInit, OnDestroy {
  @Input() locationData: ILocationAddress | null = null;
  @Input() autoCollect = false;
  @Input() coordinatePrecision = 7;
  @Input() updateIntervalMs = 20000; // Default to update every 20 seconds

  @Output() locationCollectedChange = new EventEmitter<boolean>();
  @Output() locationDataChange = new EventEmitter<{
    lat: number;
    lng: number;
  }>();

  // Language
  en = $localize`:@@en:en`;

  // Status flags
  locationCollected = false;
  locationError = false;
  locationErrorMessage = '';
  isGettingLocation = false;
  isBrowser: boolean;

  // Continuous tracking - enabled by default
  continuousTracking = true;
  watchId: number | null = null;
  lastUpdateTime: Date | null = null;
  showLastUpdateTime = true;

  // Map properties
  mapData: any[] = [];
  center: [number, number] = [24.0, 45.0]; // Default Saudi Arabia center

  // Map functions
  iconSelector = () => 'red';
  isDraggable = () => false;

  // Geolocation options
  private geoOptions: PositionOptions = {
    enableHighAccuracy: true,
    timeout: 10000,
    maximumAge: 0,
  };

  // Continuous tracking options
  private watchOptions: PositionOptions = {
    enableHighAccuracy: true,
    timeout: 10000,
    maximumAge: 0,
  };

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    if (this.autoCollect && this.isBrowser) {
      // Slight delay to ensure component is fully initialized
      setTimeout(() => {
        this.getLocation();
        // Start continuous tracking automatically if browser supports it
        if (navigator.geolocation) {
          this.startContinuousTracking();
        }
      }, 500);
    }
  }

  ngOnDestroy(): void {
    // Clean up any location watchers when component is destroyed
    this.stopContinuousTracking();
  }

  /**
   * Popup template for the map marker
   */
  popupTemplate = () => `
    <div class="p-2 text-center">
      <div class="font-semibold text-lg mb-1 text-blue-main">
        ${this.en === 'en' ? 'Your Current Location' : 'موقعك الحالي'}
      </div>
    </div>
  `;

  /**
   * Public method to reset location state and re-trigger location collection
   */
  resetAndGetLocation(): void {
    // Stop continuous tracking if it's running
    this.stopContinuousTracking();

    // Reset state
    this.locationCollected = false;
    this.locationError = false;
    this.locationErrorMessage = '';
    this.isGettingLocation = false;
    this.mapData = [];
    this.lastUpdateTime = null;

    // Emit the reset state
    this.locationCollectedChange.emit(false);

    // Trigger location collection after a short delay
    setTimeout(() => {
      this.getLocation();
      // Restart continuous tracking
      if (navigator.geolocation) {
        this.startContinuousTracking();
      }
    }, 300);
  }

  /**
   * Start continuous location tracking
   */
  startContinuousTracking(): void {
    if (!this.isBrowser || !navigator.geolocation) {
      this.setError('Geolocation is not supported by this browser.');
      return;
    }

    // Stop any existing tracking first
    this.stopContinuousTracking();

    // Set flag and start watching position
    this.continuousTracking = true;

    this.watchId = navigator.geolocation.watchPosition(
      (position) => this.handleSuccess(position),
      (error) => this.handleError(error),
      this.watchOptions
    );

    console.log(
      'Started continuous location tracking with watchId:',
      this.watchId
    );
  }

  /**
   * Stop continuous location tracking
   */
  stopContinuousTracking(): void {
    if (this.watchId !== null && this.isBrowser && navigator.geolocation) {
      navigator.geolocation.clearWatch(this.watchId);
      console.log(
        'Stopped continuous location tracking with watchId:',
        this.watchId
      );
      this.watchId = null;
    }

    this.continuousTracking = false;
  }

  /**
   * Request user's geolocation
   */
  getLocation(): void {
    // Skip if not in browser or already getting location
    if (!this.isBrowser || this.isGettingLocation) {
      return;
    }

    // Check if geolocation is supported
    if (!navigator.geolocation) {
      this.setError('Geolocation is not supported by this browser.');
      return;
    }

    this.isGettingLocation = true;
    this.locationError = false;

    // Set a timeout in case geolocation hangs
    const timeoutId = setTimeout(() => {
      if (this.isGettingLocation) {
        this.isGettingLocation = false;
        this.setError('Location request timed out. Please try again.');
      }
    }, 15000);

    // Request position
    navigator.geolocation.getCurrentPosition(
      (position) => {
        clearTimeout(timeoutId);
        this.handleSuccess(position);
      },
      (error) => {
        clearTimeout(timeoutId);
        this.handleError(error);
      },
      this.geoOptions
    );
  }

  /**
   * Handle successful location retrieval
   */
  private handleSuccess(position: GeolocationPosition): void {
    this.isGettingLocation = false;

    // Format coordinates to specified precision
    const lat = this.formatCoordinate(position.coords.latitude);
    const lng = this.formatCoordinate(position.coords.longitude);

    // Update map data
    this.mapData = [
      {
        name: this.en === 'en' ? 'Your Current Location' : 'موقعك الحالي',
        coords: [lat, lng],
      },
    ];

    this.center = [lat, lng];
    this.locationCollected = true;
    this.lastUpdateTime = new Date();

    // Emit location data
    this.locationDataChange.emit({ lat, lng });
    this.locationCollectedChange.emit(true);
  }

  /**
   * Handle geolocation errors
   */
  private handleError(error: GeolocationPositionError): void {
    this.isGettingLocation = false;

    let message: string;
    switch (error.code) {
      case error.PERMISSION_DENIED:
        message =
          this.en === 'en'
            ? 'Location permission denied. Please allow location access in your browser settings.'
            : 'تم رفض إذن الموقع. يرجى السماح بالوصول إلى الموقع في إعدادات المتصفح.';
        break;
      case error.POSITION_UNAVAILABLE:
        message =
          this.en === 'en'
            ? 'Location information is unavailable. Please try again later.'
            : 'معلومات الموقع غير متوفرة. يرجى المحاولة مرة أخرى لاحقًا.';
        break;
      case error.TIMEOUT:
        message =
          this.en === 'en'
            ? 'Location request timed out. Please try again.'
            : 'انتهت مهلة طلب الموقع. يرجى المحاولة مرة أخرى.';
        break;
      default:
        message =
          this.en === 'en'
            ? 'An unknown error occurred while retrieving location.'
            : 'حدث خطأ غير معروف أثناء الحصول على الموقع.';
    }

    this.setError(message);

    // If we get an error during continuous tracking, try to restart it after a delay
    if (this.continuousTracking) {
      this.stopContinuousTracking();

      // Try to restart tracking after a 5-second delay
      setTimeout(() => {
        if (navigator.geolocation) {
          this.startContinuousTracking();
        }
      }, 20000);
    }
  }

  /**
   * Set error state with message
   */
  private setError(message: string): void {
    this.locationError = true;
    this.locationErrorMessage =
      this.en === 'en'
        ? message
        : message === 'Geolocation is not supported by this browser.'
        ? 'خدمة تحديد الموقع غير مدعومة في هذا المتصفح.'
        : message;
    this.locationCollected = false;
    this.locationCollectedChange.emit(false);
  }

  /**
   * Format coordinate to specified precision
   */
  private formatCoordinate(value: number): number {
    return Number(value.toFixed(this.coordinatePrecision));
  }
}
