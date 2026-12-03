// leaflet.markercluster 2.0 自帶的型別是為 Leaflet 2.0 撰寫的，與本專案使用的
// Leaflet 1.9（@types/leaflet）不相容。此檔只宣告本專案用到的部分，並以 Leaflet 1.9 的型別為準。
// 升級到 Leaflet 2.0 時，刪除此檔並改用套件自帶的型別。
declare module 'leaflet.markercluster' {
  import type { DivIcon, FeatureGroup, Icon, Layer, Marker } from 'leaflet';

  export interface MarkerClusterGroupOptions {
    /** 像素；範圍內的 marker 會合併。 */
    maxClusterRadius?: number;
    /** 滑過叢集時是否畫出涵蓋範圍。 */
    showCoverageOnHover?: boolean;
    iconCreateFunction?: (cluster: MarkerCluster) => Icon | DivIcon;
    /** 螢幕閱讀器念出的叢集標籤。 */
    clusterLabel?: (cluster: MarkerCluster) => string;
  }

  export class MarkerCluster extends Marker {
    getChildCount(): number;
  }

  export class MarkerClusterGroup extends FeatureGroup {
    constructor(options?: MarkerClusterGroupOptions);
    addLayers(layers: Layer[]): this;
  }
}
