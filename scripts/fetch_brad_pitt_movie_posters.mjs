import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const OUT_DIR = path.join(ROOT, 'public', 'brad_pitt_movies');
fs.mkdirSync(OUT_DIR, { recursive: true });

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

const WIKI_OVERRIDES = {
  hunk: 'Hunk (1987 film)',
  no_way_out: 'No Way Out (1987 film)',
  no_mans_land: "No Man's Land (1987 film)",
  less_than_zero: 'Less than Zero (film)',
  happy_together: 'Happy Together (1989 film)',
  thelma_and_louise: 'Thelma & Louise',
  johnny_suede: 'Johnny Suede',
  cool_world: 'Cool World',
  a_river_runs_through_it: 'A River Runs Through It (film)',
  kalifornia: 'Kalifornia',
  true_romance: 'True Romance',
  the_favor: 'The Favor (1994 film)',
  interview_with_the_vampire: 'Interview with the Vampire (film)',
  legends_of_the_fall: 'Legends of the Fall',
  se7en: 'Se7en',
  '12_monkeys': '12 Monkeys',
  sleepers: 'Sleepers (1996 film)',
  the_devils_own: "The Devil's Own",
  seven_years_in_tibet: 'Seven Years in Tibet (1997 film)',
  meet_joe_black: 'Meet Joe Black',
  being_john_malkovich: 'Being John Malkovich',
  fight_club: 'Fight Club',
  snatch: 'Snatch (film)',
  the_mexican: 'The Mexican',
  spy_game: 'Spy Game',
  oceans_eleven: "Ocean's Eleven",
  full_frontal: 'Full Frontal (film)',
  confessions_of_a_dangerous_mind: 'Confessions of a Dangerous Mind (film)',
  sinbad_legend_of_the_seven_seas: 'Sinbad: Legend of the Seven Seas',
  troy: 'Troy (film)',
  oceans_twelve: "Ocean's Twelve",
  mr_and_mrs_smith: 'Mr. & Mrs. Smith (2005 film)',
  babel: 'Babel (film)',
  oceans_thirteen: "Ocean's Thirteen",
  the_assassination_of_jesse_james_by_the_coward_robert_ford:
    'The Assassination of Jesse James by the Coward Robert Ford',
  burn_after_reading: 'Burn After Reading',
  the_curious_case_of_benjamin_button: 'The Curious Case of Benjamin Button (film)',
  inglourious_basterds: 'Inglourious Basterds',
  megamind: 'Megamind',
  the_tree_of_life: 'The Tree of Life (film)',
  moneyball: 'Moneyball (film)',
  happy_feet_two: 'Happy Feet Two',
  killing_them_softly: 'Killing Them Softly',
  world_war_z: 'World War Z (film)',
  '12_years_a_slave': '12 Years a Slave (film)',
  the_counselor: 'The Counselor',
  fury: 'Fury (2014 film)',
  by_the_sea: 'By the Sea (2015 film)',
  hitting_the_apex: 'Hitting the Apex',
  the_big_short: 'The Big Short (film)',
  voyage_of_time: 'Voyage of Time',
  allied: 'Allied (film)',
  deadpool_2: 'Deadpool 2',
  once_upon_a_time_in_hollywood: 'Once Upon a Time in Hollywood',
  ad_astra: 'Ad Astra (film)',
  the_lost_city: 'The Lost City (2022 film)',
  bullet_train: 'Bullet Train (film)',
  babylon: 'Babylon (2022 film)',
  if: 'IF (film)',
  f1: 'F1 (film)',
  heart_of_the_beast: 'Heart of the Beast (film)',
  the_further_mis_adventures_of_cliff_booth: 'The Adventures of Cliff Booth',
};

const rawCsv = fs.readFileSync(path.join(ROOT, 'brad_pitt_movies_box_office.csv'), 'utf8');
const records = parseCSV(rawCsv);
const manifest = records
  .filter((r) => r.Worldwide_Box_Office_USD_Millions && Number(r.Worldwide_Box_Office_USD_Millions) > 0)
  .map((r) => {
    const id = slugify(r.Movie);
    return {
      id,
      name: r.Movie,
      year: Number(r.Year),
      wiki: WIKI_OVERRIDES[id] || r.Movie,
      worldwideM: Number(r.Worldwide_Box_Office_USD_Millions),
    };
  });

fs.writeFileSync(
  path.join(__dirname, 'brad_pitt_movies_manifest.json'),
  JSON.stringify(manifest, null, 2),
  'utf8'
);

