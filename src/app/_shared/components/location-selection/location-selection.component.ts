import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { LeafletMapChooseComponent } from '../leaflet-map-choose/leaflet-map-choose.component';
import { IAddress, ILocation, ILocationAddress } from '../../_models/IAddress.interface';
import { MapService } from '../../_services/map.service';
import { SearchDropdown, SearchResult } from '../search-dropdown/search-dropdown.component';
import { catchError, EMPTY, forkJoin, map } from 'rxjs';

@Component({
  selector: 'app-location-selection',
  standalone: true,
  imports: [LeafletMapChooseComponent, SearchDropdown],
  templateUrl: './location-selection.component.html',
  styleUrl: './location-selection.component.scss',
})
export class LocationSelectionComponent implements OnInit {
  en = $localize`:@@en:en`;
  zoomLevel: number = 6;
  _selectedLocation: { lat: number; lng: number } | null = null;

  // map
  @Input()
  public set selectedLocation(v: { lat: number; lng: number } | null) {
    this._selectedLocation = v;
    this._selectedLocation && (this.zoomLevel = 14);
    // !this.locationData && this.getLocationData();
    !this.locationDataNew && this.getLocationDataNew();
  }
  locationData: ILocation | null = null;
  locationDataNew: ILocationAddress | null = null;

  showMap: boolean = false;

  @Output() selectedLocationChange: EventEmitter<ILocation> = new EventEmitter();
  @Output() selectedLocationChangeNew: EventEmitter<ILocationAddress> = new EventEmitter();
  @ViewChild(LeafletMapChooseComponent) leafletMap!: LeafletMapChooseComponent;

  constructor(private mapService: MapService) {}

  ngOnInit(): void {
    // this.searchLocation();
  }

  openMapModal() {
    this.showMap = true;
  }

  onMapClose() {
    this.showMap = false;
    this._selectedLocation = null;
  }

  onMarkerPositionChange(position: { lat: number; lng: number }) {
    this._selectedLocation = position;
  }

  onLocationChoose() {
    if (this._selectedLocation) {
      // this.getLocationData();

      this.getLocationDataNew();
    }

    this.onMapClose();
  }

  private formatCoordinate(coord: number): number {
    return Number(coord.toFixed(8));
  }
  getCurrentLocation() {
    this.leafletMap.getCurrentLocation();
  }
  // get location data
  // getLocationData() {
  //   let position = this._selectedLocation!;
  //   position &&
  //     this.mapService.getLocationDetails(position.lng, position.lat, this.en).then((res) => {
  //       this.locationData = {
  //         latitude: this.formatCoordinate(position.lat),
  //         longitude: this.formatCoordinate(position.lng),
  //         locationDisplayName: res.display_name,
  //         address: {
  //           ISO3166_2_lvl4: res.address.ISO3166_2_lvl4,
  //           city: res.address.city,
  //           country: res.address.country,
  //           country_code: res.address.country_code,
  //           postcode: res.address.postcode,
  //           province: res.address.province,
  //           road: res.address.road,
  //           state: res.address.state,
  //           suburb: res.address.suburb,
  //           neighbourhood: res.address.neighbourhood,
  //           municipality: res.address.municipality,
  //         },
  //       };
  //       this.selectedLocationChange.emit(this.locationData);
  //     });
  // }

  getLocationDataNew() {
    let position = this._selectedLocation!;

    if (position) {
      // Create observables for both language requests
      const enRequest$ = this.mapService.getLocationDetailsNew(position.lng, position.lat, 'en');

      const arRequest$ = this.mapService.getLocationDetailsNew(position.lng, position.lat, 'ar');

      // Combine both requests using forkJoin
      forkJoin({
        en: enRequest$,
        ar: arRequest$,
      })
        .pipe(
          map(({ en: enResponse, ar: arResponse }) => ({
            latitude: this.formatCoordinate(position.lat),
            longitude: this.formatCoordinate(position.lng),

            addressEn: {
              iSO3166_2_lvl4: enResponse.address['ISO3166-2-lvl4'],
              country_code: enResponse.address.country_code,
              postcode: enResponse.address.postcode,
              city: enResponse.address.city,
              country: enResponse.address.country,
              province: enResponse.address.province,
              road: enResponse.address.road,
              state: enResponse.address.state,
              suburb: enResponse.address.suburb,
              residential: enResponse.address.residential,
              municipality: enResponse.address.municipality,
              industrial: enResponse.address.industrial,
              neighbourhood: enResponse.address.neighbourhood,
              fullAddressText: enResponse.display_name,
            },

            addressAr: {
              iSO3166_2_lvl4: arResponse.address['ISO3166-2-lvl4'],
              country_code: arResponse.address.country_code,
              postcode: arResponse.address.postcode,
              city: arResponse.address.city,
              country: arResponse.address.country,
              province: arResponse.address.province,
              road: arResponse.address.road,
              state: arResponse.address.state,
              suburb: arResponse.address.suburb,
              residential: arResponse.address.residential,
              municipality: arResponse.address.municipality,
              industrial: arResponse.address.industrial,
              neighbourhood: arResponse.address.neighbourhood,
              fullAddressText: arResponse.display_name,
            },
          })),
          catchError((error) => {
            console.error('Error fetching location details:', error);
            return EMPTY; // or return an error notification using throwError()
          }),
        )
        .subscribe((locationData) => {
          this.locationDataNew = locationData;
          // console.log('locationDataNew', this.locationDataNew);

          this.selectedLocationChangeNew.emit(this.locationDataNew);
        });
    }
  }
  // { value: v.id, label: v.title[this.en] };
  searchResults: SearchResult[] = [];
  isLoading: boolean = false;
  searchLocation(text: string) {
    this.isLoading = true;
    // test
    this.mapService.searchLocation(text, this.en).then((res) => {
      this.searchResults = res.map((v: any) => {
        return { id: v.place_id, value: { lat: v.lat, lng: v.lon }, title: v.name };
      });
      this.isLoading = false;
    });
  }

  updateLocation(selectedLocation: any) {
    this._selectedLocation = { lat: +selectedLocation.value.lat, lng: +selectedLocation.value.lng };
    this.zoomLevel = 14;
    this.leafletMap.setView(this._selectedLocation, this.zoomLevel);
  }
}
