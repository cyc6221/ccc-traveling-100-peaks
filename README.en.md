# The 100 Peaks Project 台灣百岳計畫

[繁體中文](README.md) | **English**

**by CCC Traveling** — an interactive map of Taiwan's 100 famous peaks (台灣百岳, *Baiyue*).

> ⚠️ **Work in progress. Peak data is being added gradually.** Only 12 peaks are included so far (Yushan Main Peak, Xueshan Main Peak, Xueshan East Peak, Nanhu Dashan, Xiuguluan Shan, Dabajian Shan, Shimen Shan, Hehuan Shan Main / East / North Peak, Junda Shan, and Taguan Shan). This is not the complete list.

Website: https://cyc6221.github.io/ccc-traveling-100-peaks/

The website interface is in Traditional Chinese only.

## Development

Requires Node 22 (see `.nvmrc`).

```bash
npm ci
npm run dev        # http://localhost:5173/ccc-traveling-100-peaks/
npm run check      # lint + typecheck + validate:data
npm run build
npm run preview    # preview the production build under the base path
```

## Data

- Peak data lives in [`src/data/peaks.json`](src/data/peaks.json). It contains objective facts only, with no personal information.
- Sources, verification rules, and how discrepancies between sources were resolved are in [`docs/data-sources.md`](docs/data-sources.md) (written in Traditional Chinese).
- The data was entered by Claude Code after reading each source page and comparing the values verbatim. **It has not yet been independently spot-checked by the maintainer.**
- Some elevations differ by 2–3 m between sources. Those are marked as less certain in `docs/data-sources.md`.

## Deployment

Pushing to `main` triggers GitHub Actions, which builds the site and deploys it to GitHub Pages.
In a fork, set **Settings → Pages → Source** to **GitHub Actions** once before the first deployment.

## Map and data licensing

- Base map: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.
- Sources and terms of use for the peak data are listed in `docs/data-sources.md`.

## Contributing and conventions

Development conventions (naming, commit format, data rules, scope) are in [`AGENTS.md`](AGENTS.md) (written in Traditional Chinese).

## License

**To be decided.** The license for photos and articles has not been chosen yet, so the project has no LICENSE file for now.
