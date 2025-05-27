import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, EventEmitter, Inject, Input, Output, PLATFORM_ID } from '@angular/core';
import { ILocationAddress } from '../../../../_shared/_models/IAddress.interface';

@Component({
  selector: 'app-auto-location',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- auto-location.component.html -->

    <div class="location-container">
      <!-- Geolocation Status -->
      <div class="mb-4">
        <div
          class="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 sm:p-5 rounded-2xl border transition-all duration-300 backdrop-blur-sm touch-none"
          [ngClass]="{
            'bg-amber-500/10 border-amber-500/30 shadow-lg shadow-amber-500/10': !locationCollected && !locationError,
            'bg-emerald-500/10 border-emerald-500/30 shadow-lg shadow-emerald-500/10': locationCollected,
            'bg-red-500/10 border-red-500/30 shadow-lg shadow-red-500/10': locationError
          }"
        >
          <div class="flex items-start sm:items-center space-x-3 mb-4 sm:mb-0">
            <div class="relative flex-shrink-0">
              <div
                class="p-3 sm:p-2 rounded-xl sm:rounded-lg transition-all duration-300"
                [ngClass]="{
                  'bg-amber-500/20 text-amber-400': !locationCollected && !locationError,
                  'bg-emerald-500/20 text-emerald-400': locationCollected,
                  'bg-red-500/20 text-red-400': locationError
                }"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  class="sm:w-5 sm:h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  [class.animate-pulse]="isGettingLocation"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <div
                *ngIf="locationCollected"
                class="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full animate-ping"
              ></div>
            </div>

            <div class="flex flex-col flex-1 min-w-0">
              <span
                *ngIf="!locationError"
                class="text-gray-200 font-semibold text-sm leading-tight break-words"
                [ngClass]="{
                  'text-emerald-300': locationCollected,
                  'text-amber-300': !locationCollected
                }"
              >
                {{
                  locationCollected
                    ? en === 'en'
                      ? 'Location tracking enabled'
                      : 'تم تمكين تتبع الموقع'
                    : en === 'en'
                    ? 'Location access required'
                    : 'إذن الموقع مطلوب'
                }}
              </span>
              <div class="flex flex-col gap-1 mt-1">
                <span
                  *ngIf="locationCollected"
                  class="text-xs text-gray-400"
                >
                  {{ en === 'en' ? 'Updates every 20 seconds' : 'يتم التحديث كل 20 ثانية' }}
                </span>
                <div
                  *ngIf="locationCollected && showLastUpdateTime"
                  class="flex items-center space-x-1 text-xs text-gray-500"
                >
                  <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="opacity-60">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12,6 12,12 16,14"></polyline>
                  </svg>
                  <span>
                    {{ en === 'en' ? 'Last updated:' : 'آخر تحديث:' }}
                    <span class="text-gray-400 font-medium">
                      {{ lastUpdateTime | date : (en === 'en' ? 'short' : 'medium') }}
                    </span>
                  </span>
                </div>
              </div>
              <span
                *ngIf="locationError"
                class="text-red-300 font-semibold text-sm leading-tight break-words"
              >
                {{ locationErrorMessage }}
              </span>
            </div>
          </div>

          <div class="flex items-center justify-center sm:justify-end">
            <button
              *ngIf="!locationCollected && isBrowser"
              (click)="getLocation()"
              class="relative w-full sm:w-auto px-6 py-3 sm:px-4 sm:py-2 text-base sm:text-sm font-semibold text-white rounded-xl sm:rounded-lg transition-all duration-300 overflow-hidden group touch-manipulation"
              [class]="isGettingLocation
                ? 'bg-blue-600/50 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 hover:shadow-xl hover:shadow-blue-500/30 active:scale-95 active:duration-75'"
              [disabled]="isGettingLocation"
            >
              <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              <span class="relative flex items-center justify-center space-x-2">
                <svg
                  *ngIf="isGettingLocation"
                  class="w-5 h-5 sm:w-4 sm:h-4 animate-spin"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span class="whitespace-nowrap">
                  {{
                    isGettingLocation
                      ? en === 'en'
                        ? 'Getting Location...'
                        : 'جاري الحصول على الموقع...'
                      : en === 'en'
                      ? 'Allow Access'
                      : 'السماح بالوصول'
                  }}
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>

      <!-- Remove separate last updated section since it's now in the green box -->
      <!-- The last updated info is now integrated within the main status box -->
    </div>
  `,
  styles: [
    `
      .location-container {
        width: 100%;
      }

      @keyframes shimmer {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(100%); }
      }

      .animate-shimmer {
        animation: shimmer 2s infinite;
      }
    `,
  ],

})
export class AutoLocationComponent {

  @Input() locationData: ILocationAddress | null = null;
  @Input() autoCollect = false;
  @Input() coordinatePrecision = 7;
  @Input() updateIntervalMs = 20000; // Update every 20 seconds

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

  // Update tracking
  private updateIntervalId: any = null;
  lastUpdateTime: Date | null = null;
  showLastUpdateTime = true;

  // Map properties
  mapData: any[] = [];
  center: [number, number] = [24.0, 45.0]; // Default Saudi Arabia center

  // Map functions
  iconSelector = () => 'red';
  isDraggable = () => false;

  // Geolocation options with battery optimization
  private geoOptions: PositionOptions = {
    enableHighAccuracy: true,
    timeout: 15000,
    maximumAge: 10000, // Allow cached positions up to 10 seconds old
    // maximumAge: 0, // Don't use cached location for more accurate updates
  };

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    if (this.autoCollect && this.isBrowser) {
      // Slight delay to ensure component is fully initialized
      setTimeout(() => {
        this.getLocation();
        this.startPeriodicUpdates();
      }, 500);
    }
  }

  ngOnDestroy(): void {
    // Clean up interval when component is destroyed
    this.stopPeriodicUpdates();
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
    // Stop updates if they're running
    this.stopPeriodicUpdates();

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
      this.startPeriodicUpdates();
    }, 300);
  }

  /**
   * Start periodic location updates using setInterval
   */
  private startPeriodicUpdates(): void {
    // Clean up any existing interval first
    this.stopPeriodicUpdates();

    // Set up new interval for location updates
    this.updateIntervalId = setInterval(() => {
      console.log('Getting periodic location update...');
      this.getLocation();
    }, this.updateIntervalMs);

    console.log(
      `Started periodic location updates every ${this.updateIntervalMs / 1000
      } seconds`
    );
  }

  /**
   * Stop periodic location updates
   */
  private stopPeriodicUpdates(): void {
    if (this.updateIntervalId !== null) {
      clearInterval(this.updateIntervalId);
      this.updateIntervalId = null;
      console.log('Stopped periodic location updates');
    }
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
    }, 16000); // Slightly longer than the geoOptions timeout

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

    // Emit location data for parent component to process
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
        // Stop updates if permission denied
        this.stopPeriodicUpdates();
        break;
      case error.POSITION_UNAVAILABLE:
        message =
          this.en === 'en'
            ? 'Location information is unavailable. Please try again later.'
            : 'معلومات الموقع غير متوفرة. يرجى المحاولة مرة أخرى لاحقًا.';
        // Continue updates - might be temporary
        break;
      case error.TIMEOUT:
        message =
          this.en === 'en'
            ? 'Location request timed out. Please try again.'
            : 'انتهت مهلة طلب الموقع. يرجى المحاولة مرة أخرى.';
        // Continue updates - might be temporary
        break;
      default:
        message =
          this.en === 'en'
            ? 'An unknown error occurred while retrieving location.'
            : 'حدث خطأ غير معروف أثناء الحصول على الموقع.';
        // Continue updates - might be temporary
        break;
    }

    this.setError(message);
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