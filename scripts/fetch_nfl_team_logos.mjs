import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'public', 'nfl_logos');

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

// Map our TEAM_META keys -> ESPN CDN team abbreviation
const TEAM_ESPN_MAP = {
  SF: 'sf',
  PHI: 'phi',
  BUF: 'buf',
  MIA: 'mia',
  DEN: 'den',
  CLE: 'cle',
  HOU_O: 'ten', // Fallback Oilers -> Titans below if Oilers logo unavailable
  HOU: 'hou',
  DAL: 'dal',
  NYG: 'nyg',
  KC: 'kc',
  GB: 'gb',
  CIN: 'cin',
  WAS: 'wsh',
  MIN: 'min',
  NE: 'ne',
  IND: 'ind',
  ATL: 'atl',
  OAK: 'lv',
  NO: 'no',
  PIT: 'pit',
  SD: 'lac',
  LAC: 'lac',
  BAL: 'bal',
  CHI: 'chi',
  DET: 'det',
  CAR: 'car',
  SEA: 'sea',
  ARI: 'ari',
  LAR: 'lar',
  STL: 'lar',
  JAX: 'jax',
  TB: 'tb',
  NYJ: 'nyj',
  TEN: 'ten',
};

async function main() {
  const keys = Object.keys(TEAM_ESPN_MAP);
  let ok = 0;
  const failed = [];

  for (const key of keys) {
    const dest = path.join(OUT_DIR, `${key}.png`);
    const espnAbbr = TEAM_ESPN_MAP[key];
    // Try special classic Oilers logo from Wikipedia if HOU_O
    const urls =
      key === 'HOU_O'
        ? [
            'https://upload.wikimedia.org/wikipedia/en/thumb/0/0a/Houston_Oilers_logo.svg/500px-Houston_Oilers_logo.svg.png',
            'https://a.espncdn.com/i/teamlogos/nfl/500/ten.png',
          ]
        : [`https://a.espncdn.com/i/teamlogos/nfl/500/${espnAbbr}.png`];

    let saved = false;
    for (const url of urls) {
      try {
        const res = await fetch(url, {
          headers: { 'User-Agent': 'NFLBarChartRace/1.0' },
        });
        if (!res.ok) continue;
        const buf = Buffer.from(await res.arrayBuffer());
        if (buf.length < 1500) continue;
        fs.writeFileSync(dest, buf);
        console.log(`[OK] ${key}.png (${Math.round(buf.length / 1024)} KB)`);
        saved = true;
        ok++;
        break;
      } catch {
        // try fallback
      }
    }
    if (!saved) {
      console.error(`[FAIL] ${key}`);
      failed.push(key);
    }
  }

  console.log(`\nDownloaded ${ok}/${keys.length} NFL team logos. Failed: ${failed.length}`, failed);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
