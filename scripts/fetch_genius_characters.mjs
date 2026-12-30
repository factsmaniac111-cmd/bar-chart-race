import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'public', 'genius_characters');
fs.mkdirSync(OUT_DIR, { recursive: true });

const UA = 'GeniusCharactersRace/1.0 (educational project; contact@example.com) Mozilla/5.0';

// Ordered list of Wikipedia page candidates per character (prefer character portrait, then actor in role/portrait)
const CHARACTERS = [
  { id: 'gregory_house', name: 'Gregory House', wiki: ['Gregory_House', 'Hugh_Laurie'] },
  { id: 'dexter_morgan', name: 'Dexter Morgan', wiki: ['Dexter_Morgan', 'Michael_C._Hall'] },
  { id: 'patrick_jane', name: 'Patrick Jane', wiki: ['Patrick_Jane', 'Simon_Baker'] },
  { id: 'l_lawliet', name: 'L Lawliet', wiki: ['L_(Death_Note)'] },
  { id: 'light_yagami', name: 'Light Yagami', wiki: ['Light_Yagami'] },
  { id: 'shawn_spencer', name: 'Shawn Spencer', wiki: ['Shawn_Spencer', 'James_Roday_Rodriguez'] },
  { id: 'walter_white', name: 'Walter White', wiki: ['Walter_White_(Breaking_Bad)', 'Bryan_Cranston'] },
  { id: 'sherlock_holmes', name: 'Sherlock Holmes', wiki: ['Sherlock_Holmes_(Sherlock)', 'Benedict_Cumberbatch'] },
  { id: 'hannibal_lecter', name: 'Hannibal Lecter', wiki: ['Hannibal_Lecter_(TV_character)', 'Hannibal_Lecter', 'Mads_Mikkelsen'] },
  { id: 'will_graham', name: 'Will Graham', wiki: ['Will_Graham_(Hannibal)', 'Will_Graham_(character)', 'Hugh_Dancy'] },
  { id: 'rust_cohle', name: 'Rust Cohle', wiki: ['Rust_Cohle', 'Matthew_McConaughey'] },
  { id: 'thomas_shelby', name: 'Thomas Shelby', wiki: ['Tommy_Shelby', 'Cillian_Murphy'] },
  { id: 'saul_goodman', name: 'Saul Goodman', wiki: ['Saul_Goodman', 'Bob_Odenkirk'] },
  { id: 'joe_goldberg', name: 'Joe Goldberg', wiki: ['Joe_Goldberg', 'Penn_Badgley'] },
  { id: 'ayanokoji_kiyotaka', name: 'Ayanokoji Kiyotaka', wiki: ['Classroom_of_the_Elite', 'Kiyotaka_Ayanokoji'] },
];

async function fetchJson(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

async function getWikiImageUrl(wikiTitle) {
  try {
    const summaryUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(wikiTitle)}`;
    const data = await fetchJson(summaryUrl);
    if (data.thumbnail?.source) {
      return {
        url: data.thumbnail.source.replace(/\/\d+px-/, '/640px-'),
        fallback: data.thumbnail.source,
        original: data.originalimage?.source || null,
        title: data.title,
      };
    }
    if (data.originalimage?.source) {
      return { url: data.originalimage.source, fallback: data.originalimage.source, original: data.originalimage.source, title: data.title };
    }
  } catch {
    // fall through
  }

  try {
    const apiUrl = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(wikiTitle)}&prop=pageimages&format=json&pithumbsize=640&redirects=1`;
    const data = await fetchJson(apiUrl);
    const pages = data?.query?.pages || {};
    const first = Object.values(pages)[0];
    if (first?.thumbnail?.source) {
      return { url: first.thumbnail.source, fallback: first.thumbnail.source, original: null, title: first.title };
    }
  } catch {
    // ignore
  }
  return null;
}

async function downloadBuffer(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) return null;
  const ct = res.headers.get('content-type') || '';
  if (!ct.startsWith('image/')) return null;
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 3000) return null;
  return { buf, ct };
}

function extFromCt(ct, url) {
  if (ct.includes('png')) return 'png';
  if (ct.includes('webp')) return 'webp';
  if (url && /\.png(\?|$)/i.test(url)) return 'png';
  if (url && /\.webp(\?|$)/i.test(url)) return 'webp';
  return 'jpg';
}

async function main() {
  const manifest = [];
  for (const ch of CHARACTERS) {
    let found = null;
    for (const wikiTitle of ch.wiki) {
      const info = await getWikiImageUrl(wikiTitle);
      if (!info) continue;
      let dl = await downloadBuffer(info.url);
      let usedUrl = info.url;
      if (!dl && info.fallback && info.fallback !== info.url) {
        dl = await downloadBuffer(info.fallback);
        usedUrl = info.fallback;
      }
      if (!dl && info.original && info.original !== info.url) {
        dl = await downloadBuffer(info.original);
        usedUrl = info.original;
      }
      if (dl) {
        const ext = extFromCt(dl.ct, usedUrl);
        const filename = `${ch.id}.${ext}`;
        const dest = path.join(OUT_DIR, filename);
        fs.writeFileSync(dest, dl.buf);
        found = { id: ch.id, name: ch.name, file: `genius_characters/${filename}`, sourceTitle: info.title, bytes: dl.buf.length, url: usedUrl };
        console.log(`[OK] ${ch.name} -> ${filename} (${Math.round(dl.buf.length / 1024)} KB) from "${info.title}"`);
        break;
      }
    }
    if (!found) {
      console.warn(`[MISS] ${ch.name}`);
      manifest.push({ id: ch.id, name: ch.name, file: null });
    } else {
      manifest.push(found);
    }
  }
  fs.writeFileSync(path.join(__dirname, 'genius_characters_manifest.json'), JSON.stringify(manifest, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
