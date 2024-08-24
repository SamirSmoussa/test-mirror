// map-modal.component.ts
import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as L from 'leaflet';

@Component({
  selector: 'app-map-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" (click)="close()">
      <div class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white" (click)="$event.stopPropagation()">
        <div class="mt-3 text-center">
          <h3 class="text-lg leading-6 font-medium text-gray-900">{{ title }}</h3>
          <div class="mt-2">
            <div id="mapModal" class="h-64 w-full"></div>
          </div>
          <div class="mt-4">
            <button class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors duration-200" (click)="saveLocation()">
              {{ saveButtonText }}
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class MapModalComponent implements OnInit {
  @Input() title: string = 'Storage Unit Location';
  @Input() saveButtonText: string = 'Save Location';
  @Input() initialLocation: [number, number] | null = null;
  @Output() locationSelected = new EventEmitter<[number, number]>();
  @Output() closeModal = new EventEmitter<void>();

  private map!: L.Map;
  private marker!: L.Marker;

  ngOnInit() {
    setTimeout(() => this.initMap(), 0);
  }

  initMap() {
    this.map = L.map('mapModal').setView(this.initialLocation || [24.0, 45.0], this.initialLocation ? 8 : 5);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
    }).addTo(this.map);

    if (this.initialLocation) {
      this.marker = L.marker(this.initialLocation, { draggable: true }).addTo(this.map);
    } else {
      this.map.on('click', (e: L.LeafletMouseEvent) => this.onMapClick(e));
    }
  }

  onMapClick(e: L.LeafletMouseEvent) {
    if (this.marker) {
      this.map.removeLayer(this.marker);
    }
    this.marker = L.marker(e.latlng, { draggable: true }).addTo(this.map);
  }

  saveLocation() {
    if (this.marker) {
      const latlng = this.marker.getLatLng();
      this.locationSelected.emit([latlng.lat, latlng.lng]);
    }
    this.close();
  }

  close() {
    this.closeModal.emit();
  }
}
