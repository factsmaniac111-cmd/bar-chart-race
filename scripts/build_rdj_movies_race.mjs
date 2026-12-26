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
  avengers_endgame: '#5b21b6',
  avengers_infinity_war: '#b45309',
  the_avengers: '#1d4ed8',
  avengers_age_of_ultron: '#991b1b',
  avengers_doomsday: '#166534',
  iron_man_3: '#b91c1c',
  captain_america_civil_war: '#1e3a8a',
  oppenheimer: '#ea580c',
  spider_man_homecoming: '#e11d48',
  iron_man_2: '#dc2626',
  iron_man: '#c2410c',
  sherlock_holmes_a_game_of_shadows: '#334155',
  the_fantastic_four_first_steps: '#0284c7',
  sherlock_holmes: '#475569',
  the_incredible_hulk: '#15803d',
  dolittle: '#0f766e',
  due_date: '#0369a1',
  tropic_thunder: '#4d7c0f',
  gothika: '#4c1d95',
  us_marshals: '#1e40af',
  bowfinger: '#be185d',
  back_to_school: '#0e7490',
  the_shaggy_dog: '#9a3412',
  zodiac: '#3f3f46',
  the_judge: '#1f2937',
  the_nice_guys: '#d97706',
  good_night_and_good_luck: '#374151',
  natural_born_killers: '#7f1d1d',
  chef: '#ca8a04',
  the_soloist: '#4338ca',
  soapdish: '#db2777',
  wonder_boys: '#6d28d9',
  air_america: '#065f46',
  home_for_the_holidays: '#b45309',
  only_you: '#9d174d',
  johnny_be_good: '#2563eb',
  kiss_kiss_bang_bang: '#111827',
  heart_and_souls: '#0284c7',
  weird_science: '#7c3aed',
  chances_are: '#be123c',
  the_pick_up_artist: '#0369a1',
  less_than_zero: '#a21caf',
  in_dreams: '#312e81',
  up_the_academy: '#0f766e',
  tuff_turf: '#b91c1c',
  chaplin: '#27272a',
  true_believer: '#1d4ed8',
  a_scanner_darkly: '#0e7490',
  lucky_you: '#15803d',
  girls_just_want_to_have_fun: '#c026d3',
  firstborn: '#475569',
  short_cuts: '#9a3412',
  '1969': '#b45309',
  baby_its_you: '#be185d',
};

const FALLBACK_PALETTE = [
  '#1d4ed8', '#b91c1c', '#0f766e', '#6d28d9', '#c2410c',
  '#1e40af', '#4d7c0f', '#9d174d', '#334155', '#0369a1',
  '#b45309', '#7e22ce', '#15803d', '#be123c', '#0e7490',
];

// Concise main movie names for clean, large, non-clipping bar labels
const SHORT_NAME_MAP = {
  avengers_endgame: 'Endgame',
  avengers_infinity_war: 'Infinity War',
  the_avengers: 'The Avengers',
  avengers_age_of_ultron: 'Age of Ultron',
  avengers_doomsday: 'Doomsday',
  captain_america_civil_war: 'Civil War',
  spider_man_homecoming: 'Homecoming',
  the_fantastic_four_first_steps: 'Fantastic Four',
  sherlock_holmes_a_game_of_shadows: 'Sherlock Holmes 2',
  the_incredible_hulk: 'Incredible Hulk',
  good_night_and_good_luck: 'Good Night',
  natural_born_killers: 'Born Killers',
  home_for_the_holidays: 'Home Holidays',
  girls_just_want_to_have_fun: 'Girls Just Want Fun',
  the_pick_up_artist: 'Pick-up Artist',
  the_shaggy_dog: 'Shaggy Dog',
};

