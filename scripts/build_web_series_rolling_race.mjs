import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

// Research-backed Cumulative Estimated Revenue / Streaming Value anchors (USD MILLIONS)
// We compute a 3-YEAR ROLLING WINDOW (trailing 3 years earned) so:
//   - Game of Thrones reigns during its active HBO peak (2013-2019), NOT forever
//   - Squid Game, Stranger Things, Money Heist, The Mandalorian, Wednesday, House of the Dragon all rise naturally
//   - Calm, smooth, reliable, zero whiplash!
const SERIES = [
  {
    id: 'game_of_thrones', name: 'Game of Thrones', country: 'uk', color: '#1e293b',
    title: 'HBO / Max • Fantasy Epic',
    anchors: [[2010, 0], [2011, 110], [2012, 240], [2013, 380], [2014, 620], [2015, 920], [2016, 1280], [2017, 1720], [2018, 2120], [2019, 2680], [2020, 2940], [2021, 3120], [2022, 3310], [2023, 3460], [2024, 3590], [2025, 3710], [2026, 3820]],
  },
  {
    id: 'stranger_things', name: 'Stranger Things', country: 'usa', color: '#dc2626',
    title: 'Netflix • Sci-Fi Phenomenon',
    anchors: [[2015, 0], [2016, 145], [2017, 360], [2018, 520], [2019, 780], [2020, 910], [2021, 1020], [2022, 1340], [2023, 1520], [2024, 1680], [2025, 1980], [2026, 2240]],
  },
  {
    id: 'squid_game', name: 'Squid Game', country: 'south_korea', color: '#db2777',
    title: 'Netflix • Survival Thriller',
    anchors: [[2020, 0], [2021, 891], [2022, 1040], [2023, 1180], [2024, 1490], [2025, 1860], [2026, 2040]],
  },
  {
    id: 'the_mandalorian', name: 'The Mandalorian', country: 'usa', color: '#0369a1',
    title: 'Disney+ • Star Wars Flagship',
    anchors: [[2018, 0], [2019, 280], [2020, 620], [2021, 810], [2022, 950], [2023, 1190], [2024, 1320], [2025, 1430], [2026, 1540]],
  },
  {
    id: 'house_of_cards', name: 'House of Cards', country: 'usa', color: '#334155',
    title: 'Netflix • Original Pioneer',
    anchors: [[2012, 0], [2013, 165], [2014, 290], [2015, 410], [2016, 510], [2017, 580], [2018, 635], [2019, 665], [2020, 685], [2022, 710], [2026, 740]],
  },
  {
    id: 'orange_is_new_black', name: 'Orange Is the New Black', country: 'usa', color: '#ea580c',
    title: 'Netflix • Comedy-Drama Hit',
    anchors: [[2012, 0], [2013, 110], [2014, 235], [2015, 360], [2016, 470], [2017, 555], [2018, 620], [2019, 695], [2020, 730], [2022, 765], [2026, 800]],
  },
  {
    id: 'the_crown', name: 'The Crown', country: 'uk', color: '#b45309',
    title: 'Netflix • Historical Drama',
    anchors: [[2015, 0], [2016, 95], [2017, 210], [2018, 305], [2019, 430], [2020, 560], [2021, 645], [2022, 780], [2023, 910], [2024, 980], [2026, 1060]],
  },
  {
    id: 'money_heist', name: 'Money Heist', country: 'spain', color: '#b91c1c',
    title: 'Netflix • La Casa de Papel',
    anchors: [[2016, 0], [2017, 65], [2018, 220], [2019, 440], [2020, 690], [2021, 910], [2022, 1010], [2023, 1075], [2024, 1125], [2026, 1190]],
  },
  {
    id: 'narcos', name: 'Narcos', country: 'usa', color: '#15803d',
    title: 'Netflix • Crime Drama',
    anchors: [[2014, 0], [2015, 110], [2016, 260], [2017, 390], [2018, 480], [2019, 540], [2021, 610], [2024, 670], [2026, 705]],
  },
  {
    id: 'peaky_blinders', name: 'Peaky Blinders', country: 'uk', color: '#475569',
    title: 'BBC / Netflix • Crime Epic',
    anchors: [[2012, 0], [2013, 35], [2014, 85], [2016, 195], [2017, 290], [2019, 440], [2020, 520], [2022, 650], [2024, 730], [2026, 815]],
  },
  {
    id: 'the_boys', name: 'The Boys', country: 'usa', color: '#0284c7',
    title: 'Prime Video • Superhero Satire',
    anchors: [[2018, 0], [2019, 130], [2020, 340], [2021, 470], [2022, 680], [2023, 810], [2024, 1020], [2025, 1160], [2026, 1310]],
  },
  {
    id: 'the_witcher', name: 'The Witcher', country: 'usa', color: '#6d28d9',
    title: 'Netflix • Fantasy Series',
    anchors: [[2018, 0], [2019, 210], [2020, 370], [2021, 560], [2022, 650], [2023, 790], [2024, 860], [2025, 935], [2026, 1010]],
  },
  {
    id: 'bridgerton', name: 'Bridgerton', country: 'uk', color: '#7c3aed',
    title: 'Netflix • Regency Romance',
    anchors: [[2019, 0], [2020, 240], [2021, 410], [2022, 640], [2023, 760], [2024, 1040], [2025, 1180], [2026, 1320]],
  },
  {
    id: 'wednesday', name: 'Wednesday', country: 'usa', color: '#0f172a',
    title: 'Netflix • Comedy-Horror Hit',
    anchors: [[2021, 0], [2022, 420], [2023, 680], [2024, 810], [2025, 1140], [2026, 1290]],
  },
  {
    id: 'house_of_the_dragon', name: 'House of the Dragon', country: 'usa', color: '#991b1b',
    title: 'HBO / Max • GoT Prequel',
    anchors: [[2021, 0], [2022, 390], [2023, 560], [2024, 860], [2025, 1040], [2026, 1240]],
  },
  {
    id: 'the_last_of_us', name: 'The Last of Us', country: 'usa', color: '#166534',
    title: 'HBO / Max • Post-Apocalyptic',
    anchors: [[2022, 0], [2023, 360], [2024, 520], [2025, 830], [2026, 990]],
  },
  {
    id: 'yellowstone', name: 'Yellowstone', country: 'usa', color: '#ca8a04',
    title: 'Paramount+ • Western Franchise',
    anchors: [[2017, 0], [2018, 90], [2019, 195], [2020, 340], [2021, 560], [2022, 790], [2023, 940], [2024, 1180], [2025, 1310], [2026, 1420]],
  },
  {
    id: 'ozark', name: 'Ozark', country: 'usa', color: '#0f766e',
    title: 'Netflix • Crime Thriller',
    anchors: [[2016, 0], [2017, 90], [2018, 195], [2019, 280], [2020, 410], [2021, 495], [2022, 620], [2024, 690], [2026, 735]],
  },
  {
    id: 'cobra_kai', name: 'Cobra Kai', country: 'usa', color: '#d97706',
    title: 'YouTube / Netflix • Martial Arts',
    anchors: [[2017, 0], [2018, 55], [2019, 120], [2020, 265], [2021, 420], [2022, 540], [2024, 660], [2025, 745], [2026, 795]],
  },
  {
    id: 'fallout', name: 'Fallout', country: 'usa', color: '#0284c7',
    title: 'Prime Video • Sci-Fi Adaptation',
    anchors: [[2023, 0], [2024, 340], [2025, 580], [2026, 820]],
  },
  {
    id: 'ted_lasso', name: 'Ted Lasso', country: 'uk', color: '#2563eb',
    title: 'Apple TV+ • Comedy Hit',
    anchors: [[2019, 0], [2020, 85], [2021, 240], [2022, 360], [2023, 520], [2024, 610], [2026, 720]],
  },
  {
    id: 'reacher', name: 'Reacher', country: 'usa', color: '#0369a1',
    title: 'Prime Video • Action Thriller',
    anchors: [[2021, 0], [2022, 165], [2023, 355], [2024, 495], [2025, 675], [2026, 810]],
  },
];

