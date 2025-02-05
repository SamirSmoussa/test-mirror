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
  selector: 'app-leaflet-map',
  standalone: true,
  imports: [CommonModule],
  template: '<div [id]="mapId" [class]="mapClass"></div>',
})
export class LeafletMapComponent implements OnInit, AfterViewInit {
  @Input() mapId: string = 'map';
  @Input() mapData: any[] = [];
  @Input() center: [number, number] = [23.8859, 45.0792];
  @Input() zoom: number = 6;
  @Input() popupTemplate: (entry: any, latlng: any) => string = () => '';
  @Input() iconSelector: (entry: any) => string = () => 'default';
  @Input() isDraggable: (entry: any) => boolean = () => false;
  @Input() mapClass: string = 'h-[700px] w-full  z-0';
  @Input() iconConfig: { [key: string]: string } = {
    default: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    red: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
    blue: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
    green:
      'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
    orange:
      'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-orange.png',
    yellow:
      'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-yellow.png',
  };

  @Output() mapClick: EventEmitter<any> = new EventEmitter();
  @Output() markerDragEnd: EventEmitter<{ entry: any; position: any }> = new EventEmitter();

  private map: any;
  private L: any;
  private markers: any[] = [];

  constructor(private mapService: MapService, private ngZone: NgZone) {}

  async ngOnInit() {
    await this.mapService.loadLeaflet();
    this.L = this.mapService.getLeaflet();
  }

  ngAfterViewInit() {
    this.initMap();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['mapData'] && !changes['mapData'].firstChange) {
      this.updateMarkers();
    }
  }

  @Input() animationDuration: number = 1000; // Duration in ms for the animation

  private addMarkerWithAnimation(entry: any) {
    const iconKey = this.iconSelector(entry);
    const icon = this.L.icon({
      iconUrl: this.iconConfig[iconKey] || this.iconConfig['default'],
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
      shadowSize: [41, 41],
    });

    // Create marker with initial opacity 0
    const marker = this.L.marker(entry.coords, {
      icon,
      draggable: this.isDraggable(entry),
      opacity: 0,
    }).addTo(this.map);

    // Add popup
    marker.bindPopup(this.popupTemplate(entry, marker.getLatLng()), { maxWidth: 300 });

    // Add drag event handler
    if (this.isDraggable(entry)) {
      marker.on('dragend', (event: any) => {
        const position = event.target.getLatLng();
        event.target.setPopupContent(this.popupTemplate(entry, position));
        this.ngZone.run(() => this.markerDragEnd.emit({ entry, position }));
      });
    }

    // Animate the marker
    let start = Date.now();
    const animate = () => {
      let progress = (Date.now() - start) / this.animationDuration;
      if (progress > 1) progress = 1;

      marker.setOpacity(progress);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
    this.markers.push(marker);
  }

  private updateMarkers() {
    if (this.map) {
      this.clearPins();
      // Add markers with staggered animation
      this.mapData.forEach((entry, index) => {
        setTimeout(() => {
          this.addMarkerWithAnimation(entry);
        }, index * 100); // Stagger each marker by 100ms
      });
    }
  }

  public addNewMarker(entry: any) {
    this.addMarkerWithAnimation(entry);
  }

  private updateMarkersOld() {
    if (this.map) {
      // Clear existing markers
      this.clearPins();
      // Add new markers
      this.mapData.forEach((entry) => this.addMarker(entry));
    }
  }

  private async initMap() {
    if (!this.L) {
      await this.mapService.loadLeaflet();
      this.L = this.mapService.getLeaflet();
    }

    this.ngZone.runOutsideAngular(() => {
      this.map = this.L.map(this.mapId, { attributionControl: false }).setView(
        this.center,
        this.zoom
      );

      this.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: false,
      }).addTo(this.map);

      this.mapData.forEach((entry) => this.addMarker(entry));

      this.map.on('click', (e: any) => {
        this.ngZone.run(() => this.mapClick.emit(e));
      });
    });
  }

  private addMarker(entry: any) {
    const iconKey = this.iconSelector(entry);
    const icon = this.L.icon({
      iconUrl: this.iconConfig[iconKey] || this.iconConfig['default'],
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
      shadowSize: [41, 41],
    });

    const marker = this.L.marker(entry.coords, {
      icon,
      draggable: this.isDraggable(entry),
    }).addTo(this.map);

    marker.bindPopup(this.popupTemplate(entry, marker.getLatLng()), { maxWidth: 300 });

    if (this.isDraggable(entry)) {
      marker.on('dragend', (event: any) => {
        const position = event.target.getLatLng();
        event.target.setPopupContent(this.popupTemplate(entry, position));
        this.ngZone.run(() => this.markerDragEnd.emit({ entry, position }));
      });
    }

    this.markers.push(marker);
  }

  public clearPins() {
    this.markers.forEach((marker) => this.map.removeLayer(marker));
    this.markers = [];
  }

  public addNewMarkerOld(entry: any) {
    this.addMarker(entry);
  }
}
