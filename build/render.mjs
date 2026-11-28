// Renders build/stories.json into a 1024x1024 news page with Playwright, writes entry.png,
// plus out/full.png and out/preview-300.png for checking legibility at judge-thumbnail size.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { landPath, projector } from './map.mjs';
import { icon } from './icons.mjs';

const root = new URL('..', import.meta.url).pathname;
const data = JSON.parse(readFileSync(join(root, 'build/stories.json'), 'utf8'));

export const REGIONS = {
  EUR: { name: 'Europe', c: '#2b63c9' },
  MEA: { name: 'Middle East', c: '#d9711c' },
  AFR: { name: 'Africa', c: '#5e9220' },
  ASI: { name: 'Asia-Pacific', c: '#0f8f86' },
  AMR: { name: 'Americas', c: '#c8333a' },
  GLB: { name: 'Global', c: '#7647b8' },
};
const BADGE = { '2+': '2+ OUTLETS', off: 'OFFICIAL', rep: 'REPORTED' };

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const stories = data.stories.map((s, i) => ({ ...s, n: i + 1 }));
const byTier = (t) => stories.filter((s) => s.tier === t);

const tag = (s) => `<span class="tag" style="background:${REGIONS[s.region].c}">${s.region}</span>`;
const badge = (s) => `<span class="badge b-${s.src === '2+' ? 'two' : s.src}">${BADGE[s.src]}</span>`;
const num = (s) => `<span class="num" style="background:${REGIONS[s.region].c}">${s.n}</span>`;

// --- region strip: story counts per region
const counts = Object.keys(REGIONS).map((k) => [k, stories.filter((s) => s.region === k).length]).filter(([, n]) => n);
const regionStrip = counts.map(([k, n]) =>
  `<div class="rseg" style="flex:${n};background:${REGIONS[k].c}"><b>${n}</b> ${REGIONS[k].name}</div>`).join('');

// --- heroes
const heroes = byTier('hero').map((s) => `
  <div class="hero" style="--rc:${REGIONS[s.region].c}">
    <div class="hart">${icon(s.icon, REGIONS[s.region].c)}</div>
    <div class="hbody">
      <div class="hmeta">${num(s)}${tag(s)}<span class="place">${esc(s.place)}</span>${badge(s)}</div>
      <h2>${esc(s.head)}</h2>
      <p>${esc(s.sum)}</p>
      <div class="srcline">${esc(s.outlets)}</div>
    </div>
  </div>`).join('');

// --- numbered cards
const cards = byTier('card').map((s) => `
  <div class="card" style="--rc:${REGIONS[s.region].c}">
    <div class="cmeta">${num(s)}${tag(s)}<span class="place">${esc(s.place)}</span>${badge(s)}</div>
    <h3>${esc(s.head)}</h3>
    <p>${esc(s.sum)}</p>
    <div class="srcline">${esc(s.outlets)}</div>
  </div>`).join('');

// --- also today
const also = byTier('also').map((s) => `
  <li><span class="an" style="color:${REGIONS[s.region].c}">${s.n}</span><span class="atag" style="background:${REGIONS[s.region].c}">${s.region}</span><b>${esc(s.head)}</b> ${esc(s.sum)} <i class="ab b-${s.src === '2+' ? 'two' : s.src}">${s.src === '2+' ? '2+' : s.src === 'off' ? 'OFF' : 'REP'}</i></li>`).join('');

// --- map with numbered pins
const MW = data.layout.mapW, MH = data.layout.mapH;
const proj = projector(MW, MH);
const pinXY = stories.filter((s) => s.lat !== undefined && s.tier !== 'also').map((s) => {
  const [x, y] = proj(s.lon + (s.dx ?? 0), s.lat + (s.dy ?? 0));
  return { n: s.n, x, y, r: s.tier === 'hero' ? 8.5 : 6.5 };
});
for (const a of pinXY) for (const b of pinXY) if (a.n < b.n && Math.hypot(a.x - b.x, a.y - b.y) < a.r + b.r + 1)
  console.warn(`PIN OVERLAP: ${a.n} and ${b.n} (${Math.hypot(a.x - b.x, a.y - b.y).toFixed(1)}px apart)`);
const pins = stories.filter((s) => s.lat !== undefined && s.tier !== 'also').map((s) => {
  const [x, y] = proj(s.lon + (s.dx ?? 0), s.lat + (s.dy ?? 0));
  const r = s.tier === 'hero' ? 8.5 : 6.5;
  return `<g><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${REGIONS[s.region].c}" stroke="#fff" stroke-width="1.3"/>` +
    `<text x="${x.toFixed(1)}" y="${(y + (s.tier === 'hero' ? 3.6 : 3)).toFixed(1)}" text-anchor="middle" font-size="${s.tier === 'hero' ? 10 : 8.5}" font-weight="700" fill="#fff">${s.n}</text></g>`;
}).join('');
const alsoDots = stories.filter((s) => s.lat !== undefined && s.tier === 'also').map((s) => {
  const [x, y] = proj(s.lon, s.lat);
  return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.4" fill="${REGIONS[s.region].c}" opacity=".85"/>`;
}).join('');
const map = `<svg width="${MW}" height="${MH}" viewBox="0 0 ${MW} ${MH}">
  <rect width="${MW}" height="${MH}" fill="#dfe8ef"/>
  <path d="${landPath(MW, MH)}" fill="#f7f4ec" stroke="#b9b1a0" stroke-width=".5"/>
  ${alsoDots}${pins}</svg>`;

