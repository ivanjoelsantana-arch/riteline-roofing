// templates/riteline.mjs: the Riteline Roofing & Exteriors page.
// Sits on top of the CCC engine (engine/premium2.css + premium2.js: Lenis, GSAP, grain, reveals, split lines).
// Everything brand-specific comes from site.config.mjs. Client JS avoids template literals on purpose.

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const mark = (text, hl) => {
  const t = esc(text);
  if (!hl) return t;
  const h = esc(hl), i = t.indexOf(h);
  return i < 0 ? t : t.slice(0, i) + '<mark>' + h + '</mark>' + t.slice(i + h.length);
};
const initials = (n) => n.replace(/\./g, '').split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
const pad = (n) => String(n).padStart(2, '0');

const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.4l2.95 6.2 6.75.83-4.98 4.66 1.3 6.71L12 17.5l-6.02 3.3 1.3-6.71-4.98-4.66 6.75-.83z"/></svg>';
const stars = `<span class="stars" role="img" aria-label="5 out of 5 stars">${STAR.repeat(5)}</span>`;
const I = {
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5h3l1.5 4.2-2 1.4a11.5 11.5 0 0 0 5.8 5.8l1.4-2 4.2 1.5v3A2.1 2.1 0 0 1 18.3 19.5 15.8 15.8 0 0 1 4.5 5.7 2.1 2.1 0 0 1 6.6 3.5z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12.5l4.6 4.6L19.5 6.8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-5.8-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5.2-6.5 11-6.5 11z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="10" r="2.3" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor"/></svg>',
  prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  ext: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 16L16.5 7.5M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

export const page = (c) => {
  const L = c.logo; // { house:[d], word:[d], sub:[d], viewBox }
  const C = c.contact;
  const R = c.reviews;
  const housePaths = L.house.map((d) => `<path d="${d}"/>`).join('');
  const letterPaths = [...L.word, ...L.sub].map((d) => `<path d="${d}"/>`).join('');
  const logoUse = (cls = '') => `<svg class="rl ${cls}" viewBox="${L.viewBox}" role="img" aria-label="Riteline Roofing &amp; Exteriors"><use href="#rl-logo"/></svg>`;
  const tel = `tel:${C.tel}`;

  const reviewCard = (key, { excerpt = false } = {}) => {
    const r = R[key];
    const text = excerpt && r.ex ? r.ex : r.t;
    return `<blockquote class="rc" data-reveal>
      <div class="rc-top">${stars}<span class="rc-src"><span class="gg"><svg viewBox="0 0 48 48" aria-hidden="true"><use href="#g-logo"/></svg></span><span>Google · ${r.y}</span></span></div>
      ${r.badge ? `<span class="rc-badge">${esc(r.badge)}</span>` : ''}
      <p class="rc-t">${mark(text, r.hl)}</p>
      <div class="rc-by"><span class="av">${initials(r.n)}</span><span><b>${esc(r.n)}</b><i>${r.tag ? esc(r.tag) : r.guide ? 'Local Guide' : 'Verified Google review'}</i></span></div>
    </blockquote>`;
  };

  const carCard = (key) => {
    const r = R[key];
    const long = r.t.length > 240;
    return `<article class="cc${long ? ' long' : ''}">
      <div class="rc-top">${stars}<span class="rc-src"><span class="gg"><svg viewBox="0 0 48 48" aria-hidden="true"><use href="#g-logo"/></svg></span><span>Google · ${r.y}</span></span></div>
      <p class="cc-t">${esc(r.t)}</p>
      ${long ? '<button class="cc-more" type="button">Read full review</button>' : ''}
      <div class="rc-by"><span class="av">${initials(r.n)}</span><span><b>${esc(r.n)}</b><i>${r.tag ? esc(r.tag) : r.guide ? 'Local Guide' : 'Google review'}</i></span></div>
    </article>`;
  };

  const objMedia = (o, i) => {
    if (o.orbit) return '';
    const im = o.img;
    return `<figure class="obj-media${im.inset ? ' has-inset' : ''}" data-reveal>
      <div class="mi"><div class="ms"><img src="assets/photos/${im.src}" alt="${esc(im.cap)}" loading="lazy" decoding="async"></div></div>
      ${im.inset ? `<div class="mi inset"><div class="ms"><img src="assets/photos/${im.inset}" alt="${esc(im.insetCap)}" loading="lazy" decoding="async"></div><span>${esc(im.insetCap)}</span></div>` : ''}
      <figcaption>${esc(im.cap)}</figcaption>
    </figure>`;
  };

  const orbitBlock = (o) => `<div class="orbit" id="orbit">
      <div class="orbit-stick">
        <div class="orbit-frame">
          <canvas role="img" aria-label="Drone orbit around a finished Riteline roof: GAF Timberline shingles in Charcoal"></canvas>
          <div class="orbit-ui"><span class="orbit-live"><i></i>Drone orbit</span><span class="orbit-deg">000°</span></div>
          <div class="orbit-bar"><i></i></div>
          <div class="orbit-hint">${I.arrow}<span>Scroll to fly around</span></div>
        </div>
        <p class="orbit-cap"><b>${esc(o.orbit.cap)}.</b> ${esc(o.orbit.sub)}</p>
      </div>
    </div>`;

  const objections = c.objections.map((o, i) => `
    <article class="obj${o.orbit ? ' obj-orbit' : ''}" id="worry-${i + 1}" data-i="${i}">
      <div class="obj-head"><span class="obj-n">${pad(i + 1)}</span><span class="obj-k">The worry</span><span class="obj-of">${pad(i + 1)} / ${pad(c.objections.length)}</span></div>
      <h3 class="obj-q" data-lines>“${esc(o.q)}”</h3>
      <div class="obj-body">
        <div class="obj-copy" data-reveal>
          <p class="obj-lead">${esc(o.lead)}</p>
          ${o.body.map((p) => `<p>${p}</p>`).join('')}
        </div>
        ${objMedia(o, i)}
      </div>
      ${o.orbit ? orbitBlock(o) : ''}
      <div class="obj-proof">
        <div class="proof-k"><span></span>Answered by ${o.reviews.length > 1 ? 'people' : 'someone'} who had the same worry</div>
        <div class="proof-grid n${o.reviews.length}">${o.reviews.map((k) => reviewCard(k, { excerpt: true })).join('')}</div>
      </div>
    </article>`).join('');

  const onav = c.objections.map((o, i) => `<li><a href="#worry-${i + 1}" data-i="${i}"><span class="n">${pad(i + 1)}</span><span class="t">${esc(o.short)}</span></a></li>`).join('');

  const work = c.work.items.map((w, i) => `<figure class="wp">
      <img src="assets/photos/${w.src}" alt="${esc(w.k + ': ' + w.t)}" loading="lazy" decoding="async">
      <figcaption><span class="wp-n">${pad(i + 1)}</span><span class="wp-k">${esc(w.k)}</span><span class="wp-t">${esc(w.t)}</span></figcaption>
    </figure>`).join('');

  const carousel = c.carousel.map(carCard).join('');

  // deterministic footer particles
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const dots = Array.from({ length: 46 }, () => {
    const s = (1.5 + rnd() * 3.2).toFixed(1);
    return `<i class="fp" style="left:${(rnd() * 100).toFixed(2)}%;bottom:${(rnd() * 30).toFixed(1)}%;width:${s}px;height:${s}px;animation-duration:${(9 + rnd() * 12).toFixed(1)}s;animation-delay:-${(rnd() * 14).toFixed(1)}s;--dx:${((rnd() - 0.5) * 80).toFixed(0)}px;--o:${(0.35 + rnd() * 0.6).toFixed(2)}"></i>`;
  }).join('');

  const ld = {
    '@context': 'https://schema.org', '@type': 'RoofingContractor', name: 'Riteline Roofing & Exteriors',
    telephone: '+1-204-312-0855', url: '', image: `assets/${c.hero.photo.src}`, areaServed: 'Southern Manitoba',
    address: { '@type': 'PostalAddress', streetAddress: C.street, addressLocality: C.town, addressRegion: C.region, postalCode: C.postal, addressCountry: 'CA' },
    sameAs: [C.instagram, C.google],
  };

  return `<!DOCTYPE html>
<html lang="en-CA">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(c.seo.title)}</title>
<meta name="description" content="${esc(c.seo.desc)}">
<meta name="theme-color" content="#182a3f">
<meta property="og:title" content="${esc(c.seo.title)}">
<meta property="og:description" content="${esc(c.seo.desc)}">
<meta property="og:image" content="assets/${c.hero.photo.src}">
<meta property="og:type" content="website">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=${c.font}&display=swap" rel="stylesheet">
<link rel="preload" as="image" href="assets/${c.hero.photo.src}" fetchpriority="high">
<link rel="stylesheet" href="_shared/premium2.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>
:root{
  --bg:${c.bg};--bg2:${c.bg2};--bg3:${c.bg3};--deep:${c.deep};--ink:${c.ink};--muted:${c.muted};--accent:${c.accent};
  --ink2:color-mix(in oklch,var(--ink) 87%,var(--bg));
  --hair:color-mix(in oklch,var(--ink) 13%,transparent);
  --hair2:color-mix(in oklch,var(--ink) 22%,transparent);
  --gold:var(--accent);--gold-hi:oklch(0.94 0.08 92);--gold-lo:oklch(0.64 0.12 66);
  --goldGrad:linear-gradient(100deg,var(--gold-lo) 0%,var(--gold-hi) 18%,var(--gold) 36%,oklch(0.75 0.13 72) 52%,var(--gold-hi) 68%,var(--gold) 84%,var(--gold-lo) 100%);
  --acc:var(--gold);--accSoft:oklch(0.89 0.085 86);--star:var(--gold);
  --steel:oklch(0.87 0.014 245);--steel-hi:oklch(0.965 0.005 245);--steel-lo:oklch(0.6 0.014 245);--steel-dk:oklch(0.42 0.012 250);
  --brushed:linear-gradient(100deg,var(--steel-lo) 0%,var(--steel-hi) 18%,var(--steel) 34%,oklch(0.74 0.013 245) 50%,var(--steel-hi) 66%,var(--steel) 82%,var(--steel-lo) 100%);
  --disp:${c.disp};--sans:${c.sans};
  --ease:cubic-bezier(.16,1,.3,1);--ease2:cubic-bezier(.77,0,.18,1);
  --pad:clamp(20px,4vw,56px);
}
html{background:var(--bg)}
body{background:transparent;color:var(--ink);font-family:var(--sans);font-weight:400;font-size:17px;line-height:1.65;-webkit-font-smoothing:antialiased;overflow-x:hidden;cursor:auto}
.cur,.cur-r{display:none!important}
html.lock,html.lock body{overflow:hidden}
a{color:inherit;text-decoration:none}
::selection{background:var(--gold);color:oklch(0.22 0.04 254)}
img{max-width:100%;display:block}
b,strong{font-weight:700;color:var(--ink)}
em{font-style:italic}
.wrap{max-width:1320px;margin:0 auto;padding:0 var(--pad)}
.k{font-size:11.5px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;color:var(--acc);display:inline-flex;align-items:center;gap:12px}
.k::before{content:"";width:28px;height:1px;background:var(--goldGrad)}
.h2{font-family:var(--disp);font-weight:400;font-size:clamp(42px,5.7vw,88px);line-height:1;letter-spacing:-.012em;margin:22px 0 0;text-wrap:balance}
.h2 em,.h1 em{color:var(--accSoft)}
.split-line{padding:0 .05em .12em;margin:0 -.05em -.12em}
.defs{position:absolute;width:0;height:0;overflow:hidden}
.rl{display:block;fill:url(#steelG)}
.stars{display:inline-flex;gap:3px}.stars svg{width:15px;height:15px;fill:var(--star)}

/* ambient light: blue-hour pools drifting behind every dark section (light sections sit on top) */
body::before{content:"";position:fixed;inset:-12%;z-index:-1;pointer-events:none;background:
  radial-gradient(36% 44% at 8% 10%,oklch(0.47 0.1 252 / .6),transparent 70%),
  radial-gradient(40% 48% at 94% 24%,oklch(0.52 0.08 222 / .34),transparent 70%),
  radial-gradient(46% 40% at 70% 98%,oklch(0.64 0.11 72 / .17),transparent 70%),
  radial-gradient(60% 60% at 30% 72%,oklch(0.22 0.05 262 / .5),transparent 72%);
  animation:meshDrift 30s ease-in-out infinite}
.grade{opacity:.45}
/* Full-screen overlays, made cheap to scroll under. The engine's grain was 4x the screen and blended
   (mix-blend-mode) against every pixel below it on every frame, and so was the vignette. Same look, plain layers. */
.grain{inset:-8%;mix-blend-mode:normal;opacity:.028}
.grade{mix-blend-mode:normal}
/* scroll progress bar: GPU-driven by the scroll itself where supported (the engine resized it on every scroll event) */
@supports (animation-timeline: scroll()){
  .sprog{width:100%!important;transform-origin:0 50%;transform:scaleX(0);animation:sprogGrow linear both;animation-timeline:scroll(root block)}
  @keyframes sprogGrow{to{transform:scaleX(1)}}
}
/* limestone sections: same components, re-themed by scoped tokens */
.light{--bg:${c.light};--bg2:oklch(0.993 0.003 85);--bg3:oklch(0.93 0.01 85);--ink:oklch(0.26 0.045 254);--ink2:oklch(0.37 0.04 254);--muted:oklch(0.5 0.03 254);--hair:oklch(0.26 0.045 254 / .12);--hair2:oklch(0.26 0.045 254 / .2);--acc:oklch(0.6 0.13 66);--accSoft:oklch(0.6 0.13 66);--star:oklch(0.76 0.15 74);position:relative;background:var(--bg);color:var(--ink)}
.light::before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(50% 60% at 85% 10%,oklch(0.9 0.05 85 / .55),transparent 70%),radial-gradient(40% 50% at 5% 90%,oklch(0.9 0.03 250 / .5),transparent 70%)}
.light>*{position:relative}
/* blueprint grid: precision, quietly */
.bp{position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(oklch(0.9 0.04 250 / .06) 1px,transparent 1px),linear-gradient(90deg,oklch(0.9 0.04 250 / .06) 1px,transparent 1px);background-size:96px 96px;background-position:center top;-webkit-mask-image:radial-gradient(70% 60% at 50% 30%,oklch(0 0 0),transparent);mask-image:radial-gradient(70% 60% at 50% 30%,oklch(0 0 0),transparent)}
@keyframes meshDrift{0%,100%{transform:translate3d(0,0,0) scale(1)}50%{transform:translate3d(-2%,1.4%,0) scale(1.04)}}

/* ---------- buttons ---------- */
.btn{position:relative;display:inline-flex;align-items:center;gap:12px;height:58px;padding:0 30px;border-radius:999px;font-weight:700;font-size:15px;letter-spacing:.01em;white-space:nowrap;transition:transform .5s var(--ease),box-shadow .5s var(--ease),background-color .3s;overflow:hidden;isolation:isolate}
.btn svg{width:18px;height:18px;flex:none;transition:transform .5s var(--ease)}
.btn:hover svg{transform:translateX(3px)}
.btn-gold{color:oklch(0.22 0.045 254);background:var(--goldGrad);background-size:200% 100%;box-shadow:inset 0 1px 0 oklch(0.98 0.05 95 / .9),inset 0 -1px 0 oklch(0.5 0.1 60 / .5),0 14px 40px -14px oklch(0.78 0.14 75 / .6)}
.btn-gold::before{content:"";position:absolute;inset:0;z-index:-1;background:repeating-linear-gradient(90deg,oklch(1 0 0 / .07) 0 1px,transparent 1px 3px)}
.btn-gold::after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;z-index:-1;background:linear-gradient(100deg,transparent,oklch(0.99 0.03 95 / .85),transparent);transform:translateX(0) skewX(-18deg);animation:sheen 5.5s var(--ease) infinite;will-change:transform}
@keyframes sheen{0%,62%{transform:translateX(0) skewX(-18deg)}100%{transform:translateX(475%) skewX(-18deg)}}
.btn-gold:hover{box-shadow:inset 0 1px 0 oklch(0.98 0.05 95 / .9),inset 0 -1px 0 oklch(0.5 0.1 60 / .5),0 22px 54px -14px oklch(0.8 0.14 75 / .75)}
.btn-ghost{color:var(--ink);border:1px solid var(--hair2);background:color-mix(in oklch,var(--bg) 40%,transparent);backdrop-filter:blur(10px)}
.btn-ghost:hover{border-color:color-mix(in oklch,var(--acc) 70%,transparent)}
.btn-sm{height:44px;padding:0 20px;font-size:13.5px}

/* ---------- loader ---------- */
#loader{position:fixed;inset:0;z-index:10000;pointer-events:all}
#loader .ld-p{position:absolute;inset:0;background:var(--bg);transition:transform 1.25s var(--ease2)}
#loader .ld-p::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(90deg,oklch(1 0 0 / .014) 0 1px,transparent 1px 4px),radial-gradient(50% 44% at 50% 40%,oklch(0.5 0.09 250 / .42),transparent 70%),radial-gradient(30% 26% at 50% 34%,oklch(0.7 0.11 78 / .12),transparent 70%)}
#loader .ld-top{clip-path:polygon(0 0,100% 0,100% 80%,50% 61%,0 80%)}
#loader .ld-bot{clip-path:polygon(0 80%,50% 61%,100% 80%,100% 100%,0 100%)}
#loader.open .ld-top{transform:translateY(-102%)}
#loader.open .ld-bot{transform:translateY(102%)}
#loader .ld-seam{position:absolute;inset:0;width:100%;height:100%;z-index:3;pointer-events:none;overflow:visible}
#loader .ld-seam polyline{fill:none;stroke:var(--gold-hi);stroke-width:1.6;stroke-dasharray:1;stroke-dashoffset:1;filter:drop-shadow(0 0 7px oklch(0.85 0.13 80 / .9))}
#loader.seam .ld-seam polyline{stroke-dashoffset:0;transition:stroke-dashoffset .62s var(--ease2)}
#loader.open .ld-seam{opacity:0;transition:opacity .4s .25s}
#loader .ld-c{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);width:min(580px,80vw);z-index:4;transition:opacity .5s var(--ease),transform .9s var(--ease)}
#loader.open .ld-c{opacity:0;transform:translate(-50%,-58%) scale(.97)}
.ld-logo{width:100%;height:auto;overflow:visible}
.ld-logo path{fill:url(#ldSteel)}
.ld-logo .h path{fill:url(#ldGold);stroke:var(--gold-hi);stroke-width:46;fill-opacity:0;stroke-dasharray:1;stroke-dashoffset:1}
.ld-logo .w path{opacity:0;transform:translateY(-520px)}
.ld-logo .s path{opacity:0}
#loader.go .ld-logo .h path{animation:draw 1.5s var(--ease2) forwards,fillIn .9s var(--ease) forwards;animation-delay:calc(var(--i)*70ms),calc(1.05s + var(--i)*40ms)}
#loader.go .ld-logo .w path{transition:opacity .9s var(--ease),transform 1.1s var(--ease);transition-delay:calc(.95s + var(--i)*65ms);opacity:1;transform:none}
#loader.go .ld-logo .s path{transition:opacity .8s var(--ease);transition-delay:calc(1.55s + var(--i)*22ms);opacity:1}
@keyframes draw{to{stroke-dashoffset:0}}
@keyframes fillIn{to{fill-opacity:1;stroke-width:0}}
.ld-meta{display:flex;justify-content:space-between;align-items:baseline;margin-top:clamp(26px,4vh,42px);font-size:11px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;color:var(--muted);opacity:0;transition:opacity .8s .5s}
#loader.go .ld-meta{opacity:1}
.ld-meta b{color:var(--ink);font-weight:700}
.ld-pct{font-family:var(--disp);font-size:26px;letter-spacing:.02em;text-transform:none;color:var(--ink);font-weight:400;font-variant-numeric:tabular-nums}
.ld-line{position:relative;height:1px;margin-top:12px;background:var(--hair)}
.ld-line i{position:absolute;left:0;top:0;height:1px;width:0;background:var(--goldGrad);box-shadow:0 0 12px oklch(0.83 0.13 80 / .55)}
#loader.snap .ld-line{animation:snap .55s cubic-bezier(.3,1.6,.4,1)}
#loader.snap .ld-line i{background:var(--gold-hi);box-shadow:0 0 18px oklch(0.88 0.12 85 / .95)}
@keyframes snap{0%{transform:translateY(0) scaleY(1)}18%{transform:translateY(-5px) scaleY(2.2)}40%{transform:translateY(3px)}62%{transform:translateY(-1.5px)}100%{transform:none}}
.ld-tag{margin-top:16px;text-align:center;font-family:var(--disp);font-style:italic;font-size:19px;color:var(--muted);opacity:0;transition:opacity .6s}
#loader.snap .ld-tag{opacity:1}

/* ---------- nav ---------- */
#nav{position:fixed;inset:0 0 auto 0;z-index:80;display:flex;align-items:center;justify-content:space-between;gap:24px;padding:22px var(--pad);transition:padding .5s var(--ease),background-color .5s,border-color .5s,transform .6s var(--ease);border-bottom:1px solid transparent;transform:translateY(-110%)}
body.ready #nav{transform:none}
#nav.solid{padding-top:12px;padding-bottom:12px;background:color-mix(in oklch,var(--bg) 80%,transparent);backdrop-filter:blur(16px) saturate(1.2);-webkit-backdrop-filter:blur(16px) saturate(1.2);border-color:var(--hair)}
#nav .brand .rl{height:46px;width:auto;transition:height .5s var(--ease);filter:drop-shadow(0 2px 14px oklch(0.1 0.01 255 / .6))}
#nav.solid .brand .rl{height:38px}
.nl{display:flex;gap:34px;font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:color-mix(in oklch,var(--ink) 78%,transparent)}
.nl a{position:relative;padding:6px 0}.nl a::after{content:"";position:absolute;left:0;right:0;bottom:0;height:1px;background:var(--goldGrad);transform:scaleX(0);transform-origin:right;transition:transform .5s var(--ease)}
.nl a:hover{color:var(--ink)}.nl a:hover::after{transform:scaleX(1);transform-origin:left}
.nr{display:flex;align-items:center;gap:22px}
.nphone{display:inline-flex;align-items:center;gap:9px;font-weight:700;font-size:14.5px;letter-spacing:.02em}
.nphone svg{width:17px;height:17px;color:var(--acc)}

/* ---------- hero ---------- */
/* hero: their own finished roof, framed sharp at near-native size over a blurred, colour-washed copy of itself */
.hero{position:relative;min-height:max(100svh,700px);display:flex;flex-direction:column;overflow:hidden;background:var(--deep)}
.hero-bg{position:absolute;inset:-8%;z-index:0;pointer-events:none}
.hero-bg img{width:100%;height:100%;object-fit:cover;opacity:.85}
.hero-bg::after{content:"";position:absolute;inset:0;background:
  linear-gradient(90deg,var(--deep) 6%,oklch(0.235 0.04 256 / .88) 36%,oklch(0.26 0.045 254 / .38) 66%,oklch(0.28 0.046 254 / .12) 100%),
  linear-gradient(0deg,var(--deep) 3%,transparent 36%),
  linear-gradient(180deg,oklch(0.235 0.04 256 / .7),transparent 26%)}
.hero-grid{position:relative;z-index:2;flex:1;width:100%;display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:clamp(40px,5vw,96px);align-items:center;padding-top:clamp(112px,15vh,150px);padding-bottom:clamp(96px,13vh,130px)}
.hero-in{position:relative}
.hero-card{position:relative;margin:0;justify-self:end;width:min(100%,calc((100svh - 250px)*.8),560px);aspect-ratio:4/5}
.hero-card::before{content:"";position:absolute;inset:-14px;border-radius:36px;border:1px solid oklch(0.83 0.13 80 / .34);opacity:0;transform:scale(.97);transition:opacity 1.2s var(--ease) 1.2s,transform 1.6s var(--ease) 1.2s;pointer-events:none}
body.ready .hero-card::before{opacity:1;transform:none}
.hero-card::after{content:"";position:absolute;inset:-16% -24%;z-index:-1;pointer-events:none;background:radial-gradient(closest-side,oklch(0.58 0.12 245 / .5),oklch(0.5 0.1 250 / .18) 55%,transparent 75%);opacity:0;transition:opacity 2s var(--ease) .6s}
body.ready .hero-card::after{opacity:1}
.hc-img{position:absolute;inset:0;border-radius:24px;overflow:hidden;background:var(--bg2);clip-path:inset(100% 0 0 0 round 24px);transition:clip-path 1.7s var(--ease2) .1s;box-shadow:0 70px 120px -50px oklch(0.1 0.04 260 / .9)}
body.ready .hc-img{clip-path:inset(0 0 0 0 round 24px)}
.hc-img img{width:100%;height:100%;object-fit:cover;scale:1.2;transition:scale 2.6s var(--ease) .1s}
body.ready .hc-img img{scale:1.03}
.hc-img::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(0deg,oklch(0.2 0.04 256 / .5),transparent 28%)}
.hc-cap{position:absolute;left:18px;bottom:18px;z-index:2;display:inline-flex;align-items:center;gap:10px;padding:9px 15px 9px 13px;border-radius:999px;background:oklch(0.22 0.045 256 / .82);border:1px solid var(--hair2);font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;opacity:0;transition:opacity 1s 1.5s}
body.ready .hc-cap{opacity:1}
.hc-cap i{width:7px;height:7px;border-radius:50%;background:var(--gold);box-shadow:0 0 0 4px oklch(0.83 0.13 80 / .22)}
.hc-badge{position:absolute;left:-64px;top:12%;z-index:3;display:flex;align-items:center;gap:16px;padding:16px 22px 16px 18px;border-radius:20px;background:linear-gradient(155deg,oklch(0.38 0.05 252 / .9),oklch(0.27 0.045 256 / .88));border:1px solid var(--hair2);box-shadow:inset 0 1px 0 oklch(1 0 0 / .08),0 30px 70px -26px oklch(0.1 0.04 260 / .75);opacity:0;transform:translateY(18px);transition:opacity 1s var(--ease) 1.25s,transform 1.3s var(--ease) 1.25s,border-color .4s}
body.ready .hc-badge{opacity:1;transform:none}
.hc-badge:hover{border-color:oklch(0.83 0.13 80 / .55)}
.hc-badge .n{font-family:var(--disp);font-size:54px;line-height:.85;letter-spacing:-.02em}
.hc-badge .stars svg{width:14px;height:14px}
.hc-badge small{display:block;margin-top:7px;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--ink2)}
.hero-eye .loc{display:inline-flex;align-items:center;gap:12px}
.hero-eye .loc::before{content:"";width:28px;height:1px;background:var(--goldGrad)}
@media (min-width:861px){.hero .hero-eye .g{display:none}}
@media (min-width:861px) and (hover:hover) and (pointer:fine){.hero-in{will-change:transform,opacity}}
.hero .btn-ghost{backdrop-filter:none;-webkit-backdrop-filter:none;background:color-mix(in oklch,var(--bg) 62%,transparent)}
body.settled .hc-img{clip-path:none}
.footfx:not(.on) *{animation-play-state:paused}
.orbit:not(.vis) .orbit-live i,.orbit:not(.vis) .orbit-hint svg{animation-play-state:paused}
.hero-eye{display:flex;flex-wrap:wrap;align-items:center;gap:14px 18px;font-size:12px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:var(--ink2);text-shadow:0 1px 12px oklch(0.15 0.04 256 / .85)}
.hero-eye .g{display:inline-flex;align-items:center;gap:10px;padding:8px 14px 8px 12px;border:1px solid var(--hair2);border-radius:999px;background:color-mix(in oklch,var(--bg) 72%,transparent);letter-spacing:.08em;text-transform:none;font-size:13px}
.hero-eye .g b{font-size:14px}
.h1{font-family:var(--disp);font-weight:400;font-size:clamp(40px,min(4.3vw,7.6vh),76px);line-height:1;letter-spacing:-.012em;margin:24px 0 0;max-width:13.2em;text-shadow:0 4px 50px oklch(0.12 0.01 255 / .55)}
.h1 .ln{display:block;overflow:hidden;padding:0 .05em .1em;margin:0 -.05em -.1em}
.h1 .ln>span{display:block;transform:translateY(108%);transition:transform 1.3s var(--ease);text-wrap:balance}
body.ready .h1 .ln>span{transform:none}
.h1 .ln:nth-child(2)>span{transition-delay:.12s}.h1 .ln:nth-child(3)>span{transition-delay:.24s}
.hero-by{margin-top:18px;font-size:12.5px;font-weight:600;letter-spacing:.06em;color:var(--muted)}
.hero-by b{color:var(--ink2)}
.hero-sub{max-width:52ch;margin-top:22px;font-size:clamp(16px,1.25vw,18.5px);color:var(--ink2)}
.hero-ctas{display:flex;flex-wrap:wrap;gap:14px;margin-top:34px}
.hero-fade{opacity:0;transform:translateY(22px);transition:opacity 1.2s var(--ease),transform 1.2s var(--ease)}
body.ready .hero-fade{opacity:1;transform:none}
body.ready .hero-fade.d1{transition-delay:.45s}body.ready .hero-fade.d2{transition-delay:.6s}body.ready .hero-fade.d3{transition-delay:.75s}body.ready .hero-fade.d4{transition-delay:.9s}
.ticker{position:absolute;left:0;right:0;bottom:0;z-index:3;border-top:1px solid var(--hair);background:color-mix(in oklch,var(--deep) 72%,transparent);overflow:hidden;white-space:nowrap}
.ticker-in{display:inline-flex;animation:tick 48s linear infinite;padding:17px 0}
.ticker span{font-size:12px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:var(--ink2);padding:0 26px;display:inline-flex;align-items:center;gap:26px}
.ticker span::after{content:"";width:5px;height:5px;transform:rotate(45deg);background:var(--goldGrad)}
@keyframes tick{to{transform:translateX(-50%)}}

/* ---------- problem ---------- */
.problem{position:relative;padding:clamp(130px,20vh,230px) 0 clamp(110px,16vh,190px)}
.problem .grid{display:grid;grid-template-columns:1.25fr 1fr;gap:clamp(40px,7vw,120px);align-items:end}
.problem .lede{font-size:clamp(18px,1.5vw,21px);color:var(--ink2);margin:0 0 30px}
.fears{list-style:none;margin:0;padding:0;border-top:1px solid var(--hair)}
.fears li{position:relative;padding:20px 0;border-bottom:1px solid var(--hair);font-family:var(--disp);font-size:clamp(24px,2.3vw,34px);line-height:1.15;color:var(--ink2)}
.fears li span{position:relative;display:inline}
.fears li span::after{content:"";position:absolute;left:-2%;right:-2%;top:56%;height:2px;background:var(--goldGrad);transform:scaleX(0);transform-origin:left;transition:transform 1.1s var(--ease2);transition-delay:inherit}
.fears li.in span::after{transform:scaleX(1)}
.fears li.in{color:var(--muted)}
.problem .close{margin-top:clamp(60px,9vh,100px);max-width:62ch;font-size:clamp(18px,1.45vw,21px);color:var(--ink2);border-left:1px solid var(--hair2);padding-left:28px}

/* ---------- objections ---------- */
.objs{position:relative;padding:clamp(60px,10vh,120px) 0 clamp(80px,12vh,140px)}
.objs>.wrap,.objs>.objs-grid{position:relative}
.objs-head{padding-bottom:clamp(50px,8vh,90px)}
.objs-head .h2{max-width:13.5em}
.objs-grid{display:grid;grid-template-columns:minmax(230px,290px) minmax(0,1fr);gap:clamp(40px,6vw,100px);max-width:1320px;margin:0 auto;padding:0 var(--pad)}
.onav-in{position:sticky;top:112px;padding-top:clamp(70px,11vh,130px)}
.onav-k{font-size:11px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;color:var(--muted);margin-bottom:18px}
.onav ol{list-style:none;margin:0;padding:0;position:relative}
.onav ol::before{content:"";position:absolute;left:0;top:0;bottom:0;width:1px;background:var(--hair)}
.onav .prog{position:absolute;left:0;top:0;width:1px;height:100%;background:linear-gradient(180deg,var(--gold-hi),var(--gold));transform-origin:top;transform:scaleY(0);box-shadow:0 0 10px oklch(0.83 0.13 80 / .6)}
.onav li a{display:flex;gap:14px;align-items:baseline;padding:11px 0 11px 22px;color:var(--muted);font-size:14.5px;font-weight:600;line-height:1.35;transition:color .4s}
.onav li a .n{font-size:11px;letter-spacing:.14em;color:color-mix(in oklch,var(--muted) 70%,transparent);font-variant-numeric:tabular-nums;transition:color .4s}
.onav li a:hover{color:var(--ink2)}
.onav li a.on{color:var(--ink)}.onav li a.on .n{color:var(--acc)}
.onav-cta{margin-top:30px}
.obj{padding:clamp(70px,11vh,130px) 0;border-top:1px solid var(--hair)}
.obj:first-child{border-top:0}
.obj-head{display:flex;align-items:center;gap:16px;font-size:11.5px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;color:var(--muted)}
.obj-n{font-family:var(--disp);font-size:20px;letter-spacing:0;color:var(--acc);text-transform:none}
.obj-head::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,var(--hair2),transparent)}
.obj-of{order:3;display:none}
.obj-q{font-family:var(--disp);font-weight:400;font-size:clamp(36px,4.3vw,66px);line-height:1.02;letter-spacing:-.012em;margin:26px 0 0;max-width:20ch;text-wrap:balance}
.obj-body{display:grid;grid-template-columns:1.05fr .95fr;gap:clamp(30px,4vw,64px);margin-top:clamp(34px,5vh,56px);align-items:start}
.obj-orbit .obj-body{grid-template-columns:1fr;max-width:66ch}
.obj-lead{font-size:clamp(20px,1.7vw,24px);font-weight:700;line-height:1.3;color:var(--ink);margin:0 0 18px;letter-spacing:-.005em}
.obj-copy p{margin:0 0 16px;color:var(--ink2)}
.obj-copy p:last-child{margin-bottom:0}
.obj-media{margin:0;position:relative}
.obj-media .mi{position:relative;overflow:hidden;border-radius:16px;aspect-ratio:4/5}
/* .ms = the photo's own sliding sheet; the photo never moves while the page scrolls */
.obj-media .ms{position:absolute;inset:0;overflow:hidden;background:var(--bg2)}
.obj-media .ms>img{width:100%;height:100%;object-fit:cover}
.obj-media figcaption{margin-top:14px;font-size:12.5px;color:var(--muted);letter-spacing:.02em;display:flex;gap:10px;align-items:center}
.obj-media figcaption::before{content:"";width:18px;height:1px;background:var(--goldGrad)}
.obj-media.has-inset{padding-bottom:12%}
.obj-media .mi.inset{position:absolute;width:48%;aspect-ratio:1;left:-10%;bottom:0;border:6px solid var(--bg);border-radius:14px;box-shadow:0 30px 60px -20px oklch(0.08 0.01 255 / .8)}
.obj-media .mi.inset span{position:absolute;left:12px;bottom:10px;font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--ink);text-shadow:0 1px 12px oklch(0.1 0.01 255 / .9)}
.obj-media.has-inset figcaption{position:absolute;right:0;bottom:0;margin:0;width:46%}
/* wipe reveal for photos, built from transforms only so it runs on the GPU and never fights the scroll:
   the sheet slides up inside the frame while the photo counter-slides, so the photo itself stays put */
.obj-media[data-reveal],.obj-media[data-reveal].in{opacity:1;transform:none}
.obj-media[data-reveal] .mi:not(.inset) .ms{transform:translate3d(0,100%,0);transition:transform 1.5s var(--ease2)}
.obj-media[data-reveal] .mi:not(.inset) .ms>img{translate:0 -100%;transition:translate 1.5s var(--ease2),scale 2.2s var(--ease)}
.obj-media[data-reveal] .ms>img{scale:1.16;transition:scale 2.2s var(--ease)}
.obj-media[data-reveal].in .mi .ms{transform:none}
.obj-media[data-reveal].in .mi .ms>img{translate:none;scale:1}
.obj-media[data-reveal] .mi.inset{opacity:0;transform:translate3d(0,36px,0);transition:opacity 1s var(--ease) .45s,transform 1.4s var(--ease) .45s}
.obj-media[data-reveal].in .mi.inset{opacity:1;transform:none}
.obj-media figcaption{opacity:0;transition:opacity 1s .6s}.obj-media.in figcaption{opacity:1}
.obj-proof{margin-top:clamp(44px,6vh,70px)}
.proof-k{display:flex;align-items:center;gap:14px;font-size:11.5px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:var(--acc);margin-bottom:20px}
.proof-k span{width:8px;height:8px;border-radius:50%;background:var(--gold);box-shadow:0 0 0 4px oklch(0.83 0.13 80 / .18)}
.proof-grid{display:grid;gap:18px}
.proof-grid.n2{grid-template-columns:1fr 1fr}
.proof-grid.n1{max-width:640px}
.rc{position:relative;margin:0;padding:28px 28px 24px;border-radius:18px;background:linear-gradient(165deg,oklch(0.37 0.05 252 / .72),oklch(0.3 0.045 254 / .62));border:1px solid var(--hair);box-shadow:inset 0 1px 0 oklch(1 0 0 / .07),0 30px 60px -34px oklch(0.12 0.04 260 / .7);display:flex;flex-direction:column;gap:16px}
.rc::before{content:"”";position:absolute;right:24px;bottom:-30px;font-family:var(--disp);font-size:130px;line-height:1;color:oklch(0.83 0.13 80 / .16);pointer-events:none}
.rc-top{display:flex;align-items:center;justify-content:space-between;gap:12px}
.rc-src{display:inline-flex;align-items:center;gap:10px;font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--muted);white-space:nowrap}
.gg{flex:none;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:oklch(0.985 0.004 90);box-shadow:inset 0 0 0 1px oklch(0.26 0.045 254 / .1),0 4px 12px -4px oklch(0.15 0.04 256 / .4)}
.gg svg{width:17px;height:17px;display:block}
.rc-t{margin:0;font-size:16.5px;line-height:1.62;color:var(--ink2);flex:1}
.rc-t mark{background:none;color:var(--ink);font-weight:600;background-image:var(--goldGrad);background-repeat:no-repeat;background-size:0% 1.5px;background-position:0 100%;transition:background-size 1.4s var(--ease2) .35s;padding-bottom:2px}
.rc.in .rc-t mark{background-size:100% 1.5px}
.rc-by{display:flex;align-items:center;gap:13px;padding-top:16px;border-top:1px solid var(--hair)}
.rc-by b{display:block;font-size:14.5px;line-height:1.2}
.rc-by i{display:block;font-style:normal;font-size:12px;color:var(--muted);margin-top:3px}
.av{flex:none;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:var(--goldGrad);color:oklch(0.24 0.045 254);font-size:13px;font-weight:800;letter-spacing:.02em;box-shadow:inset 0 1px 0 oklch(0.99 0 0 / .7)}
.rc-badge{align-self:flex-start;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;padding:6px 11px;border-radius:999px;border:1px dashed oklch(0.83 0.13 80 / .5);color:var(--acc)}

/* drone orbit scrub (objection 04) */
.orbit{position:relative;height:230vh;margin-top:clamp(40px,6vh,70px)}
.orbit-stick{position:sticky;top:max(96px,12vh)}
.orbit-frame{position:relative;aspect-ratio:16/9;border-radius:20px;overflow:hidden;background:var(--bg2);border:1px solid var(--hair);box-shadow:0 50px 100px -40px oklch(0.12 0.04 260 / .8)}
.orbit-frame canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.orbit-frame::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,oklch(0.22 0.045 256 / .5),transparent 24%,transparent 72%,oklch(0.22 0.045 256 / .5));border-radius:inherit}
.orbit-ui{position:absolute;left:20px;right:20px;top:16px;z-index:2;display:flex;justify-content:space-between;align-items:center;font-size:11px;font-weight:700;letter-spacing:.2em;text-transform:uppercase}
.orbit-live{display:inline-flex;align-items:center;gap:9px}
.orbit-live i{width:7px;height:7px;border-radius:50%;background:oklch(0.72 0.17 25);box-shadow:0 0 0 0 oklch(0.72 0.17 25 / .6);animation:live 2s infinite}
@keyframes live{70%{box-shadow:0 0 0 8px oklch(0.72 0.17 25 / 0)}100%{box-shadow:0 0 0 0 oklch(0.72 0.17 25 / 0)}}
@keyframes nudge{50%{transform:rotate(90deg) translateX(4px)}}
.orbit-deg{font-family:var(--disp);font-size:22px;letter-spacing:.02em;font-variant-numeric:tabular-nums;text-transform:none;font-weight:400}
.orbit-bar{position:absolute;left:20px;right:20px;bottom:18px;height:2px;border-radius:2px;background:oklch(1 0 0 / .16);z-index:2;overflow:hidden}
.orbit-bar i{position:absolute;inset:0;background:var(--goldGrad);transform-origin:left;transform:scaleX(0)}
.orbit-hint{position:absolute;left:50%;bottom:36px;transform:translateX(-50%);z-index:2;display:flex;align-items:center;gap:10px;font-size:11px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;padding:9px 16px;border-radius:999px;background:oklch(0.24 0.045 256 / .6);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid var(--hair2);transition:opacity .5s}
.orbit-hint svg{width:15px;height:15px;color:var(--gold);transform:rotate(90deg);animation:nudge 1.6s ease-in-out infinite}
.orbit.moved .orbit-hint{opacity:0}
.orbit-cap{margin:16px 0 0;font-size:13.5px;color:var(--muted)}
.orbit-cap b{color:var(--ink);font-weight:700}

/* mid CTA */
.midcta{padding:clamp(90px,14vh,150px) 0;border-top:1px solid var(--hair);border-bottom:1px solid var(--hair);background:linear-gradient(180deg,oklch(0.34 0.05 252 / .8),oklch(0.28 0.046 254 / .4));position:relative;overflow:hidden}
.midcta::before{content:"";position:absolute;left:58%;top:-50%;width:70vw;height:70vw;transform:translateX(-50%);background:radial-gradient(closest-side,oklch(0.75 0.13 75 / .2),transparent);pointer-events:none}
.midcta .mc-in{position:relative;display:grid;grid-template-columns:1.2fr .8fr;gap:50px;align-items:end}
.midcta .h2{font-size:clamp(38px,4.6vw,70px);margin:0}
.midcta p{color:var(--ink2);margin:0 0 26px;max-width:44ch}
.midcta .acts{display:flex;flex-wrap:wrap;gap:12px}

/* ---------- work (horizontal pan) ---------- */
.work{position:relative;overflow:hidden;background:radial-gradient(60% 70% at 18% 50%,oklch(0.4 0.09 252 / .5),transparent 70%),radial-gradient(40% 50% at 90% 80%,oklch(0.6 0.1 72 / .12),transparent 70%),var(--deep)}
.work-pin{height:100svh;display:flex;align-items:center}
.work-track{display:flex;align-items:center;gap:clamp(16px,2vw,28px);padding:0 var(--pad);will-change:transform}
.work-intro{flex:0 0 min(500px,82vw);padding-right:clamp(10px,3vw,50px)}
.work-intro .h2{font-size:clamp(40px,4.8vw,76px)}
.work-intro p{color:var(--ink2);margin:22px 0 0;max-width:36ch}
.work-intro .drag{margin-top:30px;display:inline-flex;align-items:center;gap:12px;font-size:11.5px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:var(--muted)}
.work-intro .d-mob{display:none}
.work-intro .drag svg{width:18px;height:18px;color:var(--acc);animation:nudge2 1.6s ease-in-out infinite}
@keyframes nudge2{50%{transform:translateX(5px)}}
.wp{position:relative;flex:0 0 auto;height:min(64vh,600px);aspect-ratio:4/3;margin:0;border-radius:18px;overflow:hidden;background:var(--bg2)}
.wp:nth-child(odd){height:min(56vh,520px);transform:translateY(5vh)}
.wp img{width:100%;height:100%;object-fit:cover;transition:transform 1.6s var(--ease)}
.wp:hover img{transform:scale(1.045)}
.wp::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,oklch(0.2 0.04 256 / .85),transparent 46%)}
.wp figcaption{position:absolute;left:24px;right:24px;bottom:20px;z-index:2;display:grid;grid-template-columns:auto 1fr;column-gap:14px}
.wp-n{grid-row:span 2;font-family:var(--disp);font-size:42px;line-height:1;color:var(--gold)}
.wp-k{font-size:11px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:var(--gold)}
.wp-t{font-family:var(--disp);font-size:clamp(22px,2vw,30px);line-height:1.1}

/* ---------- reviews carousel ---------- */
.reviews{position:relative;padding:clamp(110px,16vh,190px) 0 clamp(90px,13vh,150px)}
.rv-head{display:grid;grid-template-columns:1.3fr .7fr;gap:50px;align-items:end;margin-bottom:clamp(50px,8vh,84px)}
.rv-head .h2{max-width:16ch}
.rv-score{justify-self:end;text-align:right}
.rv-score .big{font-family:var(--disp);font-size:clamp(90px,10vw,150px);line-height:.85;letter-spacing:-.03em;color:var(--ink)}
.rv-score .stars{margin:16px 0 10px}.rv-score .stars svg{width:20px;height:20px}
.rv-score p{margin:0;font-size:14px;color:var(--ink2)}
.rv-score a{display:inline-flex;align-items:center;gap:6px;margin-top:10px;font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--acc)}
.rv-score a svg{width:14px;height:14px}
.rv-view{position:relative;overflow:hidden;cursor:grab;touch-action:pan-y;user-select:none;-webkit-user-select:none;padding:10px 0 30px;-webkit-mask-image:linear-gradient(90deg,transparent,oklch(0 0 0) 6%,oklch(0 0 0) 94%,transparent);mask-image:linear-gradient(90deg,transparent,oklch(0 0 0) 6%,oklch(0 0 0) 94%,transparent)}
.rv-view.dragging{cursor:grabbing}
.rv-track{display:flex;gap:20px;width:max-content;will-change:transform;align-items:flex-start}
.cc{flex:0 0 clamp(300px,30vw,400px);padding:30px 30px 26px;border-radius:20px;background:var(--bg2);border:1px solid var(--hair);box-shadow:0 26px 50px -30px oklch(0.3 0.06 254 / .35);display:flex;flex-direction:column;gap:18px;transition:border-color .4s}
.cc:hover{border-color:color-mix(in oklch,var(--acc) 45%,transparent)}
.cc-t{margin:0;font-size:16px;line-height:1.62;color:var(--ink2)}
.cc.long .cc-t{display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden}
.cc.long.open .cc-t{-webkit-line-clamp:unset;display:block}
.cc-more{align-self:flex-start;margin-top:-8px;padding:0;border:0;background:none;color:var(--acc);font:700 12px/1 var(--sans);letter-spacing:.14em;text-transform:uppercase;cursor:pointer}
.cc.open .cc-more{display:none}
.rv-ctrl{display:flex;align-items:center;gap:12px;margin-top:6px}
.rv-ctrl button{width:52px;height:52px;border-radius:50%;border:1px solid var(--hair2);background:transparent;color:var(--ink);display:grid;place-items:center;cursor:pointer;transition:border-color .3s,background-color .3s}
.rv-ctrl button:hover{border-color:var(--acc);background:color-mix(in oklch,var(--acc) 10%,transparent)}
.rv-ctrl button svg{width:20px;height:20px}
.rv-ctrl span{margin-left:12px;font-size:11.5px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:var(--muted)}

/* ---------- process ---------- */
.process{position:relative;padding:clamp(120px,18vh,210px) 0;overflow:hidden;border-top:1px solid var(--hair)}
.process>video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.42;filter:saturate(.9) contrast(1.05)}
.process::before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,var(--bg) 8%,color-mix(in oklch,var(--bg) 78%,transparent) 50%,color-mix(in oklch,var(--bg) 55%,transparent)),linear-gradient(0deg,var(--bg),transparent 30%,transparent 70%,var(--bg))}
.process .wrap{position:relative;z-index:2}
.steps{margin-top:clamp(50px,8vh,80px);border-top:1px solid var(--hair2)}
.step{display:grid;grid-template-columns:120px 1fr 1fr;gap:30px;align-items:baseline;padding:clamp(28px,4.5vh,44px) 0;border-bottom:1px solid var(--hair2)}
.step .n{font-family:var(--disp);font-size:clamp(46px,5vw,72px);line-height:.9;color:var(--gold)}
.step h3{font-family:var(--disp);font-weight:400;font-size:clamp(28px,3vw,44px);line-height:1.05;margin:0}
.step p{margin:0;color:var(--ink2);max-width:46ch}

/* ---------- CTA + form ---------- */
.cta{position:relative;padding:clamp(120px,17vh,200px) 0;background:radial-gradient(38% 56% at 80% 42%,oklch(0.66 0.12 74 / .17),transparent 70%),radial-gradient(46% 60% at 8% 18%,oklch(0.46 0.1 252 / .45),transparent 70%),linear-gradient(180deg,transparent,oklch(0.25 0.044 255 / .7));border-top:1px solid var(--hair);overflow:hidden}
.cta>.wrap{position:relative}
.cta-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:clamp(40px,6vw,100px);align-items:start}
.cta .h2{font-size:clamp(44px,5.4vw,84px)}
.cta .p{color:var(--ink2);font-size:clamp(17px,1.35vw,19.5px);margin:26px 0 0;max-width:50ch}
.gets{list-style:none;margin:34px 0 0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:14px 24px}
.gets li{display:flex;gap:12px;align-items:flex-start;font-weight:600;font-size:15.5px}
.gets svg{width:20px;height:20px;flex:none;margin-top:2px;padding:3px;border-radius:50%;background:var(--goldGrad);color:oklch(0.24 0.045 254)}
.urgency{margin-top:36px;padding:20px 22px;border-radius:14px;border:1px solid oklch(0.83 0.13 80 / .3);background:oklch(0.83 0.13 80 / .07);font-size:14.5px;color:var(--ink2);display:flex;gap:14px}
.urgency::before{content:"";flex:none;width:9px;height:9px;margin-top:7px;border-radius:50%;background:oklch(0.78 0.15 75);box-shadow:0 0 0 5px oklch(0.78 0.15 75 / .16)}
.cta-call{margin-top:30px;display:flex;align-items:center;gap:16px;font-size:14px;color:var(--muted)}
.cta-call a{font-family:var(--disp);font-size:clamp(30px,3vw,42px);color:var(--ink);line-height:1}
.qform{position:relative;padding:clamp(28px,3.4vw,46px);border-radius:24px;background:color-mix(in oklch,var(--bg3) 70%,var(--bg));border:1px solid var(--hair2);box-shadow:0 60px 120px -50px oklch(0.06 0.01 255 / .9),inset 0 1px 0 oklch(1 0 0 / .05)}
.qform::before{content:"";position:absolute;inset:-1px;border-radius:inherit;padding:1px;background:linear-gradient(160deg,oklch(0.86 0.12 82 / .7),transparent 40%,transparent 70%,color-mix(in oklch,var(--steel) 34%,transparent));-webkit-mask:linear-gradient(oklch(0 0 0) 0 0) content-box,linear-gradient(oklch(0 0 0) 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}
.qform h3{font-family:var(--disp);font-weight:400;font-size:clamp(28px,2.4vw,36px);line-height:1.05;margin:0}
.qform .fs{margin:6px 0 24px;font-size:14px;color:var(--muted)}
.fg{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.fl{display:flex;flex-direction:column;gap:7px}
.fl.full{grid-column:1/-1}
.fl label{font-size:11px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--muted)}
.fl input,.fl select,.fl textarea{width:100%;font:500 16px/1.4 var(--sans);color:var(--ink);background:color-mix(in oklch,var(--bg) 70%,transparent);border:1px solid var(--hair2);border-radius:12px;padding:14px 15px;outline:none;transition:border-color .3s,box-shadow .3s;appearance:none;-webkit-appearance:none}
.fl select{background-image:linear-gradient(45deg,transparent 50%,var(--acc) 50%),linear-gradient(135deg,var(--acc) 50%,transparent 50%);background-position:calc(100% - 20px) 50%,calc(100% - 14px) 50%;background-size:6px 6px;background-repeat:no-repeat;padding-right:40px}
.fl select option{background:var(--bg2);color:var(--ink)}
.fl textarea{resize:vertical;min-height:96px}
.fl input:focus,.fl select:focus,.fl textarea:focus{border-color:var(--acc);box-shadow:0 0 0 4px oklch(0.83 0.13 80 / .18)}
.qform .btn{width:100%;justify-content:center;margin-top:20px;height:62px;font-size:16px}
.qform .fine{margin:14px 0 0;text-align:center;font-size:12.5px;color:var(--muted)}
.qdone{display:none;text-align:center;padding:30px 0}
.qform.sent form{display:none}.qform.sent .qdone{display:block}
.qdone .tick{width:64px;height:64px;margin:0 auto 20px;border-radius:50%;display:grid;place-items:center;background:var(--goldGrad);color:oklch(0.24 0.045 254)}
.qdone .tick svg{width:30px;height:30px}
.qdone h3{margin-bottom:10px}
.qdone p{color:var(--ink2);margin:0}

/* ---------- footer: aurora + floating particles ---------- */
footer.site{position:relative;overflow:hidden;padding:clamp(110px,15vh,170px) 0 34px;border-top:1px solid var(--hair);background:var(--deep)}
footer.site>*{position:relative;z-index:1}
footer.site .footfx{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden}
.footfx .aurora{position:absolute;left:-20%;right:-20%;bottom:-28%;height:100%;opacity:.88;filter:blur(64px);transform-origin:50% 100%;
  background:radial-gradient(40% 70% at 24% 100%,oklch(0.74 0.13 215),transparent 68%),radial-gradient(36% 64% at 68% 100%,oklch(0.82 0.05 245),transparent 68%),radial-gradient(26% 52% at 48% 100%,oklch(0.6 0.16 275),transparent 72%);
  animation:auroraDrift 16s ease-in-out infinite}
.footfx .aurora.a2{opacity:.58;bottom:-34%;height:80%;animation-duration:23s;animation-direction:reverse;background:radial-gradient(30% 56% at 40% 100%,oklch(0.8 0.13 78),transparent 66%),radial-gradient(34% 62% at 62% 100%,oklch(0.7 0.1 210),transparent 66%),radial-gradient(28% 56% at 16% 100%,oklch(0.9 0.02 245),transparent 66%),radial-gradient(24% 50% at 88% 100%,oklch(0.62 0.1 280),transparent 70%)}
.footfx .rays{position:absolute;inset:0;background:repeating-linear-gradient(100deg,transparent 0 46px,oklch(0.95 0.01 245 / .025) 46px 48px);mask-image:linear-gradient(0deg,oklch(0 0 0),transparent 70%);-webkit-mask-image:linear-gradient(0deg,oklch(0 0 0),transparent 70%);animation:rays 30s linear infinite}
@keyframes rays{to{background-position:400px 0}}
.fp{position:absolute;border-radius:50%;background:var(--steel-hi);box-shadow:0 0 10px var(--steel),0 0 2px var(--steel-hi);opacity:0;animation:fpRise linear infinite}
.fp:nth-child(3n){background:var(--gold-hi);box-shadow:0 0 12px var(--gold),0 0 2px var(--gold-hi)}
@keyframes fpRise{0%{transform:translate3d(0,0,0) scale(.5);opacity:0}15%{opacity:var(--o)}75%{opacity:calc(var(--o)*.7)}100%{transform:translate3d(var(--dx),-420px,0) scale(1);opacity:0}}
.f-top{display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:40px;padding-bottom:clamp(60px,9vh,100px)}
.f-top .rl{width:min(300px,80%);height:auto}
.f-top .tag{margin:22px 0 0;color:var(--ink2);max-width:32ch}
.f-col h4{margin:0 0 16px;font-size:11px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:var(--muted)}
.f-col a,.f-col p{display:flex;align-items:center;gap:10px;margin:0 0 10px;font-size:15px;color:var(--ink2)}
.f-col a:hover{color:var(--ink)}
.f-col svg{width:17px;height:17px;color:var(--acc);flex:none}
.f-big{display:block;width:100%;max-width:1040px;height:auto;opacity:.94;margin:0 auto;filter:drop-shadow(0 10px 60px oklch(0.85 0.03 240 / .25))}
.f-bot{display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-top:clamp(36px,6vh,60px);padding-top:24px;border-top:1px solid var(--hair);font-size:12.5px;color:var(--muted)}

/* mobile sticky CTA bar */
.mbar{display:none}

@media (max-width:1080px){
  .nl{display:none}
  .objs-grid{grid-template-columns:1fr}
  .onav{display:none}
  .obj-of{display:inline}
  .rv-head,.midcta .mc-in{grid-template-columns:1fr}
  .rv-score{justify-self:start;text-align:left}
}
@media (max-width:860px){
  body{font-size:16px}
  .nphone span{display:none}
  #nav .btn{display:none}
  #nav .brand .rl{height:38px}
  .problem .grid,.obj-body,.cta-grid{grid-template-columns:1fr}
  .proof-grid.n2{grid-template-columns:1fr}
  .obj-media .mi{aspect-ratio:4/3}
  .obj-media.has-inset{padding-bottom:0}
  .obj-media .mi.inset{position:relative;left:auto;width:52%;margin:-18% 0 0 auto;border-width:5px}
  .obj-media.has-inset figcaption{position:static;width:auto;margin-top:14px}
  .orbit{height:210svh}
  .orbit-stick{top:max(80px,calc(50svh - 46vw - 30px))}
  .orbit-frame{aspect-ratio:1/1;border-radius:16px}
  .orbit-ui{left:16px;right:16px}
  .step{grid-template-columns:60px 1fr;gap:10px 20px}.step p{grid-column:2}
  .gets{grid-template-columns:1fr}
  .f-top{grid-template-columns:1fr 1fr}
  .f-top>div:first-child{grid-column:1/-1}
  .work-pin{height:auto;padding:100px 0 64px;display:block}
  .work-track{overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:var(--pad);-webkit-overflow-scrolling:touch;scrollbar-width:none;padding-bottom:10px;will-change:auto}
  .work-track::-webkit-scrollbar{display:none}
  .work-intro{flex-basis:84vw;scroll-snap-align:start}
  .work-intro .d-desk{display:none}.work-intro .d-mob{display:inline}
  .wp,.wp:nth-child(odd){height:62vw;transform:none;scroll-snap-align:center}
  .hero{min-height:0;display:block}
  .hero-bg,.hc-badge,.hero-card::before,.hero-card::after,.hc-img::after{display:none}
  .hero-grid{display:flex;flex-direction:column;align-items:stretch;gap:0;padding-top:0;padding-bottom:96px}
  .hero-card{order:-1;justify-self:auto;width:auto;margin:0 calc(-1 * var(--pad));aspect-ratio:4/4.4}
  .hc-img{border-radius:0;box-shadow:none;clip-path:inset(0 0 100% 0);-webkit-mask-image:linear-gradient(180deg,oklch(0 0 0) 52%,transparent 96%);mask-image:linear-gradient(180deg,oklch(0 0 0) 52%,transparent 96%)}
  body.ready .hc-img{clip-path:inset(0 0 0 0)}
  .hc-cap{left:auto;right:var(--pad);top:86px;bottom:auto}
  .hero-in{margin-top:-26vw}
  .mbar{display:grid;grid-template-columns:1fr 1.4fr;gap:10px;position:fixed;left:10px;right:10px;bottom:10px;z-index:90;padding:8px;border-radius:999px;background:color-mix(in oklch,var(--bg) 82%,transparent);backdrop-filter:blur(14px);border:1px solid var(--hair2);transform:translateY(140%);transition:transform .6s var(--ease)}
  .mbar.show{transform:none}
  .mbar .btn{height:50px;justify-content:center;padding:0 14px;font-size:14px}
  footer.site{padding-bottom:110px}
}
@media (max-width:760px){
  .hero-sub{display:none}
  .h1{font-size:clamp(34px,9.4vw,46px)}
}
@media (max-width:560px){
  .hero-ctas .btn{flex:1 1 100%;justify-content:center}
  .fg{grid-template-columns:1fr}
  .hero-eye{font-size:11px}
}
/* touch screens wider than a phone (iPads, touch laptops in tablet mode): finger scrolling runs off the
   main thread, so a scroll-pinned pan would lag behind the finger. Give them the native swipe row instead. */
@media (min-width:861px) and (hover:none),(min-width:861px) and (pointer:coarse),(min-width:861px) and (pointer:none){
  .work-pin{height:auto;padding:clamp(100px,13vh,150px) 0 clamp(70px,10vh,110px);display:block}
  .work-track{overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:var(--pad);-webkit-overflow-scrolling:touch;scrollbar-width:none;padding-bottom:10px;will-change:auto}
  .work-track::-webkit-scrollbar{display:none}
  .work-intro{scroll-snap-align:start}
  .work-intro .d-desk{display:none}.work-intro .d-mob{display:inline}
  .wp,.wp:nth-child(odd){height:min(52vh,480px);transform:none;scroll-snap-align:center}
}
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}
}
</style>
</head>
<body>

<svg class="defs" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="steelG" gradientUnits="userSpaceOnUse" x1="0" y1="9000" x2="24000" y2="0">
      <stop offset="0" stop-color="oklch(0.72 0.012 245)"/><stop offset=".22" stop-color="oklch(0.97 0.005 245)"/><stop offset=".42" stop-color="oklch(0.82 0.012 245)"/><stop offset=".6" stop-color="oklch(0.95 0.006 245)"/><stop offset=".8" stop-color="oklch(0.78 0.012 245)"/><stop offset="1" stop-color="oklch(0.9 0.008 245)"/>
    </linearGradient>
    <linearGradient id="goldG" gradientUnits="userSpaceOnUse" x1="0" y1="9000" x2="24000" y2="0">
      <stop offset="0" stop-color="oklch(0.7 0.12 68)"/><stop offset=".25" stop-color="oklch(0.93 0.09 90)"/><stop offset=".45" stop-color="oklch(0.8 0.13 78)"/><stop offset=".62" stop-color="oklch(0.92 0.09 88)"/><stop offset=".82" stop-color="oklch(0.76 0.13 74)"/><stop offset="1" stop-color="oklch(0.88 0.1 84)"/>
    </linearGradient>
    <symbol id="g-logo" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></symbol>
    <symbol id="rl-logo" viewBox="${L.viewBox}"><g transform="translate(0,970) scale(0.1,-0.1)"><g fill="url(#goldG)">${housePaths}</g>${letterPaths}</g></symbol>
  </defs>
</svg>

<!-- LOADER: the real Riteline logo draws itself, the chalk line snaps, the roof lifts off -->
<div id="loader" aria-hidden="true">
  <div class="ld-p ld-top"></div>
  <div class="ld-p ld-bot"></div>
  <svg class="ld-seam"><polyline points="0,0 0,0" pathLength="1"/></svg>
  <div class="ld-c">
    <svg class="ld-logo" viewBox="${L.viewBox}">
      <defs>
        <linearGradient id="ldSteel" gradientUnits="userSpaceOnUse" x1="-24000" y1="0" x2="0" y2="0">
          <stop offset="0" stop-color="oklch(0.8 0.012 245)"/><stop offset=".44" stop-color="oklch(0.84 0.012 245)"/><stop offset=".5" stop-color="oklch(0.99 0.004 245)"/><stop offset=".56" stop-color="oklch(0.84 0.012 245)"/><stop offset="1" stop-color="oklch(0.8 0.012 245)"/>
          <animate id="ldSheen" attributeName="x1" from="-24000" to="24000" dur="1.6s" begin="indefinite" fill="freeze" calcMode="spline" keySplines=".6 0 .2 1" keyTimes="0;1"/>
          <animate attributeName="x2" from="0" to="48000" dur="1.6s" begin="ldSheen.begin" fill="freeze" calcMode="spline" keySplines=".6 0 .2 1" keyTimes="0;1"/>
        </linearGradient>
        <linearGradient id="ldGold" gradientUnits="userSpaceOnUse" x1="-24000" y1="0" x2="0" y2="0">
          <stop offset="0" stop-color="oklch(0.78 0.13 76)"/><stop offset=".44" stop-color="oklch(0.83 0.13 80)"/><stop offset=".5" stop-color="oklch(0.97 0.06 95)"/><stop offset=".56" stop-color="oklch(0.83 0.13 80)"/><stop offset="1" stop-color="oklch(0.78 0.13 76)"/>
          <animate attributeName="x1" from="-24000" to="24000" dur="1.6s" begin="ldSheen.begin" fill="freeze" calcMode="spline" keySplines=".6 0 .2 1" keyTimes="0;1"/>
          <animate attributeName="x2" from="0" to="48000" dur="1.6s" begin="ldSheen.begin" fill="freeze" calcMode="spline" keySplines=".6 0 .2 1" keyTimes="0;1"/>
        </linearGradient>
      </defs>
      <g transform="translate(0,970) scale(0.1,-0.1)">
        <g class="h">${L.house.map((d, i) => `<path style="--i:${i}" pathLength="1" d="${d}"/>`).join('')}</g>
        <g class="w">${L.word.map((d, i) => `<path style="--i:${i}" d="${d}"/>`).join('')}</g>
        <g class="s">${L.sub.map((d, i) => `<path style="--i:${i}" d="${d}"/>`).join('')}</g>
      </g>
    </svg>
    <div class="ld-meta"><span>Laying course <b class="ld-course">01</b> / 12</span><span class="ld-pct">0</span></div>
    <div class="ld-line"><i></i></div>
    <div class="ld-tag">Square. Level. Right on the line.</div>
  </div>
</div>

<nav id="nav" aria-label="Main">
  <a class="brand" href="#top" aria-label="Riteline Roofing &amp; Exteriors, home">${logoUse()}</a>
  <div class="nl"><a href="#worries">The 8 worries</a><a href="#work">Our work</a><a href="#reviews">Reviews</a><a href="#how">How it works</a></div>
  <div class="nr">
    <a class="nphone" href="${tel}">${I.phone}<span>${C.phone}</span></a>
    <a class="btn btn-gold btn-sm" href="#quote" data-magnetic>Free quote ${I.arrow}</a>
  </div>
</nav>

<header class="hero" id="top">
  <div class="hero-bg" aria-hidden="true"><img src="assets/hero-blur.jpg" alt=""></div>
  <div class="hero-grid wrap">
  <div class="hero-in">
    <div class="hero-eye hero-fade d1"><span class="g">${stars}<b>5.0</b> on Google · 16 reviews</span><span class="loc">${esc(c.hero.eye)}</span></div>
    <h1 class="h1">${c.hero.lines.map((l) => `<span class="ln"><span>${l.em ? '<em>' : ''}“${esc(l.q)}”${l.em ? '</em>' : ''}</span></span>`).join('')}</h1>
    <p class="hero-by hero-fade d1">Real words from our Google reviews · <b>${[...new Set(c.hero.lines.map((l) => l.by))].join(' &amp; ')}</b></p>
    <p class="hero-sub hero-fade d2">${c.hero.sub}</p>
    <div class="hero-ctas hero-fade d3">
      <a class="btn btn-gold" href="#quote" data-magnetic>${esc(c.hero.cta)} ${I.arrow}</a>
      <a class="btn btn-ghost" href="${tel}">${I.phone} Call ${C.phone}</a>
    </div>
  </div>
  <figure class="hero-card">
    <div class="hc-img"><img src="assets/${c.hero.photo.src}" alt="${esc(c.hero.photo.alt)}" width="1140" height="1425" fetchpriority="high" decoding="async"></div>
    <figcaption class="hc-cap"><i></i>${esc(c.hero.photo.cap)}</figcaption>
    <a class="hc-badge" href="${C.google}" target="_blank" rel="noopener" aria-label="Rated 5.0 from 16 Google reviews">
      <span class="n">5.0</span><span>${stars}<small>16 Google reviews</small></span>
    </a>
  </figure>
  </div>
  <div class="ticker hero-fade d4" aria-hidden="true"><div class="ticker-in">${[...c.hero.services, ...c.hero.services].map((s) => `<span>${esc(s)}</span>`).join('')}</div></div>
</header>

<section class="problem light">
  <div class="wrap">
    <div class="k" data-reveal>${c.problem.k}</div>
    <div class="grid">
      <h2 class="h2" data-lines>${c.problem.h}</h2>
      <div>
        <p class="lede" data-reveal>${c.problem.p}</p>
        <ul class="fears">${c.problem.fears.map((f, i) => `<li data-reveal style="transition-delay:${i * 0.18}s"><span>${esc(f)}</span></li>`).join('')}</ul>
      </div>
    </div>
    <p class="close" data-reveal>${c.problem.close}</p>
  </div>
</section>

<section class="objs" id="worries">
  <div class="bp" aria-hidden="true"></div>
  <div class="wrap objs-head">
    <div class="k" data-reveal>${c.objIntro.k}</div>
    <h2 class="h2" data-lines>${c.objIntro.h}</h2>
  </div>
  <div class="objs-grid">
    <aside class="onav" aria-label="The 8 worries">
      <div class="onav-in">
        <div class="onav-k">Jump to a worry</div>
        <ol><i class="prog"></i>${onav}</ol>
        <div class="onav-cta"><a class="btn btn-gold btn-sm" href="#quote">Get my free quote ${I.arrow}</a></div>
      </div>
    </aside>
    <div class="obj-list">${objections}</div>
  </div>
</section>

<section class="midcta">
  <div class="wrap mc-in">
    <h2 class="h2" data-lines>${c.midCta.h}</h2>
    <div data-reveal>
      <p>${c.midCta.p}</p>
      <div class="acts"><a class="btn btn-gold" href="${tel}">${I.phone} ${C.phone}</a><a class="btn btn-ghost" href="#quote">Send a quote request</a></div>
    </div>
  </div>
</section>

<section class="work" id="work">
  <div class="work-pin">
    <div class="work-track" id="workTrack">
      <div class="work-intro">
        <div class="k">${c.work.k}</div>
        <h2 class="h2">${c.work.h}</h2>
        <p>${c.work.p}</p>
        <div class="drag"><span class="d-desk">Keep scrolling</span><span class="d-mob">Swipe for more</span> ${I.arrow}</div>
      </div>
      ${work}
    </div>
  </div>
</section>

<section class="reviews light" id="reviews">
  <div class="wrap rv-head">
    <div><div class="k" data-reveal>${c.reviewsIntro.k}</div><h2 class="h2" data-lines>${c.reviewsIntro.h}</h2></div>
    <div class="rv-score" data-reveal>
      <div class="big">5.0</div>
      ${stars}
      <p>Based on all 16 Google reviews</p>
      <a href="${C.google}" target="_blank" rel="noopener">See them on Google ${I.ext}</a>
    </div>
  </div>
  <div class="rv-view" id="rvView" aria-roledescription="carousel" aria-label="Google reviews">
    <div class="rv-track" id="rvTrack">${carousel}${carousel.replace(/<article class="cc/g, '<article aria-hidden="true" class="cc')}</div>
  </div>
  <div class="wrap rv-ctrl"><button type="button" id="rvPrev" aria-label="Previous review">${I.prev}</button><button type="button" id="rvNext" aria-label="Next review">${I.next}</button><span>Drag, or let it roll</span></div>
</section>

<section class="process" id="how">
  <video muted loop playsinline preload="none" src="assets/process.mp4" aria-hidden="true"></video>
  <div class="wrap">
    <div class="k" data-reveal>${c.process.k}</div>
    <h2 class="h2" data-lines>${c.process.h}</h2>
    <div class="steps">${c.process.steps.map((s, i) => `<div class="step" data-reveal><span class="n">${pad(i + 1)}</span><h3>${esc(s.t)}</h3><p>${esc(s.p)}</p></div>`).join('')}</div>
  </div>
</section>

<section class="cta" id="quote">
  <div class="bp" aria-hidden="true"></div>
  <div class="wrap cta-grid">
    <div>
      <div class="k" data-reveal>${c.cta.k}</div>
      <h2 class="h2" data-lines>${c.cta.h}</h2>
      <p class="p" data-reveal>${c.cta.p}</p>
      <ul class="gets">${c.cta.gets.map((g) => `<li data-reveal>${I.check}<span>${esc(g)}</span></li>`).join('')}</ul>
      <div class="urgency" data-reveal>${esc(c.cta.urgency)}</div>
      <div class="cta-call" data-reveal>Rather talk? <a href="${tel}">${C.phone}</a></div>
    </div>
    <div class="qform" id="qform" data-reveal>
      <form id="quoteForm" novalidate>
        <h3>Get your free roof quote</h3>
        <p class="fs">Takes 30 seconds. We’ll take it from there.</p>
        <div class="fg">
          <div class="fl"><label for="f-name">Your name</label><input id="f-name" name="name" autocomplete="name" required></div>
          <div class="fl"><label for="f-phone">Phone</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" required></div>
          <div class="fl"><label for="f-town">Town</label><input id="f-town" name="town" autocomplete="address-level2" placeholder="Rosenfeld, Altona, Winkler…"></div>
          <div class="fl"><label for="f-svc">What do you need?</label><select id="f-svc" name="service">${c.cta.services.map((s) => `<option>${esc(s)}</option>`).join('')}</select></div>
          <div class="fl full"><label for="f-msg">Anything we should know? <span style="text-transform:none;letter-spacing:0;font-weight:500">(optional)</span></label><textarea id="f-msg" name="message" placeholder="Age of the roof, leaks, timing…"></textarea></div>
        </div>
        <button class="btn btn-gold" type="submit">Send my free quote request ${I.arrow}</button>
        <p class="fine">No obligation. No spam. Just a straight answer.</p>
      </form>
      <div class="qdone" role="status" aria-live="polite"><div class="tick">${I.check}</div><h3>Got it<span class="qn"></span>.</h3><p>We’ll be in touch shortly. Need us sooner? Call <a href="${tel}"><b>${C.phone}</b></a>.</p></div>
    </div>
  </div>
</section>

<footer class="site">
  <div class="footfx" aria-hidden="true"><div class="aurora"></div><div class="aurora a2"></div><div class="rays"></div>${dots}</div>
  <div class="wrap">
    <div class="f-top">
      <div>${logoUse()}<p class="tag">Based on Main Street in Rosenfeld. Roofing Southern Manitoba, one straight line at a time.</p></div>
      <div class="f-col"><h4>Talk to us</h4><a href="${tel}">${I.phone}${C.phone}</a><p>${I.pin}${C.street}, ${C.town}, ${C.region} ${C.postal}</p><a href="${C.instagram}" target="_blank" rel="noopener">${I.ig}${C.igHandle}</a></div>
      <div class="f-col"><h4>Services</h4>${c.hero.services.slice(0, 6).map((s) => `<p>${esc(s)}</p>`).join('')}</div>
      <div class="f-col"><h4>Explore</h4><a href="#worries">The 8 worries</a><a href="#work">Our work</a><a href="#reviews">Reviews</a><a href="#quote">Free quote</a></div>
    </div>
    <svg class="f-big rl" viewBox="${L.viewBox}" aria-hidden="true"><use href="#rl-logo"/></svg>
    <div class="f-bot"><span>© <span id="yr">2026</span> Riteline Roofing &amp; Exteriors. All rights reserved.</span><span>Serving ${C.area}</span></div>
  </div>
</footer>

<div class="mbar" id="mbar"><a class="btn btn-ghost" href="${tel}">${I.phone} Call</a><a class="btn btn-gold" href="#quote">Free quote ${I.arrow}</a></div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script src="https://unpkg.com/lenis@1.1.14/dist/lenis.min.js"></script>
<script src="https://unpkg.com/split-type@0.3.4/umd/index.min.js"></script>
<script src="_shared/premium2.js"></script>
<script>
(function(){
  var D=document, root=D.documentElement, body=D.body;
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lenis=window.__lenis||null;
  var hasGsap=!!(window.gsap&&window.ScrollTrigger);
  var FORM_ENDPOINT=${JSON.stringify(c.formEndpoint || '')};
  function clamp(v,a,b){return Math.max(a,Math.min(b,v));}

  /* ---------------- loader ---------------- */
  var L=D.getElementById('loader');
  root.classList.add('lock'); if(lenis)lenis.stop();
  var t0=performance.now(), MIN=reduce?300:3000, shown=0, done=false;
  var pctEl=L.querySelector('.ld-pct'), courseEl=L.querySelector('.ld-course'), lineEl=L.querySelector('.ld-line i');
  // heroLoad = 1 once the hero photo has arrived (set below)
  var fontsOk=false, heroLoad=0, giveUp=false;
  (D.fonts&&D.fonts.ready?D.fonts.ready:Promise.resolve()).then(function(){fontsOk=true;});
  setTimeout(function(){giveUp=true;},7000);
  var seam=L.querySelector('.ld-seam'), seamPl=seam.querySelector('polyline');
  function seamSize(){var w=innerWidth,h=innerHeight;seam.setAttribute('viewBox','0 0 '+w+' '+h);seamPl.setAttribute('points','0,'+(h*.8)+' '+(w/2)+','+(h*.61)+' '+w+','+(h*.8));}
  seamSize(); addEventListener('resize',seamSize);
  requestAnimationFrame(function(){L.classList.add('go');});
  setTimeout(function(){var s=D.getElementById('ldSheen');if(s&&s.beginElement)try{s.beginElement();}catch(e){}},reduce?0:1750);
  function loop(now){
    if(done)return;
    var tf=clamp((now-t0)/MIN,0,1);
    var real=giveUp?1:((fontsOk&&heroLoad>=1)?1:0.9);
    var goal=Math.min(tf,real);
    shown+= (goal-shown)*0.08; if(goal>=1&&shown>0.995)shown=1;
    var p=Math.round(shown*100);
    pctEl.textContent=p+'%'; courseEl.textContent=String(Math.max(1,Math.ceil(shown*12))).padStart(2,'0'); lineEl.style.width=(shown*100)+'%';
    if(shown>=1){done=true;finish();return;}
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
  function finish(){
    L.classList.add('snap');
    setTimeout(function(){L.classList.add('seam');},reduce?0:520);
    setTimeout(function(){
      L.classList.add('open');
      body.classList.add('ready');
      setTimeout(function(){body.classList.add('settled');},2600);
      root.classList.remove('lock'); if(lenis)lenis.start();
      if(hasGsap)ScrollTrigger.refresh();
    },reduce?50:1250);
    setTimeout(function(){L.remove();},reduce?200:2700);
  }

  /* ---------------- line reveals: split AFTER the web fonts load so breaks are right ---------------- */
  var splitIO=null, splits=[], lastW=innerWidth;
  function splitNode(node){
    var s=new SplitType(node,{types:'lines',lineClass:'split-line'});
    s.lines.forEach(function(l){var sp=D.createElement('span');while(l.firstChild)sp.appendChild(l.firstChild);l.appendChild(sp);});
    return s;
  }
  function revealLines(node){[].slice.call(node.querySelectorAll('.split-line')).forEach(function(l,i){setTimeout(function(){l.classList.add('in');},i*95);});}
  function splitLines(){
    var nodes=[].slice.call(D.querySelectorAll('[data-lines]'));
    if(!window.SplitType||reduce){return;}
    splitIO=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.dataset.shown='1';revealLines(e.target);splitIO.unobserve(e.target);}});},{rootMargin:'0px 0px -10% 0px',threshold:.1});
    nodes.forEach(function(n){splits.push({n:n,s:splitNode(n)});splitIO.observe(n);});
    if(hasGsap)ScrollTrigger.refresh();
  }
  addEventListener('resize',function(){
    if(!splits.length||Math.abs(innerWidth-lastW)<40)return; lastW=innerWidth;
    splits.forEach(function(o){o.s.revert();o.s=splitNode(o.n);if(o.n.dataset.shown)o.n.querySelectorAll('.split-line').forEach(function(l){l.classList.add('in');});});
  });
  (D.fonts&&D.fonts.ready?D.fonts.ready:Promise.resolve()).then(splitLines);

  /* ---------------- nav + mobile bar ---------------- */
  var nav=D.getElementById('nav'), mbar=D.getElementById('mbar'), quote=D.getElementById('quote');
  var quoteVis=false;
  function onScroll(){
    var y=window.scrollY;
    nav.classList.toggle('solid',y>40);
    mbar.classList.toggle('show',y>innerHeight*0.7 && !quoteVis);
  }
  new IntersectionObserver(function(es){quoteVis=es[0].isIntersecting;onScroll();}).observe(quote);
  addEventListener('scroll',onScroll,{passive:true}); onScroll();

  /* ---------------- smooth anchors ---------------- */
  D.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(e){
      var id=a.getAttribute('href'); if(id.length<2)return;
      var t=D.querySelector(id); if(!t)return;
      e.preventDefault();
      var off=id.indexOf('#worry-')===0?-70:(id==='#top'?0:-60);
      if(lenis)lenis.scrollTo(t,{offset:off,duration:1.6}); else t.scrollIntoView({behavior:'smooth'});
    });
  });

  /* ---------------- GSAP scroll moments ---------------- */
  if(hasGsap && !reduce){
    gsap.registerPlugin(ScrollTrigger);
    // Photos are never moved by scroll position: a picture shifting inside its frame while the page
    // scrolls is exactly what reads as jitter (it can never land on the same pixel grid as the scroll,
    // and on touch screens it trails the finger by a frame). Scroll-linked motion is kept to text and
    // the pinned work pan, and only for mouse/trackpad, where Lenis drives the scroll in the same frame.
    var mm=gsap.matchMedia();
    mm.add('(min-width: 861px) and (hover: hover) and (pointer: fine)',function(){
      gsap.to('.hero-in',{y:-50,opacity:.1,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
      var track=D.getElementById('workTrack');
      var dist=function(){return Math.max(0,track.scrollWidth-innerWidth);};
      gsap.to(track,{x:function(){return -dist();},ease:'none',scrollTrigger:{trigger:'#work',start:'top top',end:function(){return '+='+dist();},pin:'.work-pin',scrub:1,invalidateOnRefresh:true,anticipatePin:1}});
    });
    // 4. objection index progress
    gsap.fromTo('.onav .prog',{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:'.obj-list',start:'top 40%',end:'bottom 60%',scrub:true}});
  }

  /* ---------------- objection scrollspy ---------------- */
  var links=[].slice.call(D.querySelectorAll('.onav a'));
  var objs=[].slice.call(D.querySelectorAll('.obj'));
  function spyOn(act){ links.forEach(function(l,i){ l.classList.toggle('on',i===act); }); }
  spyOn(0);
  var spyIO=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)spyOn(objs.indexOf(e.target));});},{rootMargin:'-42% 0px -57% 0px'});
  objs.forEach(function(o){spyIO.observe(o);});

  /* ---------------- hero photo: the loader waits for it ---------------- */
  (function(){
    var im=D.querySelector('.hc-img img'); if(!im){heroLoad=1;return;}
    function ok(){heroLoad=1;}
    if(im.complete&&im.naturalWidth)ok(); else {im.addEventListener('load',ok);im.addEventListener('error',ok);}
  })();

  /* ---------------- drone orbit scrub (objection 04): frames cross-dissolve as you scroll ---------------- */
  (function(){
    var wrap=D.getElementById('orbit'); if(!wrap)return;
    var cv=wrap.querySelector('canvas'); if(!cv.getContext)return; var ctx=cv.getContext('2d');
    var deg=wrap.querySelector('.orbit-deg'), bar=wrap.querySelector('.orbit-bar i'), stick=wrap.querySelector('.orbit-stick');
    var N=${c.orbitCount || 150}, frames=new Array(N), ok=new Array(N), cur=0, drawn=-1, iw=1024, ih=574, started=false, lastP=-1;
    function load(){
      if(started)return; started=true;
      var order=[], seen={};
      function add(i){if(i>=0&&i<N&&!seen[i]){seen[i]=1;order.push(i);}}
      // coarse first (every 10th) so the whole orbit is scrubbable almost at once, then fill the gaps
      add(0); for(var a=0;a<N;a+=10)add(a); add(N-1);
      [5,2,1].forEach(function(st){for(var a=0;a<N;a+=st)add(a);});
      order.forEach(function(idx){
        var im=new Image(); im.decoding='async';
        im.onload=function(){ok[idx]=1; drawn=-1; if(idx===0){iw=im.naturalWidth;ih=im.naturalHeight;size();}};
        im.src='assets/orbit/'+String(idx+1).padStart(4,'0')+'.jpg'; frames[idx]=im;
      });
    }
    new IntersectionObserver(function(es){if(es[0].isIntersecting)load();},{rootMargin:'150% 0px'}).observe(wrap);
    var vis=false, running=false;
    new IntersectionObserver(function(es){vis=es[0].isIntersecting; wrap.classList.toggle('vis',vis); if(vis&&!running){running=true;requestAnimationFrame(tick);}},{rootMargin:'200px 0px'}).observe(wrap);
    // only touch the canvas when its size really changed (phones fire resize as the toolbar hides)
    var stickTop=0, stickH=1;
    function size(){
      var r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2),w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d));
      stickTop=parseFloat(getComputedStyle(stick).top)||0; stickH=stick.offsetHeight;
      if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;drawn=-1;}
    }
    function near(i){i=clamp(Math.round(i),0,N-1);for(var k=0;k<N;k++){if(ok[i-k])return i-k;if(ok[i+k])return i+k;}return -1;}
    function draw(f){
      var a=Math.floor(f), t=f-a, ia=near(a); if(ia<0)return;
      var cw=cv.width, ch=cv.height, s=Math.max(cw/iw,ch/ih), w=iw*s, h=ih*s, x=(cw-w)/2, y=(ch-h)/2;
      ctx.globalAlpha=1; ctx.drawImage(frames[ia],x,y,w,h);
      if(ia===a&&t>0.01&&ok[a+1]){ctx.globalAlpha=t;ctx.drawImage(frames[a+1],x,y,w,h);ctx.globalAlpha=1;}
    }
    function tick(){
      if(!vis){running=false;return;}
      var r=wrap.getBoundingClientRect();
      if(started){
        var p=clamp((stickTop-r.top)/Math.max(1,r.height-stickH),0,1);
        var target=p*(N-1); cur+=(target-cur)*(reduce?1:0.16); if(Math.abs(target-cur)<0.004)cur=target;
        if(Math.abs(cur-drawn)>0.003||drawn<0){draw(cur);drawn=cur;}
        if(p!==lastP){lastP=p; deg.textContent=String(Math.round(p*150)).padStart(3,'0')+'°'; bar.style.transform='scaleX('+p.toFixed(4)+')'; if(p>0.02)wrap.classList.add('moved');}
      }
      requestAnimationFrame(tick);
    }
    addEventListener('resize',size); size();
  })();

  /* ---------------- footer aurora + particles: paused while off screen ---------------- */
  (function(){var fx=D.querySelector('.footfx'); if(!fx)return; new IntersectionObserver(function(es){fx.classList.toggle('on',es[0].isIntersecting);},{rootMargin:'100px 0px'}).observe(fx);})();

  /* ---------------- reviews carousel: auto-rotating + draggable + infinite ----------------
     The rolling motion is a Web Animation, so the browser's compositor (GPU thread) moves the strip:
     it keeps gliding at a perfectly even pace while the page scrolls, whatever the main thread is doing.
     JavaScript only steps in while someone drags, flings or taps the arrows. */
  (function(){
    var view=D.getElementById('rvView'), track=D.getElementById('rvTrack'); if(!view||!track.animate)return;
    var SPEED=34;                                   // px per second
    var anim=null, period=0, dur=0, inView=false, hover=false;
    var rate=0, rateGoal=reduce?0:1, rRaf=0, rLast=0; // playback rate eases in/out instead of snapping
    var drag=false, busy=false, pid=null, axis='', sx=0, sy=0, sxPos=0, lastX=0, lastT=0, vel=0, moved=0;
    var mRaf=0, mx=0, pending=0, mLast=0;

    // one loop = distance from the first card to its duplicate (exact, so the seam never jumps)
    function getPeriod(){
      var k=track.children, n=k.length/2; if(!n||n%1)return track.scrollWidth/2;
      return k[n].getBoundingClientRect().left-k[0].getBoundingClientRect().left;
    }
    function pos(){ if(!anim||!dur)return 0; var t=anim.currentTime||0; return -(((t%dur)+dur)%dur)/dur*period; }
    function setPos(x){ if(!anim||!period)return; x%=period; if(x>0)x-=period; anim.currentTime=(-x/period)*dur; }
    function setRate(v){ rate=v; if(!anim)return; if(anim.updatePlaybackRate)anim.updatePlaybackRate(v); else anim.playbackRate=v; }
    function apply(){
      if(!anim)return;
      var hold=drag||busy||!inView;
      if(hold){ if(anim.playState!=='paused')anim.pause(); }
      else if(anim.playState!=='running')anim.play();
    }
    function ramp(){
      if(rRaf)return; rLast=performance.now();
      rRaf=requestAnimationFrame(function step(now){
        var dt=Math.min(64,now-rLast)/1000; rLast=now;
        var v=rate+(rateGoal-rate)*(1-Math.pow(0.004,dt)); if(Math.abs(rateGoal-v)<0.01)v=rateGoal;
        setRate(v); rRaf=(v!==rateGoal)?requestAnimationFrame(step):0;
      });
    }
    function build(){
      var p=getPeriod(); if(!(p>0))return;
      if(anim&&Math.abs(p-period)<0.25)return;
      var frac=(anim&&period)?pos()/period:0;
      period=p; dur=period/SPEED*1000;
      if(anim)anim.cancel();
      anim=track.animate([{transform:'translate3d(0,0,0)'},{transform:'translate3d('+(-period)+'px,0,0)'}],{duration:dur,iterations:Infinity,easing:'linear'});
      anim.pause(); setPos(frac*period); setRate(rate); apply();
    }
    build(); addEventListener('resize',build); if(D.fonts&&D.fonts.ready)D.fonts.ready.then(build);
    setRate(0); ramp();
    new IntersectionObserver(function(es){inView=es[0].isIntersecting;apply();}).observe(view);

    // hover (real mouse only) eases the roll to a stop so a review can be read
    view.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){hover=true;rateGoal=0;ramp();}});
    view.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'){hover=false;rateGoal=reduce?0:1;ramp();}});

    // manual motion: fling momentum + arrow nudges (JS-driven, only while it is happening)
    function stopManual(){ if(mRaf){cancelAnimationFrame(mRaf);mRaf=0;} busy=false; pending=0; }
    function manual(){
      if(mRaf)return; busy=true; apply(); mx=pos(); mLast=performance.now();
      mRaf=requestAnimationFrame(function step(now){
        var dt=Math.min(64,now-mLast)/1000; mLast=now;
        if(Math.abs(vel)>25){ mx+=vel*dt; vel*=Math.pow(0.03,dt); } else vel=0;
        if(pending){ var s=pending*Math.min(1,dt*7); mx+=s; pending-=s; if(Math.abs(pending)<0.5){mx+=pending;pending=0;} }
        setPos(mx);
        if(vel||pending){ mRaf=requestAnimationFrame(step); }
        else { mRaf=0; busy=false; resume(); }
      });
    }
    function resume(){ setRate(0); apply(); ramp(); }

    // dragging. Touch: wait until the finger clearly goes sideways, so a vertical page scroll that starts
    // on a card never nudges the strip (that tiny sideways twitch was the jitter on phones and iPads).
    function startDrag(e){
      stopManual(); vel=0; drag=true; sxPos=pos(); sx=e.clientX; lastX=e.clientX; lastT=e.timeStamp; apply();
      view.classList.add('dragging'); try{view.setPointerCapture(e.pointerId);}catch(_){}
    }
    view.addEventListener('pointerdown',function(e){
      if(e.button>0||pid!==null)return;
      pid=e.pointerId; sx=e.clientX; sy=e.clientY; moved=0; axis='';
      if(e.pointerType==='mouse'){axis='x';startDrag(e);}
    });
    view.addEventListener('pointermove',function(e){
      if(e.pointerId!==pid)return;
      if(!drag){
        if(axis)return;
        var ax=Math.abs(e.clientX-sx), ay=Math.abs(e.clientY-sy);
        if(ax<10&&ay<10)return;
        if(ax>ay*1.3){axis='x';startDrag(e);} else {axis='y';pid=null;}
        return;
      }
      var dx=e.clientX-sx; moved=Math.max(moved,Math.abs(dx)); setPos(sxPos+dx);
      var dtt=Math.max(1,e.timeStamp-lastT), v=(e.clientX-lastX)/dtt*1000; vel=vel*0.5+v*0.5; lastX=e.clientX; lastT=e.timeStamp;
    });
    function end(e){
      if(e&&e.pointerId!==pid)return;
      pid=null; if(!drag)return;
      drag=false; view.classList.remove('dragging');
      if(e&&e.timeStamp-lastT>90)vel=0;          // finger stopped before letting go: no fling
      vel=clamp(vel,-1800,1800);
      if(Math.abs(vel)>25)manual(); else resume();
    }
    view.addEventListener('pointerup',end); view.addEventListener('pointercancel',end); view.addEventListener('lostpointercapture',end);
    view.addEventListener('click',function(e){
      if(moved>6){e.preventDefault();e.stopPropagation();moved=0;return;}
      var b=e.target.closest('.cc-more'); if(b){b.closest('.cc').classList.add('open');}
    },true);
    function cardW(){var c=track.querySelector('.cc');return c?c.getBoundingClientRect().width+20:400;}
    D.getElementById('rvPrev').addEventListener('click',function(){vel=0;pending+=cardW();manual();});
    D.getElementById('rvNext').addEventListener('click',function(){vel=0;pending-=cardW();manual();});
  })();

  /* ---------------- process video: plays only while it is on screen ---------------- */
  (function(){
    var v=D.querySelector('.process>video'); if(!v)return; v.muted=true;
    new IntersectionObserver(function(es){
      if(es[0].isIntersecting){var p=v.play(); if(p&&p.catch)p.catch(function(){});} else v.pause();
    },{rootMargin:'200px 0px'}).observe(v);
  })();

  /* ---------------- quote form ---------------- */
  (function(){
    var f=D.getElementById('quoteForm'), box=D.getElementById('qform'); if(!f)return;
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var name=f.name.value.trim(), phone=f.phone.value.trim();
      [f.name,f.phone].forEach(function(el){el.style.borderColor=el.value.trim()?'':'oklch(0.7 0.16 25)';});
      if(!name||!phone){(name?f.phone:f.name).focus();return;}
      var data={name:name,phone:phone,town:f.town.value.trim(),service:f.service.value,message:f.message.value.trim(),source:'riteline-website'};
      var btn=f.querySelector('button'); btn.disabled=true; btn.style.opacity=.7;
      var go=function(){box.querySelector('.qn').textContent=', '+name.split(' ')[0];box.classList.add('sent');};
      if(FORM_ENDPOINT){fetch(FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}).then(go,go);} else go();
    });
  })();

  var yr=D.getElementById('yr'); if(yr)yr.textContent=new Date().getFullYear();
})();
</script>
</body>
</html>`;
};
