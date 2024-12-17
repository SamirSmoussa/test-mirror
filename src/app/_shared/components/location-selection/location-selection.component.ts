import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { LeafletMapChooseComponent } from '../leaflet-map-choose/leaflet-map-choose.component';
import { IAddress, ILocation } from '../../_models/IAddress.interface';
import { MapService } from '../../_services/map.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-location-selection',
  standalone: true,
  imports: [LeafletMapChooseComponent, CommonModule],
  templateUrl: './location-selection.component.html',
  styleUrl: './location-selection.component.scss',
})
export class LocationSelectionComponent implements OnInit {
  en = $localize`:@@en:en`;

  _selectedLocation: { lat: number; lng: number } | null = null;
  // map
  @Input() isEditable: boolean = true;
  @Input()
  public set selectedLocation(v: { lat: number; lng: number } | null) {
    this._selectedLocation = v;
    !this.locationData && this.getLocationData();
  }
  locationData: ILocation | null = null;

  showMap: boolean = false;

  @Output() selectedLocationChange: EventEmitter<ILocation> =
    new EventEmitter();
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
    this._selectedLocation && this.getLocationData();
    this.onMapClose();
  }

  private formatCoordinate(coord: number): number {
    return Number(coord.toFixed(8));
  }
  getCurrentLocation() {
    this.leafletMap.getCurrentLocation();
  }
  // get location data
  getLocationData() {
    let position = this._selectedLocation!;
    position &&
      this.mapService
        .getLocationDetails(position.lng, position.lat, this.en)
        .then((res) => {
          this.locationData = {
            latitude: this.formatCoordinate(position.lat),
            longitude: this.formatCoordinate(position.lng),
            locationDisplayName: res.display_name,
            address: {
              ISO3166_2_lvl4: res.address.ISO3166_2_lvl4,
              city: res.address.city,
              country: res.address.country,
              country_code: res.address.country_code,
              postcode: res.address.postcode,
              province: res.address.province,
              road: res.address.road,
              state: res.address.state,
              suburb: res.address.suburb,
              neighbourhood: res.address.neighbourhood,
              municipality: res.address.municipality,
            },
          };
          this.selectedLocationChange.emit(this.locationData);
        });
  }
  searchLocation() {
    // test
    this.mapService.searchLocation('الملك فهد', this.en).then((res) => {
      console.log(res);
    });
  }
}