// --- UTC timeline
const tl = data.timeline.map((e) => {
  const [h, m] = e.t.split(':').map(Number);
  const pct = ((h * 60 + m) / 1440) * 100;
  return { ...e, pct, s: stories.find((s) => s.id === e.id) };
});
const timeline = tl.map((e, i) => `
  <div class="tick ${i % 2 ? 'dn' : 'up'}${e.pct > 80 ? ' rt' : ''}" style="left:${e.pct.toFixed(2)}%;--rc:${REGIONS[e.s.region].c}">
    <div class="tdot"></div><div class="tlab"><b>${e.t}</b> ${esc(e.label)}</div></div>`).join('');
const hours = [0, 3, 6, 9, 12, 15, 18, 21, 24].map((h) =>
  `<span class="hr" style="left:${(h / 24) * 100}%">${String(h).padStart(2, '0')}</span>`).join('');

const numbers = data.numbers.map((n) => `<div class="nb"><div class="nv">${esc(n.v)}</div><div class="nl">${esc(n.l)}</div></div>`).join('');
const datecheck = data.datecheck.map((d) => `<li><b>${esc(d.date)}</b> ${esc(d.story)}</li>`).join('');

const css = readFileSync(join(root, 'build/style.css'), 'utf8');
const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
<div id="page">
  <header>
    <div class="kick">${esc(data.kicker)}</div>
    <h1>${esc(data.masthead)}</h1>
  </header>
  <div class="subhead">${esc(data.subhead)}</div>
  <div class="regions">${regionStrip}</div>
  <section class="heroes">${heroes}</section>
  <section class="mid">
    <div class="cards">${cards}</div>
    <aside>
      <div class="boxtitle">WHERE IT HAPPENED · pins = story numbers · dots = also today</div>
      <div class="map">${map}</div>
      <div class="boxtitle">THE DAY IN NUMBERS</div>
      <div class="numbers">${numbers}</div>
    </aside>
  </section>
  <section class="timeline"><div class="tltitle">27 NOV · UTC</div><div class="track">${hours}${timeline}</div></section>
  <section class="bottom">
    <div class="also"><div class="boxtitle">ALSO TODAY · 27 NOVEMBER 2026</div><ol>${also}</ol></div>
    <div class="dcheck"><div class="boxtitle">DATE CHECK · not on this page</div><ul>${datecheck}</ul></div>
  </section>
  <footer>${esc(data.footer)} <span class="badge b-two">2+ OUTLETS</span> confirmed by two or more outlets · <span class="badge b-off">OFFICIAL</span> government / agency statement · <span class="badge b-rep">REPORTED</span> one outlet so far</footer>
</div></body></html>`;

mkdirSync(join(root, 'out'), { recursive: true });
writeFileSync(join(root, 'out/page.html'), html);

const pw = join(homedir(), '.cache/ms-playwright/chromium-1223/chrome-linux64/chrome');
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? pw });
async function shot(scale, path) {
  const page = await browser.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: scale });
  await page.setContent(html, { waitUntil: 'load' });
  const overflow = await page.evaluate(() => {
    const bad = [];
    for (const el of document.querySelectorAll('.hero p, .card p, .also, .dcheck, .cards, aside, .numbers, .hbody')) {
      if (el.scrollHeight > el.clientHeight + 1) bad.push(`${el.className || el.tagName}: ${el.textContent.trim().slice(0, 40)} (+${el.scrollHeight - el.clientHeight}px)`);
    }
    const p = document.getElementById('page');
    if (p.scrollHeight > 1024) bad.push(`page height ${p.scrollHeight}`);
    return bad;
  });
  await page.screenshot({ path, type: 'png' });
  await page.close();
  return overflow;
}
const overflow = await shot(1, join(root, 'entry.png'));
{ // 300 px copy: a real downscale of the final PNG, as a thumbnail viewer would see it
  const page = await browser.newPage({ viewport: { width: 300, height: 300 } });
  const b64 = readFileSync(join(root, 'entry.png')).toString('base64');
  await page.setContent(`<body style="margin:0"><img src="data:image/png;base64,${b64}" style="width:300px;height:300px;display:block"></body>`);
  await page.screenshot({ path: join(root, 'out/preview-300.png') });
  await page.close();
}
await browser.close();
if (overflow.length) console.warn('OVERFLOW:\n  ' + overflow.join('\n  '));
console.log(`rendered ${stories.length} stories (${byTier('hero').length} hero, ${byTier('card').length} cards, ${byTier('also').length} also)`);
