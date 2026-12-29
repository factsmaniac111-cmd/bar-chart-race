import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'public', 'nfl_players');
const MANIFEST_PATH = path.join(__dirname, 'nfl_players_manifest.json');

const UA = 'NFLBarChartRaceProject/1.0 (https://github.com/local/bar-chart-race; contact@example.com)';

async function tryEspn(name) {
  const url = `https://site.web.api.espn.com/apis/search/v2?query=${encodeURIComponent(name)}&limit=3&type=player&sport=football&league=nfl`;
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) return null;
  const data = await res.json();
  const items = data?.results?.[0]?.contents || [];
  for (const item of items) {
    const img = item?.image?.default;
    if (img) return img;
    const idMatch = String(item?.id || '').match(/\d+/);
    if (idMatch) {
      return `https://a.espncdn.com/i/headshots/nfl/players/full/${idMatch[0]}.png`;
    }
  }
  return null;
}

async function trySportsDb(name) {
  const url = `https://www.thesportsdb.com/api/v1/json/3/searchplayers.php?p=${encodeURIComponent(name)}`;
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) return null;
  const data = await res.json();
  const players = data?.player || [];
  for (const p of players) {
    if (p?.strSport === 'American Football' || p?.strSport === 'Football') {
      return p.strThumb || p.strCutout || p.strRender || null;
    }
  }
  return players[0]?.strThumb || players[0]?.strCutout || null;
}

async function tryWikiBatch(players) {
  const results = {};
  const titles = players.map((p) => p.wiki).join('|');
  const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(
    titles
  )}&prop=pageimages&format=json&pithumbsize=500&redirects=1`;
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) return results;
  const data = await res.json();
  const norm = {};
  for (const n of data?.query?.normalized || []) norm[n.from] = n.to;
  const redir = {};
  for (const r of data?.query?.redirects || []) redir[r.from] = r.to;
  const pagesByTitle = {};
  for (const pg of Object.values(data?.query?.pages || {})) {
    if (pg?.thumbnail?.source) pagesByTitle[pg.title] = pg.thumbnail.source;
  }
  for (const p of players) {
    let t = p.wiki.replace(/_/g, ' ');
    t = norm[t] || t;
    t = redir[t] || t;
    if (pagesByTitle[t]) results[p.id] = pagesByTitle[t];
  }
  return results;
}

async function main() {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const missing = manifest.filter((p) => {
    const dest = path.join(OUT_DIR, `${p.id}.jpg`);
    return !fs.existsSync(dest) || fs.statSync(dest).size < 4000;
  });

  console.log(`Missing portraits: ${missing.length}/${manifest.length}:`, missing.map((m) => m.id).join(', '));
  if (missing.length === 0) return;

  // Single batched Wikipedia query (1 request total instead of 22!)
  const wikiUrls = await tryWikiBatch(missing);
  console.log(`Wiki batch returned ${Object.keys(wikiUrls).length} URLs`);

  const stillMissing = [];
  for (const player of missing) {
    const destPath = path.join(OUT_DIR, `${player.id}.jpg`);
    const candidates = [
      wikiUrls[player.id],
      await tryEspn(player.name),
      await trySportsDb(player.name),
    ].filter(Boolean);

    let saved = false;
    for (const imgUrl of candidates) {
      try {
        const res = await fetch(imgUrl, { headers: { 'User-Agent': UA } });
        if (!res.ok) continue;
        const buf = Buffer.from(await res.arrayBuffer());
        if (buf.length < 3000) continue;
        fs.writeFileSync(destPath, buf);
        console.log(`[OK] ${player.id}.jpg (${Math.round(buf.length / 1024)} KB) <- ${new URL(imgUrl).hostname}`);
        saved = true;
        break;
      } catch {
        // next
      }
    }

    if (!saved) {
      console.error(`[FAIL] ${player.id}`);
      stillMissing.push(player.id);
    }
  }

  console.log(`\nFinal missing count: ${stillMissing.length}`, stillMissing);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
