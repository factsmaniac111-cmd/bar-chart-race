import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

function parseCSV(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(field);
        field = '';
      } else if (ch === '\r') {
        // skip
      } else if (ch === '\n') {
        row.push(field);
        if (row.some((c) => c.length > 0)) rows.push(row);
        row = [];
        field = '';
      } else {
        field += ch;
      }
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    if (row.some((c) => c.length > 0)) rows.push(row);
  }
  const header = rows[0];
  return rows.slice(1).map((cols) => {
    const obj = {};
    header.forEach((h, idx) => {
      obj[h.trim()] = (cols[idx] ?? '').trim();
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

// Curated poster-inspired vibrant bar colors (high contrast with white text)
const COLOR_MAP = {
  deadpool_2: '#b91c1c',
  f1: '#dc2626',
  world_war_z: '#334155',
  troy: '#b45309',
  mr_and_mrs_smith: '#991b1b',
  oceans_eleven: '#1e3a8a',
  once_upon_a_time_in_hollywood: '#ea580c',
  oceans_twelve: '#0369a1',
  the_curious_case_of_benjamin_button: '#475569',
  megamind: '#1d4ed8',
  inglourious_basterds: '#7f1d1d',
  se7en: '#1f2937',
  oceans_thirteen: '#c2410c',
  bullet_train: '#e11d48',
  interview_with_the_vampire: '#4c1d95',
  fury: '#4d7c0f',
  heart_of_the_beast: '#065f46',
  the_lost_city: '#be185d',
  if: '#7c3aed',
  '12_years_a_slave': '#78350f',
  '12_monkeys': '#0f766e',
  burn_after_reading: '#ca8a04',
  sleepers: '#374151',
  legends_of_the_fall: '#9a3412',
  happy_feet_two: '#0284c7',
  the_mexican: '#d97706',
  spy_game: '#1e40af',
  meet_joe_black: '#27272a',
  the_devils_own: '#15803d',
  ad_astra: '#0f172a',
  babel: '#a16207',
  the_big_short: '#0e7490',
  seven_years_in_tibet: '#b45309',
  allied: '#9d174d',
  moneyball: '#166534',
  fight_club: '#db2777',
  snatch: '#3f3f46',
  sinbad_legend_of_the_seven_seas: '#0369a1',
  the_counselor: '#6d28d9',
  babylon: '#be123c',
  the_tree_of_life: '#0f766e',
  thelma_and_louise: '#c2410c',
  a_river_runs_through_it: '#047857',
  killing_them_softly: '#111827',
  no_way_out: '#1d4ed8',
  confessions_of_a_dangerous_mind: '#7e22ce',
  being_john_malkovich: '#4338ca',
  the_assassination_of_jesse_james_by_the_coward_robert_ford: '#52525b',
  cool_world: '#a21caf',
  true_romance: '#e11d48',
  less_than_zero: '#a21caf',
  the_further_mis_adventures_of_cliff_booth: '#b45309',
  by_the_sea: '#0e7490',
  full_frontal: '#be185d',
  the_favor: '#6d28d9',
  no_mans_land: '#334155',
  kalifornia: '#991b1b',
  hunk: '#0284c7',
  voyage_of_time: '#1e3a8a',
  hitting_the_apex: '#dc2626',
  happy_together: '#0f766e',
  johnny_suede: '#c026d3',
};

const FALLBACK_PALETTE = [
  '#1d4ed8', '#b91c1c', '#0f766e', '#6d28d9', '#c2410c',
  '#1e40af', '#4d7c0f', '#9d174d', '#334155', '#0369a1',
  '#b45309', '#7e22ce', '#15803d', '#be123c', '#0e7490',
];

// Concise main movie names for clean, large, non-clipping bar labels
const SHORT_NAME_MAP = {
  interview_with_the_vampire: 'Interview Vampire',
  the_curious_case_of_benjamin_button: 'Benjamin Button',
  once_upon_a_time_in_hollywood: 'Once Upon a Time',
  sinbad_legend_of_the_seven_seas: 'Sinbad',
  the_assassination_of_jesse_james_by_the_coward_robert_ford: 'Jesse James',
  confessions_of_a_dangerous_mind: 'Dangerous Mind',
  a_river_runs_through_it: 'River Runs Through',
  the_further_mis_adventures_of_cliff_booth: 'Cliff Booth',
  being_john_malkovich: 'John Malkovich',
  seven_years_in_tibet: '7 Years in Tibet',
  inglourious_basterds: 'Inglourious Basterds',
  burn_after_reading: 'Burn After Reading',
  killing_them_softly: 'Killing Softly',
  legends_of_the_fall: 'Legends of the Fall',
  heart_of_the_beast: 'Heart of the Beast',
};

const rawCsv = fs.readFileSync(path.join(ROOT, 'brad_pitt_movies_box_office.csv'), 'utf8');
const records = parseCSV(rawCsv);

const movies = records
  .filter((r) => r.Worldwide_Box_Office_USD_Millions && Number(r.Worldwide_Box_Office_USD_Millions) > 0)
  .map((r, idx) => {
    const id = slugify(r.Movie);
    const year = Number(r.Year);
    const worldwideM = Number(r.Worldwide_Box_Office_USD_Millions);
    const color = COLOR_MAP[id] || FALLBACK_PALETTE[idx % FALLBACK_PALETTE.length];
    return {
      year,
      id,
      name: r.Movie,
      shortName: SHORT_NAME_MAP[id] || r.Movie,
      roleType: r.Role_Type,
      title: `${r.Role_Type}`,
      color,
      worldwideM,
      rating: r.IMDb_Rating || '6.5',
    };
  });

const START_YEAR = 1992;
const END_YEAR = 2026;
const FINAL_KNOT = END_YEAR + 1; // 2027 = end of Dec 2026

// Cumulative fraction schedule for years after release (remaining budget distributed smoothly)
const RAMP_DELTAS = [0.48, 0.24, 0.14, 0.08]; // Y1=48%, Y2=72%, Y3=86%, Y4=94%

function buildGrowthMap(movie) {
  const map = new Map();
  const rel = movie.year;
  const target = movie.worldwideM;

  if (rel >= END_YEAR) {
    // 2026 releases (Heart of the Beast, Cliff Booth)
    for (let y = START_YEAR; y <= FINAL_KNOT; y++) {
      map.set(y, y < FINAL_KNOT ? 0 : target);
    }
    return map;
  }

  const totalSteps = FINAL_KNOT - rel; // >= 2
  const rampCount = Math.min(RAMP_DELTAS.length, totalSteps - 1);
  const tailSteps = totalSteps - rampCount;

  const rampSum = RAMP_DELTAS.slice(0, rampCount).reduce((a, b) => a + b, 0);
  const tailBudget = Math.max(0, 1 - rampSum);
  const decay = 0.90;

  const tailWeights = [];
  let tailWeightSum = 0;
  for (let k = 0; k < tailSteps; k++) {
    const w = Math.pow(decay, k);
    tailWeights.push(w);
    tailWeightSum += w;
  }

  let cumFrac = 0;
  for (let y = rel; y <= FINAL_KNOT; y++) {
    if (y === rel) {
      cumFrac = 0;
    } else if (y === FINAL_KNOT) {
      cumFrac = 1;
    } else {
      const idx = y - rel - 1;
      if (idx < rampCount) {
        cumFrac += RAMP_DELTAS[idx];
      } else {
        const tk = idx - rampCount;
        cumFrac += tailBudget * (tailWeights[tk] / tailWeightSum);
      }
    }
    if (y >= START_YEAR) {
      map.set(y, Number((target * cumFrac).toFixed(6)));
    }
  }
  for (let y = START_YEAR; y < rel; y++) {
    map.set(y, 0);
  }
  return map;
}

const growthMaps = new Map();
for (const m of movies) {
  growthMaps.set(m.id, buildGrowthMap(m));
}

function getGrossAtKnot(movie, knotYear) {
  return growthMaps.get(movie.id).get(knotYear) ?? 0;
}

// Uniform pacing: EVERY year shows for EXACTLY 8.0 seconds (480 frames @ 60 FPS)
const UNIFORM_YEAR_FRAMES = 480; // 8.0 seconds per year @ 60 FPS (39 years = 312s / 5m 12s)
const STEP_DURATION_IN_FRAMES = UNIFORM_YEAR_FRAMES;
const HOLD_END_FRAMES = 0; // No static freeze — continuous motion right into Outro fade!
const OUTRO_DURATION_IN_FRAMES = 180;

const steps = [];
const usedIds = new Set();

for (let year = START_YEAR; year <= END_YEAR; year++) {
  const active = movies
    .map((m) => ({ movie: m, val: getGrossAtKnot(m, year) }))
    .filter((item) => item.val > 0)
    .sort((a, b) => b.val - a.val);

  const endActive = movies
    .map((m) => ({ movie: m, val: getGrossAtKnot(m, year + 1) }))
    .filter((item) => item.val > 0)
    .sort((a, b) => b.val - a.val);

  const durationFrames = UNIFORM_YEAR_FRAMES;

  const stepMap = new Map();
  active.slice(0, 14).forEach((item, idx) => {
    stepMap.set(item.movie.id, { movie: item.movie, val: item.val, rank: idx + 1 });
  });
  endActive.slice(0, 14).forEach((item) => {
    if (!stepMap.has(item.movie.id)) {
      stepMap.set(item.movie.id, {
        movie: item.movie,
        val: getGrossAtKnot(item.movie, year),
        rank: 15,
      });
    }
  });

  const stepParticipants = Array.from(stepMap.values())
    .sort((a, b) => b.val - a.val || a.rank - b.rank)
    .map((item, idx) => {
      usedIds.add(item.movie.id);
      const p = {
        id: item.movie.id,
        name: item.movie.shortName,
        country: 'usa',
        glyph: item.movie.rating,
        rating: item.movie.rating,
        title: '',
        color: item.movie.color,
        avatar: `brad_pitt_movies/${item.movie.id}.jpg`,
        value: item.val,
        rank: idx + 1,
      };
      if (year === END_YEAR) {
        p.endValue = getGrossAtKnot(item.movie, FINAL_KNOT);
      }
      return p;
    });

  steps.push({
    year,
    endYear: year + 1,
    durationFrames,
    yearLabel: String(year),
    eraLabel: '',
    headline: 'Worldwide Box Office Gross (USD)',
    participants: stepParticipants,
  });
}

const TOTAL_RACE_DURATION_FRAMES = steps.reduce((sum, s) => sum + s.durationFrames, 0);
const DURATION_IN_FRAMES = TOTAL_RACE_DURATION_FRAMES + HOLD_END_FRAMES + OUTRO_DURATION_IN_FRAMES;

const tsOutput = `// Auto-generated Highest-Grossing Brad Pitt Movies Bar Chart Race (1992 - 2026)
// Metric: Cumulative Worldwide Box Office Gross (in Millions USD, strictly increasing, exact final CSV total)
// Source: User-provided dataset + IMDb ratings

export interface Participant {
  id: string;
  name: string;
  ticker?: string;
  country: string;
  glyph: string;
  rating?: string;
  title: string;
  color: string;
  avatar: string;
  faceCutout?: string;
  value: number;
  endValue?: number;
  annualMillions?: number;
  rank?: number;
}

export interface StepData {
  year: number;
  endYear?: number;
  durationFrames?: number;
  yearLabel: string;
  eraLabel: string;
  headline: string;
  participants: Participant[];
}

export const FPS = 60;
export const STEP_DURATION_IN_FRAMES = ${STEP_DURATION_IN_FRAMES};
export const HOLD_END_FRAMES = ${HOLD_END_FRAMES};
export const OUTRO_DURATION_IN_FRAMES = ${OUTRO_DURATION_IN_FRAMES};

export const STEPS_COUNT = ${steps.length};
export const TOTAL_RACE_DURATION_FRAMES = ${TOTAL_RACE_DURATION_FRAMES + HOLD_END_FRAMES};
export const RACE_MOTION_DURATION_FRAMES = ${TOTAL_RACE_DURATION_FRAMES};
export const DURATION_IN_FRAMES = ${DURATION_IN_FRAMES};

export const raceData: StepData[] = ${JSON.stringify(steps, null, 2)};
`;

fs.writeFileSync(path.join(ROOT, 'src', 'data.ts'), tsOutput, 'utf8');

console.log(`Generated src/data.ts (1992 - 2026):`);
console.log(`  Steps: ${steps.length}, Unique movies: ${usedIds.size}`);
console.log(`  Race duration: ${TOTAL_RACE_DURATION_FRAMES} frames (${(TOTAL_RACE_DURATION_FRAMES / 60).toFixed(1)}s / ${(TOTAL_RACE_DURATION_FRAMES / 3600).toFixed(2)} min)`);
console.log(`  Total duration (incl outro): ${DURATION_IN_FRAMES} frames (${(DURATION_IN_FRAMES / 60).toFixed(1)}s)`);
console.log('\nSample Jan 1992 starting Top 5:');
steps[0].participants.slice(0, 5).forEach((p, i) => {
  console.log(`  #${i + 1} ${p.name} (IMDb ${p.rating}): $${Math.round(p.value * 1e6).toLocaleString('en-US')}`);
});
console.log('\nFinal Dec 2026 Top 10:');
const lastStep = steps[steps.length - 1];
[...lastStep.participants]
  .sort((a, b) => (b.endValue ?? b.value) - (a.endValue ?? a.value))
  .slice(0, 10)
  .forEach((p, i) => {
    console.log(`  #${i + 1} ${p.name} (IMDb ${p.rating}): $${Math.round((p.endValue ?? p.value) * 1e6).toLocaleString('en-US')}`);
  });
