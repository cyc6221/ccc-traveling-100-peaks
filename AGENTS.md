# AGENTS.md

本檔是此專案**唯一的規範來源**（Codex 原生讀取；Claude Code 透過 `CLAUDE.md` 匯入）。規則只在這裡維護，不要複製到別處。

## 專案概述

- **品牌**：CCC Traveling
- **專案名稱**：The 100 Peaks Project（台灣百岳計畫）
- **Repository / 資料夾**：`ccc-traveling-100-peaks`
- **目標**：GitHub Pages 個人網站，以互動地圖標記台灣百岳位置。
- **狀態**：開發中版本，百岳資料將逐步更新（目前僅收錄少量經查證的範例山）。
- **技術**：Vite + TypeScript + Leaflet（無框架）。網站介面使用繁體中文；commit 訊息使用英文。
- **網址**：`https://cyc6221.github.io/ccc-traveling-100-peaks/`
- **Repository**：`https://github.com/cyc6221/ccc-traveling-100-peaks`（公開）

## 常用指令

| 指令 | 用途 |
|---|---|
| `npm run dev` | 開發伺服器 `http://localhost:5173/ccc-traveling-100-peaks/` |
| `npm run lint` | ESLint（flat config + typescript-eslint） |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run validate:data` | 驗證 `src/data/peaks.json`（格式、來源 ID、未知欄位） |
| `npm run check` | lint + typecheck + validate:data |
| `npm run build` / `npm run preview` | 建置 / 預覽（用來檢查 base path 下沒有 404） |

- Node 固定為 22（`.nvmrc`、CI、`package.json` 的 `engines` 一致）。
- TypeScript 釘在 6.0.x：目前 typescript-eslint 的 peer 範圍是 `<6.1.0`。要升級 TypeScript 前先確認 typescript-eslint 支援。

## 目錄結構

```
.github/workflows/deploy.yml   # build（含 lint/typecheck/validate）+ Pages 部署
docs/data-sources.md           # 資料來源、查證規則與紀錄
scripts/validate-data.mjs      # 資料驗證（純 Node，無額外依賴）
public/favicon.svg
src/main.ts                    # 唯一 import peaks.json 的地方，再把資料傳給 map/
src/map/                       # map.ts（初始化、底圖）、peak-marker.ts
src/data/peaks.json            # 僅客觀山岳資料
src/types/peak.ts
src/types/leaflet-markercluster.d.ts   # leaflet.markercluster 的型別宣告（見「Vite 路徑規則」）
src/styles/main.css
```

不預先建立 trips / images / content 目錄；未來真的要做時再建。

## 命名規則

- 檔案／資料夾：`kebab-case`；變數、函式：`camelCase`；型別：`PascalCase`；常數：`UPPER_SNAKE_CASE`。
- Peak `id`：`^[a-z0-9]+(-[a-z0-9]+)*$`，**穩定不改**（例：`yushan-main`）。
- **未來**旅遊紀錄檔名：`YYYY-MM-DD-trip-slug.md`；去掉 `.md` 即 Trip ID（例：`2026-12-05-yushan-main-trip`）。
- **未來**旅遊照片依旅程分類：`…/images/<trip-id>/NN.webp`，不依山岳分類。
- 分支：`main` 為可部署；其他用 `feat/…` `fix/…` `data/…` `content/…` `docs/…`（個人專案，直接在 main 工作也可）。

## Commit Convention（英文）

格式：`<type>(<scope>): <subject>`。subject 用祈使句、小寫開頭、無句號、≤72 字元。

| type | 用途 |
|---|---|
| `feat` / `fix` / `perf` / `refactor` | 功能、修 bug、效能、重構 |
| `data` | **客觀山岳資料**（`peaks.json`、資料來源） |
| `content` | **個人遊記、照片、影片** |
| `test` | 測試／驗證腳本 |
| `docs` / `style` / `chore` / `ci` / `build` | 文件、格式、雜務、CI、建置 |

- scope 選填：`map` `peaks` `validate` `ui` `deploy` `deps`。
- 範例：`data(peaks): add verified sample peaks`、`feat(map): render peak markers`、`ci(deploy): add pages workflow`。
- 一個 commit 一件事。不強制 PR（可直接 commit 到 main）。不引入 commitlint / husky。

## Peak 與 Trip 分離、資料規則

**Peak = 客觀山岳資料**，不含任何個人資訊：

```ts
interface Peak {
  id: string;          // kebab-case，穩定不改
  name: string;        // 繁中名稱
  nameEn?: string;
  elevation: number;   // 公尺
  lat: number;         // WGS84
  lng: number;
  range?: string;      // 山脈
  counties?: string[]; // 可跨縣市
  sources: string[];   // 對應 docs/data-sources.md 的來源 ID，至少 2 個不重複
  verifiedAt: string;  // YYYY-MM-DD，查證日
}
```

- **禁止**出現在 Peak：`climbed`、`climbedAt`、`tripIds`、個人影片／IG 連結、任何個人心得。validator 對未知欄位直接報錯。
- **禁止捏造**山岳資料或個人旅遊紀錄。查不到就不寫、不推測、不「看起來合理」補值；座標與海拔不憑記憶填寫。
- 新增／修改山的流程：先補 `docs/data-sources.md` 的來源與查證紀錄 → 更新 `peaks.json` → `npm run validate:data` → `data(peaks)` commit。
- 每座山的名稱、海拔、座標至少與 2 個獨立來源交叉比對；不一致處在 `docs/data-sources.md` 記錄採用哪個與理由。查證不過的山不放，寧可少收。
- 「人工資料查證」（對照來源）與「程式格式驗證」（validator）是兩件事：validator 通過不代表資料屬實。
- 百岳沒有單一法定名單；名單出處與版本記於 `docs/data-sources.md` 第 3 節，百岳資格依該名單，不以海拔 ≥ 3000 m 判定。

### 未來方向（可選，非承諾，第一版不實作）

- Trip 以 `peakId` 引用 Peak，Peak 完全不知道 Trip 存在（單向依賴）。
- 「完登狀態」由 Trip 推導：某座山有 ≥1 筆「登頂」的 ascent 即視為完登；首登／最近登頂日期同樣由 Trip 計算，不存成欄位。
- 需容納：一次旅程多座山、同一座山多次登頂、多人參與（參與者用暱稱／代號，未經同意不寫真實姓名）。
- 影片／照片屬於 Trip，不屬於 Peak。

## Vite 路徑規則（GitHub Pages base path）

- `vite.config.ts` 設定 `base: '/ccc-traveling-100-peaks/'`，須與 repository 名稱一致。
- JSON 用 `import` 打包進 bundle（`resolveJsonModule`），**不要**用 `fetch('/data/...')`。`peaks.json` 只在 `src/main.ts` import，再把資料傳入 `map/` 模組；`map/` 不直接 import JSON。
- `public/` 靜態檔：HTML 用 `%BASE_URL%xxx`；TS 內用 `import.meta.env.BASE_URL + 'xxx'`；**禁止**以 `/` 開頭的寫死路徑。
- `src/` 內的圖片／svg 用 `import url from './x.svg'`，由 Vite 加 hash 與 base。
- Leaflet：`import 'leaflet/dist/leaflet.css'`；marker 用 `L.divIcon`（CSS 圓點），避開預設 icon 圖片路徑被打包破壞的問題。
- 叢集：用 `leaflet.markercluster`（2.x，搭配 Leaflet 1.9）。相近的山在低縮放時合併成數字圓圈，點擊或按 Enter 展開。圖示用自訂 `L.divIcon`（`.peak-cluster`），**不要**匯入套件的預設 CSS 與預設配色。叢集的無障礙（Tab、Enter、`aria-label`）由套件提供，標籤文字在 `clusterLabel`。
- 該套件 2.x 自帶的型別是給 Leaflet 2.0 的，與目前的 `@types/leaflet`（1.9）不相容，所以本專案用 `src/types/leaflet-markercluster.d.ts` 只宣告用到的部分。升級到 Leaflet 2.0 時刪除該檔、改用套件自帶型別。
- 叢集有展開動畫，自動化測試點擊 marker 前要等動畫結束（約 1.5 秒），否則會點到動畫中的元素而誤判失敗。
- 驗證：`npm run build && npm run preview`，在 `/ccc-traveling-100-peaks/` 下確認沒有 404。

## 地圖與版面

- 底圖 URL 與 attribution 集中在 `src/map/map.ts` 的常數。必須保留 Leaflet attribution 與「© OpenStreetMap contributors」。
- 遵守 OSM 圖磚政策：個人低流量使用；**不**預先批量下載圖磚；**不**改寫 User-Agent／Referer 繞過限制；流量變大時改用其他供應商。
- 版面用 Flexbox（`body` 為 column flex，地圖區 `flex: 1; min-height: 0`），不用 `100dvh` 硬撐。以約 375px 寬驗證，不得有橫向捲軸。
- 網站頁尾與 README 保持標註「開發中版本，百岳資料將逐步更新」。
- 頁尾的 `data-sources.md` 連結指向 GitHub 上的實際檔案網址；若 repository 改名或搬家，要同步更新 `index.html` 與 `vite.config.ts` 的 `base`。

## 隱私

- 第一版只有公開、客觀的山位置。不放個人行程日期、同行者姓名、即時定位；不加分析／追蹤。
- `.gitignore` 排除 `.env*`。
- **未來**照片上傳前必須移除 EXIF GPS 資訊。

## 範圍守則

- 第一版範圍：專案基礎架構、台灣互動地圖、少量經驗證的範例山、部署流程。
- **不實作**未經確認的功能。遊記、影片嵌入、登入、資料庫、篩選／搜尋側欄、完登狀態顏色都是「可選的未來擴充」，不是承諾。
- 授權（照片與文章）**暫不決定**：README 標「待定」，不放 LICENSE，由專案擁有者日後決定。
- README 有兩個語言版本：`README.md`（繁體中文，預設）與 `README.en.md`（英文）。**修改其中一份時必須同步修改另一份**（收錄山數、授權狀態、指令、警語等），並保留兩份頂端的語言切換連結。`docs/` 與 `AGENTS.md` 只維護繁體中文。

## 需先詢問擁有者的動作

- `git commit`、`git push`、建立 remote repository
- 修改授權
- 新增依賴套件
- 新增或修改任何未經確認的功能範圍