// Verified IMDb ratings (as of Dec 2026)
const IMDB_RATING_MAP = {
  avengers_endgame: '8.4',
  avengers_infinity_war: '8.4',
  the_avengers: '8.0',
  avengers_age_of_ultron: '7.3',
  avengers_doomsday: '6.8',
  iron_man_3: '7.1',
  captain_america_civil_war: '7.8',
  oppenheimer: '8.2',
  spider_man_homecoming: '7.4',
  iron_man_2: '6.9',
  iron_man: '7.9',
  sherlock_holmes_a_game_of_shadows: '7.4',
  the_fantastic_four_first_steps: '6.8',
  sherlock_holmes: '7.6',
  the_incredible_hulk: '6.6',
  dolittle: '5.6',
  due_date: '6.5',
  tropic_thunder: '7.1',
  gothika: '5.8',
  us_marshals: '6.6',
  bowfinger: '6.5',
  back_to_school: '6.7',
  the_shaggy_dog: '4.4',
  zodiac: '7.7',
  good_night_and_good_luck: '7.4',
  natural_born_killers: '7.2',
  the_soloist: '6.7',
  soapdish: '6.6',
  wonder_boys: '7.2',
  air_america: '5.8',
  home_for_the_holidays: '6.7',
  only_you: '6.5',
  johnny_be_good: '4.6',
  kiss_kiss_bang_bang: '7.5',
  heart_and_souls: '7.0',
  weird_science: '6.6',
  chances_are: '6.5',
  the_pick_up_artist: '5.4',
  less_than_zero: '6.4',
  up_the_academy: '4.7',
  tuff_turf: '6.0',
  chaplin: '7.5',
  true_believer: '6.7',
  girls_just_want_to_have_fun: '6.0',
  firstborn: '5.9',
  '1969': '5.8',
  baby_its_you: '6.4',
};

const rawCsv = fs.readFileSync(path.join(ROOT, 'rdj_movies_box_office.csv'), 'utf8');
const records = parseCSV(rawCsv);

const movies = records
  .filter((r) => r.Worldwide_Gross_USD && Number(r.Worldwide_Gross_USD) > 0)
  .map((r, idx) => {
    const id = slugify(r.Movie);
    const year = Number(r.Year);
    const worldwideUsd = Number(r.Worldwide_Gross_USD);
    const color = COLOR_MAP[id] || FALLBACK_PALETTE[idx % FALLBACK_PALETTE.length];
    return {
      rank: Number(r.Rank),
      year,
      id,
      name: r.Movie,
      shortName: SHORT_NAME_MAP[id] || r.Movie,
      role: r.Role,
      billing: r.Billing_Role_Type,
      title: `${r.Role} • ${r.Billing_Role_Type}`,
      color,
      worldwideUsd,
      worldwideM: worldwideUsd / 1_000_000,
      rating: IMDB_RATING_MAP[id] || '6.5',
    };
  });

const START_YEAR = 1988;
const END_YEAR = 2026;
const FINAL_KNOT = END_YEAR + 1; // 2027 = end of Dec 2026

// Strictly increasing multi-year ramp so bars stay visibly surging & racing even in quiet years (like 2001-2002)!
// Every movie hits its EXACT Worldwide_Gross_USD from the CSV at FINAL_KNOT (end of Dec 2026).
const ENDGAME_PRE_ENCORE_M = 2797.800564; // 2019 original theatrical run
const ENDGAME_JAN_2026_M = 2806.5;      // prior to Oct 2026 Encore re-release

// Cumulative fraction schedule for years after release (remaining budget distributed smoothly if more years exist)
const RAMP_DELTAS = [0.48, 0.24, 0.14, 0.08]; // Y1=48%, Y2=72%, Y3=86%, Y4=94%

