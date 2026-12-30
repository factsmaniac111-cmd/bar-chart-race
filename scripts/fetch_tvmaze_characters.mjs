import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'public', 'genius_characters');

const TARGETS = [
  { id: 'gregory_house', showQuery: 'House M.D.', showMatch: /^House$/i, charMatch: /gregory house/i },
  { id: 'dexter_morgan', showQuery: 'Dexter', showMatch: /^Dexter$/i, charMatch: /dexter morgan/i },
  { id: 'patrick_jane', showQuery: 'The Mentalist', showMatch: /the mentalist/i, charMatch: /patrick jane/i },
  { id: 'shawn_spencer', showQuery: 'Psych', showMatch: /^Psych$/i, charMatch: /shawn spencer/i },
  { id: 'walter_white', showQuery: 'Breaking Bad', showMatch: /breaking bad/i, charMatch: /walter white/i },
  { id: 'sherlock_holmes', showQuery: 'Sherlock', showMatch: /^Sherlock$/i, charMatch: /sherlock holmes/i },
  { id: 'hannibal_lecter', showQuery: 'Hannibal', showMatch: /^Hannibal$/i, charMatch: /hannibal lecter/i },
  { id: 'will_graham', showQuery: 'Hannibal', showMatch: /^Hannibal$/i, charMatch: /will graham/i },
  { id: 'thomas_shelby', showQuery: 'Peaky Blinders', showMatch: /peaky blinders/i, charMatch: /tommy shelby|thomas shelby/i },
  { id: 'saul_goodman', showQuery: 'Better Call Saul', showMatch: /better call saul/i, charMatch: /saul goodman|jimmy mcgill/i },
];

async function main() {
  const manifestPath = path.join(__dirname, 'genius_characters_manifest.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const byId = new Map(manifest.map((m) => [m.id, m]));
  const showCache = new Map();

  for (const t of TARGETS) {
    try {
      let cast;
      if (showCache.has(t.showQuery)) {
        cast = showCache.get(t.showQuery);
      } else {
        const res = await fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(t.showQuery)}`);
        const shows = await res.json();
        const hit = shows.find((s) => t.showMatch.test(s.show.name)) || shows[0];
        if (!hit) {
          console.warn('[NO SHOW]', t.showQuery);
          continue;
        }
        const cRes = await fetch(`https://api.tvmaze.com/shows/${hit.show.id}/cast`);
        cast = await cRes.json();
        showCache.set(t.showQuery, cast);
      }

      const member = cast.find((c) => t.charMatch.test(c.character.name));
      const imgUrl = member?.character?.image?.original || member?.person?.image?.original;
      if (!imgUrl) {
        console.warn('[NO IMG]', t.id);
        continue;
      }
      const isCharImg = Boolean(member?.character?.image?.original);
      const imgRes = await fetch(imgUrl);
      if (!imgRes.ok) continue;
      const buf = Buffer.from(await imgRes.arrayBuffer());
      const ext = /\.png(\?|$)/i.test(imgUrl) ? 'png' : 'jpg';
      const filename = `${t.id}.${ext}`;
      // Remove old opposite ext if exists
      const otherExt = ext === 'png' ? 'jpg' : 'png';
      const oldOther = path.join(OUT, `${t.id}.${otherExt}`);
      if (fs.existsSync(oldOther)) fs.unlinkSync(oldOther);
      fs.writeFileSync(path.join(OUT, filename), buf);

      const prev = byId.get(t.id) || { id: t.id };
      byId.set(t.id, {
        ...prev,
        file: `genius_characters/${filename}`,
        sourceTitle: `${member.character.name} (${member.person.name})${isCharImg ? ' [in-character]' : ' [actor]'}`,
        bytes: buf.length,
        url: imgUrl,
      });
      console.log(`[OK] ${t.id} -> ${filename} (${Math.round(buf.length / 1024)} KB) [${isCharImg ? 'IN-CHAR' : 'ACTOR'}]`);
    } catch (e) {
      console.error(`[FAIL] ${t.id}:`, e.message);
    }
  }

  fs.writeFileSync(manifestPath, JSON.stringify(Array.from(byId.values()), null, 2));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
