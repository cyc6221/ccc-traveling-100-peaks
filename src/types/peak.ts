/**
 * Peak = 客觀山岳資料。不得包含任何個人資訊（完登狀態、旅程、影片連結、心得等）。
 * 欄位增減必須同步更新 scripts/validate-data.mjs 的白名單。
 */
export interface Peak {
  /** kebab-case，穩定不改，例如 'yushan-main' */
  id: string;
  /** 繁體中文名稱 */
  name: string;
  nameEn?: string;
  /** 公尺 */
  elevation: number;
  /** WGS84 */
  lat: number;
  lng: number;
  /** 山脈 */
  range?: string;
  /** 可跨縣市 */
  counties?: string[];
  /** 對應 docs/data-sources.md 的來源 ID，至少 2 個不重複 */
  sources: string[];
  /** 查證日，YYYY-MM-DD */
  verifiedAt: string;
}