const HEADERS = {
  'User-Agent': 'BarChartRaceProject/1.0 (https://localhost; dev)',
  Accept: 'application/json',
};

async function fetchJson(url) {
  const res = await fetch(url, { headers: HEADERS, redirect: 'follow' });
  if (!res.ok) return null;
  return res.json();
}

async function downloadFile(url, dest) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'BarChartRaceProject/1.0 (https://localhost; dev)' },
    redirect: 'follow',
  });
  if (!res.ok) return false;
  const contentType = res.headers.get('content-type') || '';
  if (contentType && !contentType.startsWith('image/')) return false;
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 3000) return false;
  fs.writeFileSync(dest, buf);
  return true;
}

async function getPosterUrl(movie) {
  const tryTitles = [
    movie.wiki,
    `${movie.name} (${movie.year} film)`,
    `${movie.name} (film)`,
    movie.name,
  ];
  const seen = new Set();
  for (const t of tryTitles) {
    if (!t || seen.has(t)) continue;
    seen.add(t);

    // 1. Wikipedia REST summary
    const enc = encodeURIComponent(t.replace(/ /g, '_'));
    const summary = await fetchJson(`https://en.wikipedia.org/api/rest_v1/page/summary/${enc}`);
    if (summary?.thumbnail?.source) {
      return summary.thumbnail.source.replace(/\/\d+px-/, '/600px-');
    }
    if (summary?.originalimage?.source) {
      return summary.originalimage.source;
    }

    // 2. MediaWiki pageimages
    const mw = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(
      t
    )}&prop=pageimages&piprop=thumbnail|original&pithumbsize=600&redirects=1&format=json`;
    const data = await fetchJson(mw);
    for (const p of Object.values(data?.query?.pages || {})) {
      if (p?.thumbnail?.source) return p.thumbnail.source;
      if (p?.original?.source) return p.original.source;
    }
  }

  // 3. Fallback: Wikipedia search for the movie article
  const sr = await fetchJson(
    `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
      `${movie.name} ${movie.year} film`
    )}&srlimit=3&format=json`
  );
  for (const hit of sr?.query?.search || []) {
    const mw = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(
      hit.title
    )}&prop=pageimages&piprop=thumbnail|original&pithumbsize=600&redirects=1&format=json`;
    const data = await fetchJson(mw);
    for (const p of Object.values(data?.query?.pages || {})) {
      if (p?.thumbnail?.source) return p.thumbnail.source;
      if (p?.original?.source) return p.original.source;
    }
  }
  return null;
}

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function main() {
  // Reuse less_than_zero.jpg from rdj_movies if present
  const sharedSrc = path.join(ROOT, 'public', 'rdj_movies', 'less_than_zero.jpg');
  const sharedDst = path.join(OUT_DIR, 'less_than_zero.jpg');
  if (fs.existsSync(sharedSrc) && !fs.existsSync(sharedDst)) {
    fs.copyFileSync(sharedSrc, sharedDst);
    console.log('COPIED shared poster: less_than_zero.jpg');
  }

  const missing = [];
  for (const movie of manifest) {
    const dest = path.join(OUT_DIR, `${movie.id}.jpg`);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 3000) {
      console.log(`SKIP (exists): ${movie.name}`);
      continue;
    }
    try {
      const url = await getPosterUrl(movie);
      if (!url) {
        console.log(`MISSING URL: ${movie.name} (${movie.wiki})`);
        missing.push(movie);
        continue;
      }
      let ok = await downloadFile(url, dest);
      if (!ok) {
        const enc = encodeURIComponent(movie.wiki.replace(/ /g, '_'));
        const summary = await fetchJson(`https://en.wikipedia.org/api/rest_v1/page/summary/${enc}`);
        if (summary?.thumbnail?.source) {
          ok = await downloadFile(summary.thumbnail.source, dest);
        }
        if (!ok && summary?.originalimage?.source) {
          ok = await downloadFile(summary.originalimage.source, dest);
        }
      }
      console.log(`${ok ? 'OK' : 'FAIL'}: ${movie.name} -> ${movie.id}.jpg`);
      if (!ok) missing.push(movie);
    } catch (e) {
      console.log(`ERROR: ${movie.name}: ${e.message}`);
      missing.push(movie);
    }
    await sleep(150);
  }
  console.log(`\nDone. Total: ${manifest.length}, Missing: ${missing.length}`);
  if (missing.length) {
    console.log('Missing:', missing.map((m) => `${m.id} (${m.name}, ${m.year})`).join('; '));
  }
}

main();