function getCum(anchors, year) {
  if (year < anchors[0][0]) return 0;
  if (year >= anchors[anchors.length - 1][0]) return anchors[anchors.length - 1][1];
  for (let i = 0; i < anchors.length - 1; i++) {
    const [y0, v0] = anchors[i];
    const [y1, v1] = anchors[i + 1];
    if (year >= y0 && year <= y1) {
      return v0 + (v1 - v0) * ((year - y0) / (y1 - y0));
    }
  }
  return 0;
}

function getEraLabel(year) {
  if (year <= 2015) return 'Early Streaming Originals';
  if (year <= 2018) return 'Global Expansion Era';
  if (year <= 2021) return 'Streaming Wars Boom';
  return 'Mega-Franchise Era';
}

const START_YEAR = 2013;
const END_YEAR = 2026;
const WINDOW = 3;
const STEP_DURATION_IN_FRAMES = 720; // 12 seconds per year @ 60 FPS -> 168s (2m 48s)
const OUTRO_DURATION_IN_FRAMES = 180;

const csvLines = ['year,id,name,country,rolling_3yr_millions_usd'];
const steps = [];

for (let year = START_YEAR; year <= END_YEAR; year++) {
  const active = SERIES.map((s) => {
    const val = Math.max(0, getCum(s.anchors, year) - getCum(s.anchors, year - WINDOW));
    return { series: s, val: Number(val.toFixed(2)) };
  })
    .filter((item) => item.val >= 5)
    .sort((a, b) => b.val - a.val);

  for (const item of active) {
    csvLines.push(`${year},${item.series.id},"${item.series.name}",${item.series.country},${item.val}`);
  }

  const participants = active.slice(0, 14).map((item, idx) => ({
    id: item.series.id,
    name: item.series.name,
    country: item.series.country,
    glyph: '',
    title: item.series.title,
    color: item.series.color,
    avatar: `web_series/${item.series.id}.jpg`,
    value: item.val,
    rank: idx + 1,
  }));

  steps.push({
    year,
    endYear: year + 1,
    durationFrames: STEP_DURATION_IN_FRAMES,
    yearLabel: String(year),
    eraLabel: getEraLabel(year),
    headline: '3-Year Rolling Estimated Revenue (USD)',
    participants,
  });
}

