import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'public', 'nfl_players');
const MANIFEST_PATH = path.join(__dirname, 'nfl_players_manifest.json');

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

const UA = 'NFLBarChartRace/1.0 (educational project; contact@example.com) Mozilla/5.0';

async function fetchJson(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

async function getWikiImageUrl(wikiTitle) {
  // Try REST summary endpoint first
  try {
    const summaryUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(wikiTitle)}`;
    const data = await fetchJson(summaryUrl);
    if (data.thumbnail?.source) {
      // Upgrade thumbnail width to 640px for crisp rendering without massive files
      return data.thumbnail.source.replace(/\/\d+px-/, '/640px-');
    }
    if (data.originalimage?.source) {
      return data.originalimage.source;
    }
  } catch {
    // Fall through to query API
  }

  // Fallback: MediaWiki pageimages API
  const apiUrl = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(
    wikiTitle
  )}&prop=pageimages&format=json&pithumbsize=640&redirects=1`;
  const data = await fetchJson(apiUrl);
  const pages = data?.query?.pages || {};
  const first = Object.values(pages)[0];
  return first?.thumbnail?.source || null;
}

async function downloadOne(player) {
  const destPath = path.join(OUT_DIR, `${player.id}.jpg`);
  if (fs.existsSync(destPath) && fs.statSync(destPath).size > 4000) {
    console.log(`[SKIP] ${player.id}.jpg already exists`);
    return { id: player.id, ok: true, skipped: true };
  }

  try {
    let imgUrl = await getWikiImageUrl(player.wiki);
    if (!imgUrl) {
      // Fallback: search Wikipedia by player name + "NFL"
      const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
        player.name + ' NFL'
      )}&format=json&srlimit=1`;
      const sData = await fetchJson(searchUrl);
      const hit = sData?.query?.search?.[0]?.title;
      if (hit) {
        imgUrl = await getWikiImageUrl(hit.replace(/ /g, '_'));
      }
    }

    if (!imgUrl) {
      console.warn(`[MISS] No image found for ${player.name} (${player.wiki})`);
      return { id: player.id, ok: false, reason: 'no_image' };
    }

    let imgRes = await fetch(imgUrl, { headers: { 'User-Agent': UA } });
    // If 640px resize failed on Wikimedia, fallback to raw summary thumbnail
    if (!imgRes.ok) {
      const summaryUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(player.wiki)}`;
      const sData = await fetchJson(summaryUrl);
      const fallbackUrl = sData.thumbnail?.source || sData.originalimage?.source;
      if (fallbackUrl) {
        imgRes = await fetch(fallbackUrl, { headers: { 'User-Agent': UA } });
      }
    }

    if (!imgRes.ok) {
      throw new Error(`Image HTTP ${imgRes.status}`);
    }

    const buf = Buffer.from(await imgRes.arrayBuffer());
    if (buf.length < 2000) {
      throw new Error(`Image too small (${buf.length} bytes)`);
    }

    fs.writeFileSync(destPath, buf);
    console.log(`[OK] ${player.id}.jpg (${Math.round(buf.length / 1024)} KB)`);
    return { id: player.id, ok: true, bytes: buf.length };
  } catch (err) {
    console.error(`[FAIL] ${player.id}: ${err.message}`);
    return { id: player.id, ok: false, reason: err.message };
  }
}

async function main() {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  console.log(`Downloading portraits for ${manifest.length} NFL players...`);

  const results = [];
  // Polite concurrency of 3 with brief spacing
  for (let i = 0; i < manifest.length; i++) {
    const r = await downloadOne(manifest[i]);
    results.push(r);
    await new Promise((res) => setTimeout(res, 150));
  }

  const ok = results.filter((r) => r.ok).length;
  const failed = results.filter((r) => !r.ok);
  console.log(`\nDone! ${ok}/${manifest.length} portraits ready.`);
  if (failed.length > 0) {
    console.log('Missing:', failed.map((f) => `${f.id} (${f.reason})`).join(', '));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
