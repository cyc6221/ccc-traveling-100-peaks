import L from 'leaflet';
import type { Peak } from '../types/peak';

// 使用 divIcon（CSS 圓點），避開 Leaflet 預設 icon 圖片路徑在打包後失效的問題。
const peakIcon = L.divIcon({
  className: 'peak-marker',
  iconSize: [18, 18],
  iconAnchor: [9, 9],
  popupAnchor: [0, -10],
});

function buildPopup(peak: Peak): HTMLElement {
  // 以 textContent 組裝，避免把資料當 HTML 解析。
  const root = document.createElement('div');
  root.className = 'peak-popup';

  const title = document.createElement('strong');
  title.className = 'peak-popup__name';
  title.textContent = peak.name;
  root.append(title);

  const addLine = (text: string): void => {
    const line = document.createElement('div');
    line.className = 'peak-popup__line';
    line.textContent = text;
    root.append(line);
  };

  addLine(`海拔 ${peak.elevation.toLocaleString('en-US')} 公尺`);
  if (peak.range) addLine(peak.range);
  if (peak.counties && peak.counties.length > 0) addLine(peak.counties.join('、'));

  return root;
}

export function createPeakMarker(peak: Peak): L.Marker {
  return L.marker([peak.lat, peak.lng], {
    icon: peakIcon,
    title: peak.name,
    alt: peak.name,
    keyboard: true,
  }).bindPopup(buildPopup(peak));
}