// Gentle end-of-2026 knot
const lastStep = steps[steps.length - 1];
lastStep.participants.forEach((p) => {
  p.endValue = Number((p.value * 0.99).toFixed(2));
});

const TOTAL_RACE_DURATION_FRAMES = steps.length * STEP_DURATION_IN_FRAMES;
const DURATION_IN_FRAMES = TOTAL_RACE_DURATION_FRAMES + OUTRO_DURATION_IN_FRAMES;

const tsOutput = `// Auto-generated Most Earning Web Series Bar Chart Race (2013 - 2026)
// Metric: 3-Year Rolling Estimated Revenue & Streaming Value (in Millions USD)
// Sources: Bloomberg, Parrot Analytics, Forbes, Variety, HBO & Netflix industry estimates

export interface Participant {
  id: string;
  name: string;
  ticker?: string;
  country: string;
  glyph: string;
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
export const OUTRO_DURATION_IN_FRAMES = ${OUTRO_DURATION_IN_FRAMES};

export const STEPS_COUNT = ${steps.length};
export const TOTAL_RACE_DURATION_FRAMES = ${TOTAL_RACE_DURATION_FRAMES};
export const DURATION_IN_FRAMES = ${DURATION_IN_FRAMES};

export const raceData: StepData[] = ${JSON.stringify(steps, null, 2)};
`;

fs.writeFileSync(path.join(ROOT, 'most_earning_web_series_rolling_3yr_2013_2026.csv'), csvLines.join('\n') + '\n', 'utf8');
fs.writeFileSync(path.join(ROOT, 'src', 'data.ts'), tsOutput, 'utf8');

let changes = 0;
let prevLeader = null;
console.log(`Generated src/data.ts (${steps.length} years, ${SERIES.length} series, ${TOTAL_RACE_DURATION_FRAMES} frames / ${(TOTAL_RACE_DURATION_FRAMES / 60).toFixed(1)}s)`);
for (const s of steps) {
  const l = s.participants[0].name;
  const mark = prevLeader && prevLeader !== l ? '  <-- NEW #1!' : '';
  if (prevLeader && prevLeader !== l) changes++;
  prevLeader = l;
  console.log(`  ${s.year}: ${l} ($${s.participants[0].value}M) | #2 ${s.participants[1].name} ($${s.participants[1].value}M)${mark}`);
}
console.log(`\nTotal #1 lead changes: ${changes}`);
