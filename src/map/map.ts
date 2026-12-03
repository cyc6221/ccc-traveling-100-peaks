import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Peak } from '../types/peak';
import { createPeakMarker } from './peak-marker';

// 底圖設定集中於此，日後更換圖磚供應商只需修改這兩個常數。
// 遵守 OSM 圖磚政策：保留 attribution、不預先批量下載圖磚。
const TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const TILE_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

const TAIWAN_CENTER: L.LatLngExpression = [23.7, 121.0];
const INITIAL_ZOOM = 8;
const TAIWAN_BOUNDS: L.LatLngBoundsExpression = [
  [21.0, 118.5],
  [26.5, 123.5],
];

export function createMap(container: HTMLElement): L.Map {
  const map = L.map(container, {
    center: TAIWAN_CENTER,
    zoom: INITIAL_ZOOM,
    minZoom: 7,
    maxZoom: 16,
    maxBounds: TAIWAN_BOUNDS,
    maxBoundsViscosity: 0.8,
  });

  L.tileLayer(TILE_URL, {
    attribution: TILE_ATTRIBUTION,
    maxZoom: 19,
  }).addTo(map);

  return map;
}

export function addPeakMarkers(map: L.Map, peaks: readonly Peak[]): void {
  for (const peak of peaks) {
    createPeakMarker(peak).addTo(map);
  }
}
