// 驗證 src/data/peaks.json 的「格式」與「與 docs/data-sources.md 的一致性」。
// 注意：本腳本只能擋格式錯誤，無法確認資料本身是否屬實（人工查證見 docs/data-sources.md）。
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const peaksPath = join(root, 'src', 'data', 'peaks.json');
const sourcesPath = join(root, 'docs', 'data-sources.md');

const ALLOWED_KEYS = new Set([
  'id',
  'name',
  'nameEn',
  'elevation',
  'lat',
  'lng',
  'range',
  'counties',
  'sources',
  'verifiedAt',
]);
const REQUIRED_KEYS = ['id', 'name', 'elevation', 'lat', 'lng', 'sources', 'verifiedAt'];
const ID_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const TAIWAN = { latMin: 21.5, latMax: 25.5, lngMin: 119, lngMax: 122.5 };
const ELEVATION = { min: 100, max: 4000 };

const errors = [];
const fail = (where, message) => errors.push(`${where}: ${message}`);

const isNonEmptyString = (v) => typeof v === 'string' && v.trim() !== '';
const isFiniteNumber = (v) => typeof v === 'number' && Number.isFinite(v);

function isValidDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}

function readJson(path) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch (error) {
    fail(path, `無法讀取或解析 JSON：${error.message}`);
    return undefined;
  }
}

function readSourceIds(path) {
  let text;
  try {
    text = readFileSync(path, 'utf8');
  } catch (error) {
    fail(path, `無法讀取：${error.message}`);
    return new Set();
  }
  // 來源以「### S1 — 名稱」標題宣告
  return new Set([...text.matchAll(/^###\s+(S\d+)\b/gm)].map((m) => m[1]));
}

const peaks = readJson(peaksPath);
const sourceIds = readSourceIds(sourcesPath);

if (sourceIds.size === 0) fail(sourcesPath, '找不到任何來源 ID（需有「### S1 — …」標題）');

if (peaks !== undefined && !Array.isArray(peaks)) {
  fail(peaksPath, '根節點必須是陣列');
} else if (Array.isArray(peaks)) {
  const seenIds = new Set();

  peaks.forEach((peak, index) => {
    const label = isNonEmptyString(peak?.id) ? `peaks[${index}] (${peak.id})` : `peaks[${index}]`;

    if (typeof peak !== 'object' || peak === null || Array.isArray(peak)) {
      fail(label, '必須是物件');
      return;
    }

    for (const key of Object.keys(peak)) {
      if (!ALLOWED_KEYS.has(key)) {
        fail(label, `未知欄位 "${key}"（Peak 只允許客觀山岳資料，不得含個人欄位）`);
      }
    }
    for (const key of REQUIRED_KEYS) {
      if (!(key in peak)) fail(label, `缺少必填欄位 "${key}"`);
    }

    if ('id' in peak) {
      if (!isNonEmptyString(peak.id) || !ID_PATTERN.test(peak.id)) {
        fail(label, `id 必須為 kebab-case（${ID_PATTERN}）`);
      } else if (seenIds.has(peak.id)) {
        fail(label, 'id 重複');
      } else {
        seenIds.add(peak.id);
      }
    }

    if ('name' in peak && !isNonEmptyString(peak.name)) fail(label, 'name 必須為非空字串');
    if ('nameEn' in peak && !isNonEmptyString(peak.nameEn)) fail(label, 'nameEn 必須為非空字串');
    if ('range' in peak && !isNonEmptyString(peak.range)) fail(label, 'range 必須為非空字串');

    if ('elevation' in peak) {
      if (!isFiniteNumber(peak.elevation) || peak.elevation <= 0) {
        fail(label, 'elevation 必須為有限正數');
      } else if (peak.elevation < ELEVATION.min || peak.elevation > ELEVATION.max) {
        fail(label, `elevation ${peak.elevation} 超出合理範圍 ${ELEVATION.min}–${ELEVATION.max} m`);
      }
    }

    if ('lat' in peak) {
      if (!isFiniteNumber(peak.lat)) fail(label, 'lat 必須為有限數值');
      else if (peak.lat < TAIWAN.latMin || peak.lat > TAIWAN.latMax) {
        fail(label, `lat ${peak.lat} 不在台灣範圍 ${TAIWAN.latMin}–${TAIWAN.latMax}`);
      }
    }
    if ('lng' in peak) {
      if (!isFiniteNumber(peak.lng)) fail(label, 'lng 必須為有限數值');
      else if (peak.lng < TAIWAN.lngMin || peak.lng > TAIWAN.lngMax) {
        fail(label, `lng ${peak.lng} 不在台灣範圍 ${TAIWAN.lngMin}–${TAIWAN.lngMax}`);
      }
    }

    if ('counties' in peak) {
      if (!Array.isArray(peak.counties) || !peak.counties.every(isNonEmptyString)) {
        fail(label, 'counties 必須為非空字串陣列');
      }
    }

    if ('sources' in peak) {
      if (!Array.isArray(peak.sources) || !peak.sources.every(isNonEmptyString)) {
        fail(label, 'sources 必須為字串陣列');
      } else {
        const unique = new Set(peak.sources);
        if (unique.size !== peak.sources.length) fail(label, 'sources 含重複的來源 ID');
        if (unique.size < 2) fail(label, 'sources 至少需要 2 個不重複的來源 ID');
        for (const id of unique) {
          if (!sourceIds.has(id)) fail(label, `來源 ID "${id}" 未在 docs/data-sources.md 宣告`);
        }
      }
    }

    if ('verifiedAt' in peak && !isValidDate(peak.verifiedAt)) {
      fail(label, 'verifiedAt 必須是合法的 YYYY-MM-DD 日期');
    }
  });

  if (errors.length === 0) {
    console.log(`validate:data OK — ${peaks.length} 座山、${sourceIds.size} 個來源 ID`);
  }
}

if (errors.length > 0) {
  console.error(`validate:data 失敗，共 ${errors.length} 個問題：`);
  for (const message of errors) console.error(`  - ${message}`);
  process.exit(1);
}
