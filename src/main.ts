import './styles/main.css';
import peaks from './data/peaks.json';
import { addPeakMarkers, createMap } from './map/map';
import type { Peak } from './types/peak';

const container = document.getElementById('map');
if (!container) {
  throw new Error('找不到 #map 容器');
}

const map = createMap(container);
// 資料由此處傳入 map 模組；map 模組不直接 import JSON。
addPeakMarkers(map, peaks satisfies Peak[]);
