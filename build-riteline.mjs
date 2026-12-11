// build-riteline.mjs: stamps site.config.mjs onto templates/riteline.mjs and assembles dist/riteline/.
// Assets come from work/riteline/ (prepared from Riteline's own Instagram media).
// Run: node build-riteline.mjs
import config from './site.config.mjs';
import { page } from './templates/riteline.mjs';
import { readFileSync, writeFileSync, mkdirSync, cpSync, copyFileSync, readdirSync, rmSync } from 'node:fs';

const W = `work/${config.slug}`;
const OUT = `dist/${config.slug}`;

// ---- the real logo, traced from their Instagram profile image ----
const svg = readFileSync(`${W}/logo-clean.svg`, 'utf8');
const ds = [...svg.matchAll(/<path d="([^"]+)"/g)].map((m) => m[1].replace(/\s+/g, ' ').trim());
if (ds.length !== 33) throw new Error(`expected 33 logo paths, got ${ds.length}`);
const logo = {
  house: ds.slice(0, 8),   // roofline + dormers
  word: ds.slice(8, 16),   // R I T E L I N E
  sub: ds.slice(16),       // ROOFING & EXTERIORS
  viewBox: '40 62 2356 886',
};

rmSync(OUT, { recursive: true, force: true }); // always a clean build: no stale assets ship
mkdirSync(`${OUT}/assets`, { recursive: true });
mkdirSync(`${OUT}/_shared`, { recursive: true });
// hero: their red-sided Charcoal-roof job (IG post DAHo66NI9D_), cropped + graded; plus a tiny pre-blurred copy for the backdrop
for (const f of [config.hero.photo.src, 'hero-blur.jpg', 'process.mp4']) copyFileSync(`${W}/${f}`, `${OUT}/assets/${f}`);
cpSync(`${W}/photos`, `${OUT}/assets/photos`, { recursive: true });
// objection 04: 150 frames of the Charcoal GAF Timberline drone orbit (their reel DQc5voZEeDG, 0 to 19.8s)
cpSync(`${W}/hero-orbit`, `${OUT}/assets/orbit`, { recursive: true });
const orbitCount = readdirSync(`${W}/hero-orbit`).filter((f) => f.endsWith('.jpg')).length;

// favicon: the roofline from their logo, canola gold on prairie-dusk navy
const fav = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#feeaae"/><stop offset=".5" stop-color="#f3bd5c"/><stop offset="1" stop-color="#fbdc93"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="#182a3f"/><svg x="4" y="16" width="56" height="32" viewBox="40 62 2356 380"><g transform="translate(0,970) scale(0.1,-0.1)" fill="url(#g)">${logo.house.map((d) => `<path d="${d}"/>`).join('')}</g></svg></svg>`;
writeFileSync(`${OUT}/assets/favicon.svg`, fav);
// standalone logo files for the client
writeFileSync(`${OUT}/assets/riteline-logo.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${logo.viewBox}"><g transform="translate(0,970) scale(0.1,-0.1)" fill="#16181b">${ds.map((d) => `<path d="${d}"/>`).join('')}</g></svg>`);

writeFileSync(`${OUT}/index.html`, page({ ...config, logo, orbitCount }));
copyFileSync('engine/premium2.css', `${OUT}/_shared/premium2.css`);
copyFileSync('engine/premium2.js', `${OUT}/_shared/premium2.js`);

// guard rails from the design laws
const html = readFileSync(`${OUT}/index.html`, 'utf8');
const visible = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
const problems = [];
if (/—/.test(visible)) problems.push('em dash in copy');
if (/claudecodeclub/i.test(html)) problems.push('claudecodeclub credit present');
console.log(`built ${OUT}/index.html (${(html.length / 1024).toFixed(0)} KB), orbit frames: ${orbitCount}${problems.length ? '  WARN: ' + problems.join(', ') : ''}`);
