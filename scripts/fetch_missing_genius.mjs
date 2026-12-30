import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'public', 'genius_characters');
const MANIFEST_PATH = path.join(__dirname, 'genius_characters_manifest.json');
const UA = 'GeniusCharactersRace/1.0 (educational project; contact@example.com) Mozilla/5.0';

async function download(url, file) {
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 3000) throw new Error(`Tiny file (${buf.length} bytes) for ${file}`);
  fs.writeFileSync(path.join(OUT, file), buf);
  console.log(`[OK] ${file} (${Math.round(buf.length / 1024)} KB) from ${url}`);
  return buf.length;
}

async function fetchAnilist(search, file) {
  const res = await fetch('https://graphql.anilist.co', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'User-Agent': UA,
    },
    body: JSON.stringify({
      query: 'query ($s: String) { Character(search: $s) { name { full } image { large } } }',
      variables: { s: search },
    }),
  });
  if (!res.ok) throw new Error(`AniList HTTP ${res.status} for ${search}`);
  const json = await res.json();
  const c = json?.data?.Character;
  if (!c?.image?.large) throw new Error(`No AniList hit for ${search}: ${JSON.stringify(json)}`);
  const bytes = await download(c.image.large, file);
  return { file: `genius_characters/${file}`, sourceTitle: c.name.full, bytes, url: c.image.large };
}

async function fetchPennBadgley(file) {
  // Try Wikimedia Commons API first, then en.wikipedia MediaWiki API
  const apis = [
    'https://en.wikipedia.org/w/api.php?action=query&titles=Penn_Badgley&prop=pageimages&format=json&pithumbsize=640&redirects=1',
    'https://commons.wikimedia.org/w/api.php?action=query&generator=categorymembers&gcmtitle=Category:Penn_Badgley&gcmtype=file&gcmlimit=10&prop=imageinfo&iiprop=url|size&iiurlwidth=640&format=json',
  ];
  for (const url of apis) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA } });
      if (!res.ok) {
        console.warn(`API ${res.status}: ${url}`);
        continue;
      }
      const data = await res.json();
      const pages = Object.values(data?.query?.pages || {});
      for (const p of pages) {
        const src = p.thumbnail?.source || p.imageinfo?.[0]?.thumburl || p.imageinfo?.[0]?.url;
        if (src && !/svg/i.test(src)) {
          const bytes = await download(src, file);
          return { file: `genius_characters/${file}`, sourceTitle: p.title || 'Penn Badgley', bytes, url: src };
        }
      }
    } catch (e) {
      console.warn(`Error on ${url}:`, e.message);
    }
    await new Promise((r) => setTimeout(r, 1500));
  }
  throw new Error('Could not fetch Penn Badgley portrait');
}

async function main() {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const byId = new Map(manifest.map((m) => [m.id, m]));

  const tasks = [
    ['l_lawliet', () => fetchAnilist('L Lawliet', 'l_lawliet.jpg')],
    ['light_yagami', () => fetchAnilist('Light Yagami', 'light_yagami.jpg')],
    ['ayanokoji_kiyotaka', () => fetchAnilist('Kiyotaka Ayanokouji', 'ayanokoji_kiyotaka.jpg')],
    ['joe_goldberg', () => fetchPennBadgley('joe_goldberg.jpg')],
  ];

  for (const [id, fn] of tasks) {
    try {
      const res = await fn();
      const prev = byId.get(id) || { id };
      byId.set(id, { ...prev, ...res });
    } catch (e) {
      console.error(`[FAIL] ${id}:`, e.message);
    }
  }

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(Array.from(byId.values()), null, 2));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
