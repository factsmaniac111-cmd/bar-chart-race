import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const OUT_DIR = path.join(ROOT, 'public', 'rdj_movies');
fs.mkdirSync(OUT_DIR, { recursive: true });

const manifest = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'rdj_movies_manifest.json'), 'utf8')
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
        // Retry with original REST thumbnail size (in case /600px- failed)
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
