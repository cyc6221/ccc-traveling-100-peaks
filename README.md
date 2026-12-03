# The 100 Peaks Project 台灣百岳計畫

**繁體中文** | [English](README.en.md)

**by CCC Traveling** — 以互動地圖標記台灣百岳。

> ⚠️ **開發中版本，百岳資料將逐步更新。** 目前只收錄 12 座經查證的山（玉山主峰、雪山主峰、雪山東峰、南湖大山、秀姑巒山、大霸尖山、石門山、合歡山主峰／東峰／北峰、郡大山、塔關山），不代表完整的百岳名單。

網站：https://cyc6221.github.io/ccc-traveling-100-peaks/

## 開發

需要 Node 22（見 `.nvmrc`）。

```bash
npm ci
npm run dev        # http://localhost:5173/ccc-traveling-100-peaks/
npm run check      # lint + typecheck + validate:data
npm run build
npm run preview    # 在 base path 下預覽建置結果
```

## 資料

- 山岳資料在 [`src/data/peaks.json`](src/data/peaks.json)，只含客觀資料，不含任何個人資訊。
- 來源、查證規則與各山不一致處的取捨：[`docs/data-sources.md`](docs/data-sources.md)。
- 資料目前由 Claude Code 讀取來源頁面逐字比對後填入，**尚未經維護者獨立抽查**。
- 部分山的海拔在不同來源間相差 2–3 m，已在 `docs/data-sources.md` 標示為「較不確定」。

## 部署

推送到 `main` 後由 GitHub Actions 建置並部署到 GitHub Pages。
fork 後首次部署前需手動設定一次：repository 的 **Settings → Pages → Source** 選 **GitHub Actions**。

## 地圖與資料授權

- 底圖：© [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors。
- 山岳資料來源與使用條件見 `docs/data-sources.md`。

## 貢獻與規範

開發規範（命名、commit 格式、資料規則、範圍）見 [`AGENTS.md`](AGENTS.md)。

## 授權

**待定。** 照片與文章的授權尚未決定，專案暫未附 LICENSE。
