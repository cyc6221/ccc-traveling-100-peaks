import L from 'leaflet';
import { MarkerClusterGroup, type MarkerCluster } from 'leaflet.markercluster';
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

// 相近的山在低縮放時合併成數字圓圈，點擊後放大展開；已在最大縮放仍重疊的會散開。
// 叢集本身的無障礙（Tab 聚焦、Enter 啟用、aria 標籤）由 leaflet.markercluster 提供。
const CLUSTER_RADIUS_PX = 45;
const CLUSTER_ICON_SIZE = 38;

function createClusterIcon(cluster: MarkerCluster): L.DivIcon {
  return L.divIcon({
    // 只放數字（number），不放任何外部資料，因此以 html 字串組裝是安全的。
    html: `<span>${cluster.getChildCount()}</span>`,
    className: 'peak-cluster',
    iconSize: [CLUSTER_ICON_SIZE, CLUSTER_ICON_SIZE],
  });
}

export function addPeakMarkers(map: L.Map, peaks: readonly Peak[]): void {
  const cluster = new MarkerClusterGroup({
    maxClusterRadius: CLUSTER_RADIUS_PX,
    showCoverageOnHover: false,
    iconCreateFunction: createClusterIcon,
    clusterLabel: (group) => `${group.getChildCount()} 座山，按下展開`,
  });
  cluster.addLayers(peaks.map(createPeakMarker));
  map.addLayer(cluster);
}
