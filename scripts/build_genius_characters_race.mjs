import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

function parseCSV(text) {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
  const header = lines[0].split(',').map((h) => h.trim());
  return lines.slice(1).map((line) => {
    const cols = line.split(',').map((c) => c.trim());
    const obj = {};
    header.forEach((h, i) => {
      obj[h] = cols[i] ?? '';
    });
    return obj;
  });
}

function slugify(name) {
  return name
    .toLowerCase()
    .replace(/['":.,!?()]/g, '')
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '');
}

const csvPath = path.join(ROOT, 'genius_characters_2008_2026.csv');
const manifestPath = path.join(__dirname, 'genius_characters_manifest.json');
const rows = parseCSV(fs.readFileSync(csvPath, 'utf8'));

let manifest = [];
if (fs.existsSync(manifestPath)) {
  manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
}
const avatarById = new Map(manifest.map((m) => [m.id, m.file]));

// Verified IMDb series ratings (out of 10)
const IMDB_RATINGS = {
  'House M.D.': '8.7',
  'Dexter': '8.6',
  'The Mentalist': '8.2',
  'Death Note': '8.9',
  'Psych': '8.4',
  'Breaking Bad': '9.5',
  'BBC Sherlock': '9.0',
  'Hannibal': '8.5',
  'True Detective': '8.9',
  'Peaky Blinders': '8.8',
  'Better Call Saul': '9.0',
  'You': '7.6',
  'Classroom of the Elite': '7.7',
};

// High-contrast distinct colors for bracketed (Series Name) text on pure white background
const SERIES_COLORS = {
  'House M.D.': '#1d4ed8',
  'Dexter': '#dc2626',
  'The Mentalist': '#c2410c',
  'Death Note': '#6b21a8',
  'Psych': '#047857',
  'Breaking Bad': '#3f6212',
  'BBC Sherlock': '#0369a1',
  'Hannibal': '#881337',
  'True Detective': '#44403c',
  'Peaky Blinders': '#0f172a',
  'Better Call Saul': '#a16207',
  'You': '#be185d',
  'Classroom of the Elite': '#7c3aed',
};

// Group by year
const byYear = new Map();
for (const r of rows) {
  const year = Number(r.year);
  if (!byYear.has(year)) byYear.set(year, []);
  const id = slugify(r.name);
  const avatar = avatarById.get(id) || `genius_characters/${id}.jpg`;
  byYear.get(year).push({
    id,
    name: r.name,
    show: r.show,
    imdbRating: IMDB_RATINGS[r.show] || '8.0',
    seriesColor: SERIES_COLORS[r.show] || r.color,
    color: r.color,
    avatar,
    value: Number(r.value),
  });
}

const years = Array.from(byYear.keys()).sort((a, b) => a - b);

const FPS = 30;
const STEP_DURATION_IN_FRAMES = 240; // 8 seconds per year (matches BarChartRace & NflBarChartRace pacing)
const HOLD_END_FRAMES = 90; // 3 seconds hold on final 2026 rankings
const OUTRO_DURATION_IN_FRAMES = 90; // 3 seconds Subscribe outro

const STEPS_COUNT = years.length;
const TRANSITION_STEPS = STEPS_COUNT - 1; // 2008 -> 2026 (18 transitions)
const RACE_MOTION_DURATION_FRAMES = TRANSITION_STEPS * STEP_DURATION_IN_FRAMES;
const TOTAL_RACE_DURATION_FRAMES = RACE_MOTION_DURATION_FRAMES + HOLD_END_FRAMES;
const DURATION_IN_FRAMES = TOTAL_RACE_DURATION_FRAMES + OUTRO_DURATION_IN_FRAMES;

const steps = years.map((year, idx) => {
  const list = [...byYear.get(year)].sort((a, b) => b.value - a.value);
  const participants = list.map((item, rIdx) => ({
    id: item.id,
    name: item.name,
    show: item.show,
    imdbRating: item.imdbRating,
    seriesColor: item.seriesColor,
    color: item.color,
    avatar: item.avatar,
    value: item.value,
    rank: rIdx + 1,
  }));
  return {
    year,
    endYear: idx < years.length - 1 ? years[idx + 1] : year,
    durationFrames: idx < years.length - 1 ? STEP_DURATION_IN_FRAMES : 0,
    yearLabel: String(year),
    eraLabel: '',
    headline: 'Most Popular Genius Characters (2008–2026)',
    participants,
  };
});

const out = `// Auto-generated Genius Characters Popularity Bar Chart Race (2008 - 2026)
// Metric: Popularity Index (0 - 100)
// Source: User-provided CSV (genius_characters_2008_2026.csv)

export interface GeniusParticipant {
  id: string;
  name: string;
  show: string;
  imdbRating: string;
  seriesColor: string;
  color: string;
  avatar: string;
  value: number;
  rank?: number;
}

export interface GeniusStepData {
  year: number;
  endYear: number;
  durationFrames: number;
  yearLabel: string;
  eraLabel: string;
  headline: string;
  participants: GeniusParticipant[];
}

export const GENIUS_FPS = ${FPS};
export const GENIUS_STEP_DURATION_IN_FRAMES = ${STEP_DURATION_IN_FRAMES};
export const GENIUS_HOLD_END_FRAMES = ${HOLD_END_FRAMES};
export const GENIUS_OUTRO_DURATION_IN_FRAMES = ${OUTRO_DURATION_IN_FRAMES};

export const GENIUS_STEPS_COUNT = ${STEPS_COUNT};
export const GENIUS_RACE_MOTION_DURATION_FRAMES = ${RACE_MOTION_DURATION_FRAMES};
export const GENIUS_TOTAL_RACE_DURATION_FRAMES = ${TOTAL_RACE_DURATION_FRAMES};
export const GENIUS_DURATION_IN_FRAMES = ${DURATION_IN_FRAMES};

export const geniusRaceData: GeniusStepData[] = ${JSON.stringify(steps, null, 2)};
`;

const outPath = path.join(ROOT, 'src', 'geniusCharactersData.ts');
fs.writeFileSync(outPath, out, 'utf8');
console.log(
  `Wrote ${outPath}: ${STEPS_COUNT} years (${years[0]}-${years[years.length - 1]}), ${RACE_MOTION_DURATION_FRAMES} motion frames, ${DURATION_IN_FRAMES} total frames (${(DURATION_IN_FRAMES / FPS).toFixed(1)}s @ ${FPS}fps)`
);
