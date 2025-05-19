import {
  Component,
  Input,
  OnInit,
  AfterViewInit,
  Output,
  EventEmitter,
  NgZone,
  SimpleChanges,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MapService } from '../../_services/map.service';

@Component({
  selector: 'app-leaflet-map-choose',
  standalone: true,
  imports: [CommonModule],
  template:
    // '<div [id]="mapId" class="h-[300px] lg:h-[500px] w-full  shadow-dashboard-card rounded-br rounded-bl ring-1 ring-blue-500 z-0"></div>',
    '<div [id]="mapId" class="h-[300px] lg:h-[500px] w-full  shadow-dashboard-card rounded-br rounded-bl ring-1 ring-black z-0"></div>',
})
export class LeafletMapChooseComponent implements OnInit, AfterViewInit {
  @Input() mapId: string = 'map';
  @Input() center: [number, number] = [23.8859, 45.0792];
  @Input() zoom: number = 6;
  @Input() canEdit: boolean = true;
  @Input() initialMarker: { lat: number; lng: number } | null = null;

  @Output() markerPositionChange: EventEmitter<{ lat: number; lng: number }> = new EventEmitter();

  private map: any;
  private L: any;
  private currentMarker: any;

  constructor(private mapService: MapService, private ngZone: NgZone) {}

  async ngOnInit() {
    await this.mapService.loadLeaflet();
    this.L = this.mapService.getLeaflet();
  }

  ngAfterViewInit() {
    this.initMap();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['initialMarker'] && this.map) {
      this.updateMarkerPosition(this.initialMarker);
    }
  }

  private async initMap() {
    if (!this.L) {
      await this.mapService.loadLeaflet();
      this.L = this.mapService.getLeaflet();
    }

    this.ngZone.runOutsideAngular(() => {
      this.map = this.L.map(this.mapId, { attributionControl: false, zoomControl: false, }).setView(
        this.center,
        this.zoom
      );
      this.L.control.zoom({ position: 'bottomright' }).addTo(this.map);

      this.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: false,
      }).addTo(this.map);

      if (this.initialMarker) {
        this.addMarker(this.initialMarker);
      }

      this.map.on('click', (e: any) => {
        this.ngZone.run(() => {
          this.updateMarkerPosition(e.latlng);
        });
      });
    });
  }

  private updateMarkerPosition(latlng: { lat: number; lng: number } | null) {
    if (!latlng || !this.canEdit) return;

    if (this.currentMarker) {
      this.currentMarker.setLatLng(latlng);
    } else {
      this.addMarker(latlng);
    }

    this.markerPositionChange.emit(latlng);
  }

  private addMarker(latlng: { lat: number; lng: number }) {
    const icon = this.L.icon({
      iconUrl:
        'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
      shadowSize: [41, 41],
    });

    this.currentMarker = this.L.marker(latlng, {
      icon,
      draggable: true,
    }).addTo(this.map);

    this.currentMarker.on('dragend', (event: any) => {
      const position = event.target.getLatLng();
      this.ngZone.run(() => this.markerPositionChange.emit(position));
    });
  }

  public setView(latlng: { lat: number; lng: number }, zoom: number) {
    this.map.setView(latlng, zoom);
  }

  getCurrentLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const latlng = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          this.ngZone.run(() => {
            const zoomLevel = 15; // Set a higher zoom level to focus on the current location
            this.setView(latlng, zoomLevel);
            this.updateMarkerPosition(latlng);
          });
        },
        (error) => {
          console.error('Geolocation error:', error);
        }
      );
    } else {
      console.error('Geolocation is not supported by this browser.');
    }
  }
  
}