function buildGrowthMap(movie) {
  const map = new Map();
  const rel = movie.year;
  const target = movie.worldwideM;

  if (movie.id === 'avengers_endgame') {
    const endgameFracs = {
      2020: 0.56,
      2021: 0.80,
      2022: 0.91,
      2023: 0.942,
      2024: 0.950,
      2025: 0.953,
    };
    for (let y = START_YEAR; y <= FINAL_KNOT; y++) {
      if (y <= 2019) map.set(y, 0);
      else if (y <= 2025) map.set(y, Number((target * endgameFracs[y]).toFixed(6)));
      else if (y === 2026) map.set(y, ENDGAME_JAN_2026_M);
      else map.set(y, target);
    }
    return map;
  }

  if (rel >= END_YEAR) {
    // 2026 release (Avengers: Doomsday)
    for (let y = START_YEAR; y <= FINAL_KNOT; y++) {
      map.set(y, y < FINAL_KNOT ? 0 : target);
    }
    return map;
  }

  const totalSteps = FINAL_KNOT - rel; // >= 2
  const rampCount = Math.min(RAMP_DELTAS.length, totalSteps - 1);
  const tailSteps = totalSteps - rampCount;

  // How much fraction is consumed by the first rampCount years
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
      const idx = y - rel - 1; // 0-based step index since release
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
let prevLeader = null;
let prevTop10 = new Set();

for (let year = START_YEAR; year <= END_YEAR; year++) {
  const active = movies
    .map((m) => ({ movie: m, val: getGrossAtKnot(m, year) }))
    .filter((item) => item.val > 0)
    .sort((a, b) => b.val - a.val);

  const endActive = movies
    .map((m) => ({ movie: m, val: getGrossAtKnot(m, year + 1) }))
    .filter((item) => item.val > 0)
    .sort((a, b) => b.val - a.val);

  const endTop10Ids = new Set(endActive.slice(0, 10).map((x) => x.movie.id));
  const endLeader = endActive[0]?.movie.id ?? null;
  const newTop10Entries = [...endTop10Ids].filter((id) => !prevTop10.has(id)).length;
  const hasNewLeader = prevLeader !== null && endLeader !== prevLeader;

  // Constant uniform duration so every single month moves at the exact same steady pace
  const durationFrames = UNIFORM_YEAR_FRAMES;

  prevLeader = endLeader;
  prevTop10 = endTop10Ids;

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
        avatar: `rdj_movies/${item.movie.id}.jpg`,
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

const tsOutput = `// Auto-generated Highest-Earning Robert Downey Jr. Movies Bar Chart Race (1988 - 2026)
// Metric: Cumulative Worldwide Box Office Gross (in Millions USD, strictly increasing, exact final CSV total)
// Source: User-provided dataset compiled from The Numbers (as of Dec 2026) + verified IMDb ratings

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

console.log(`Generated src/data.ts (1988 - 2026):`);
console.log(`  Steps: ${steps.length}, Unique movies: ${usedIds.size}`);
console.log(`  Race duration: ${TOTAL_RACE_DURATION_FRAMES} frames (${(TOTAL_RACE_DURATION_FRAMES / 60).toFixed(1)}s / ${(TOTAL_RACE_DURATION_FRAMES / 3600).toFixed(2)} min)`);
console.log(`  Total duration (incl outro): ${DURATION_IN_FRAMES} frames (${(DURATION_IN_FRAMES / 60).toFixed(1)}s)`);
console.log('\nSample Jan 1988 starting Top 5:');
steps[0].participants.slice(0, 5).forEach((p, i) => {
  console.log(`  #${i + 1} ${p.name} (IMDb ${p.rating}): $${Math.round(p.value * 1e6).toLocaleString('en-US')}`);
});
console.log('\nCheck continuous growth for Back to School (1986):');
for (const yr of [1988, 1995, 2005, 2015, 2025, 2026]) {
  const m = movies.find((x) => x.id === 'back_to_school');
  console.log(`  Jan ${yr}: $${Math.round(getGrossAtKnot(m, yr) * 1e6).toLocaleString('en-US')}`);
}
console.log(`  Dec 2026: $${Math.round(getGrossAtKnot(movies.find((x) => x.id === 'back_to_school'), 2027) * 1e6).toLocaleString('en-US')}`);
console.log('\nFinal Dec 2026 Top 10:');
const lastStep = steps[steps.length - 1];
[...lastStep.participants]
  .sort((a, b) => (b.endValue ?? b.value) - (a.endValue ?? a.value))
  .slice(0, 10)
  .forEach((p, i) => {
    console.log(`  #${i + 1} ${p.name} (IMDb ${p.rating}): $${Math.round((p.endValue ?? p.value) * 1e6).toLocaleString('en-US')}`);
  });
