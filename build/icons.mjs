// Flat editorial illustrations for the hero stories, drawn as inline SVG (viewBox 200x100).
const K = '#16181c';
const wrap = (body) => `<svg viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

const drone = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-14 0 L14 0 L4 -4 L-6 -4Z" fill="${K}"/><path d="M-2 -2 L-10 -12 L-4 -12 L6 -2Z M-2 2 L-10 12 L-4 12 L6 2Z" fill="${K}"/>
  <path d="M-14 -3 L-19 -7 L-17 0 L-19 7 L-14 3Z" fill="${c}"/></g>`;

const icons = {
  // Ukraine: drone swarm over a power pylon with a flash
  grid: (c) => wrap(`
    <rect x="0" y="84" width="200" height="16" fill="${c}" opacity=".25"/>
    <g stroke="${K}" stroke-width="2.2" fill="none" stroke-linejoin="round">
      <path d="M78 98 L92 26 L108 26 L122 98"/><path d="M84 70 L116 70 M88 50 L112 50 M80 40 L120 40 M86 84 L114 84"/>
      <path d="M84 70 L112 50 M116 70 L88 50 M80 40 L100 26 L120 40"/>
      <path d="M120 40 Q150 52 200 46 M80 40 Q50 52 0 46" stroke-width="1.2"/></g>
    <path d="M128 18 L118 40 L128 40 L120 60 L142 32 L131 32 L138 18Z" fill="#ffc21a" stroke="${K}" stroke-width="1.5"/>
    ${drone(36, 22, 1.1, c)}${drone(160, 16, 1.0, c)}${drone(172, 66, .8, c)}${drone(24, 64, .8, c)}${drone(60, 10, .7, c)}`),

  // Kuwait–Iran: two flags-as-desks, envelope (protest note) passing across
  summons: (c) => wrap(`
    <rect x="22" y="58" width="60" height="34" fill="${K}"/><rect x="118" y="58" width="60" height="34" fill="${K}"/>
    <rect x="22" y="58" width="60" height="6" fill="${c}"/><rect x="118" y="58" width="60" height="6" fill="#7b8794"/>
    <circle cx="52" cy="36" r="12" fill="${K}"/><path d="M34 58 Q52 40 70 58Z" fill="${K}"/>
    <circle cx="148" cy="36" r="12" fill="#3b4048"/><path d="M130 58 Q148 40 166 58Z" fill="#3b4048"/>
    <g transform="translate(100 34) rotate(-8)"><rect x="-20" y="-13" width="40" height="26" fill="#fff" stroke="${K}" stroke-width="2"/>
      <path d="M-20 -13 L0 3 L20 -13" fill="none" stroke="${K}" stroke-width="2"/><circle cx="0" cy="6" r="5" fill="${c}"/></g>
    <path d="M70 26 Q100 6 130 26" fill="none" stroke="${c}" stroke-width="2.5" stroke-dasharray="4 3"/>
    <path d="M126 20 L132 27 L123 29Z" fill="${c}"/>`),

  // Turkey–Saudi–Pakistan defence pact: three linked shields
  pact: (c) => wrap(`
    ${[[52, '#c8102e'], [100, '#006c35'], [148, '#01411c']].map(([x, f]) => `
      <path d="M${x - 22} 18 L${x + 22} 18 L${x + 22} 50 Q${x + 22} 78 ${x} 90 Q${x - 22} 78 ${x - 22} 50Z" fill="${f}" stroke="${K}" stroke-width="2"/>
      <path d="M${x - 8} 48 a10 10 0 1 0 12 -12 a8 8 0 1 1 -12 12Z" fill="#fff" opacity=".9"/>`).join('')}
    <path d="M30 56 L170 56" stroke="${c}" stroke-width="5" stroke-linecap="round" opacity=".9"/>
    <g fill="#fff" stroke="${K}" stroke-width="1.5"><circle cx="76" cy="56" r="5"/><circle cx="124" cy="56" r="5"/></g>`),

  // Yemen strike: ruined building with smoke
  strike: (c) => wrap(`
    <rect x="0" y="88" width="200" height="12" fill="${c}" opacity=".25"/>
    <path d="M54 88 L54 40 L80 40 L88 30 L96 44 L104 36 L112 50 L130 50 L130 88Z" fill="#8a7f70" stroke="${K}" stroke-width="2"/>
    <g fill="${K}">${[0, 1, 2].map((r) => [0, 1, 2].map((q) => `<rect x="${62 + q * 22}" y="${56 + r * 11}" width="9" height="6"/>`).join('')).join('')}</g>
    <g fill="#5d6168" opacity=".75"><circle cx="96" cy="24" r="12"/><circle cx="112" cy="16" r="10"/><circle cx="82" cy="18" r="8"/><circle cx="124" cy="8" r="7"/></g>
    <g fill="#9a907f" stroke="${K}" stroke-width="1"><rect x="136" y="82" width="12" height="6"/><rect x="42" y="80" width="9" height="8"/><rect x="150" y="84" width="7" height="4"/></g>`),

  // Border closure: barrier boom across a road
  border: (c) => wrap(`
    <path d="M70 100 L92 40 L108 40 L130 100Z" fill="#8b9097"/><path d="M100 46 L100 56 M100 66 L100 78 M100 88 L100 100" stroke="#fff" stroke-width="3"/>
    <rect x="34" y="40" width="10" height="56" fill="${K}"/>
    <g transform="rotate(-4 40 46)"><rect x="40" y="40" width="130" height="10" fill="#fff" stroke="${K}" stroke-width="2"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${48 + i * 22}" y="40" width="11" height="10" fill="${c}"/>`).join('')}</g>
    <circle cx="160" cy="24" r="12" fill="#e23b2e" stroke="${K}" stroke-width="2"/><rect x="152" y="21" width="16" height="6" fill="#fff"/>`),

  // Tanker disabled at sea
  tanker: (c) => wrap(`
    <path d="M0 72 Q25 66 50 72 T100 72 T150 72 T200 72 L200 100 L0 100Z" fill="${c}" opacity=".35"/>
    <path d="M28 54 L172 54 L160 76 L40 76Z" fill="${K}"/><rect x="132" y="36" width="24" height="18" fill="#e8e2d6" stroke="${K}" stroke-width="2"/>
    <rect x="58" y="48" width="64" height="6" fill="#b33"/>
    <g fill="#5d6168" opacity=".75"><circle cx="160" cy="26" r="8"/><circle cx="170" cy="16" r="7"/><circle cx="182" cy="10" r="5"/></g>
    <path d="M150 70 l6 -8 l2 6 l6 -6 l-2 9Z" fill="#ffb21a"/>`),

  // Hunger: empty bowl with wheat
  hunger: (c) => wrap(`
    <path d="M56 54 L144 54 Q140 86 100 88 Q60 86 56 54Z" fill="#fff" stroke="${K}" stroke-width="2.5"/>
    <path d="M50 54 L150 54" stroke="${K}" stroke-width="3"/>
    <g stroke="${c}" stroke-width="2.5" fill="none"><path d="M164 92 L164 20"/>${[0, 1, 2, 3].map((i) => `<path d="M164 ${28 + i * 12} q-9 -4 -10 -12 M164 ${28 + i * 12} q9 -4 10 -12"/>`).join('')}</g>`),

  // Ballot box (elections)
  ballot: (c) => wrap(`
    <rect x="62" y="40" width="76" height="52" fill="#fff" stroke="${K}" stroke-width="2.5"/>
    <rect x="80" y="40" width="40" height="5" fill="${K}"/>
    <g transform="translate(100 26) rotate(6)"><rect x="-14" y="-18" width="28" height="30" fill="#fff" stroke="${K}" stroke-width="2"/><path d="M-6 -4 l5 6 l9 -12" stroke="${c}" stroke-width="3" fill="none"/></g>
    <path d="M30 18 L170 88 M170 18 L30 88" stroke="${c}" stroke-width="5" opacity=".0"/>`),

  // Virus / outbreak
  virus: (c) => wrap(`
    <circle cx="100" cy="52" r="26" fill="${c}" stroke="${K}" stroke-width="2.5"/>
    ${Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; const x1 = 100 + Math.cos(a) * 26, y1 = 52 + Math.sin(a) * 26, x2 = 100 + Math.cos(a) * 38, y2 = 52 + Math.sin(a) * 38; return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${K}" stroke-width="2.5"/><circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="4" fill="${K}"/>`; }).join('')}
    <g fill="#fff" opacity=".7"><circle cx="92" cy="46" r="5"/><circle cx="108" cy="58" r="4"/><circle cx="104" cy="42" r="3"/></g>`),

  // Shopping (Black Friday)
  shopping: (c) => wrap(`
    <path d="M58 36 L142 36 L136 92 L64 92Z" fill="${c}" stroke="${K}" stroke-width="2.5"/>
    <path d="M80 44 L80 30 Q80 14 100 14 Q120 14 120 30 L120 44" fill="none" stroke="${K}" stroke-width="3"/>
    <text x="100" y="74" text-anchor="middle" font: font-family="Noto Sans Display" font-weight="800" font-size="20" fill="#fff">SALE</text>`),

  // Storm: cloud with rain and waves
  storm: (c) => wrap(`
    <path d="M56 50 Q50 28 74 28 Q82 10 104 16 Q126 8 134 28 Q154 28 150 50Z" fill="#7b8794" stroke="${K}" stroke-width="2"/>
    <g stroke="${c}" stroke-width="2.5">${[66, 82, 98, 114, 130].map((x) => `<path d="M${x} 58 l-6 14"/>`).join('')}</g>
    <path d="M0 86 Q25 76 50 86 T100 86 T150 86 T200 86 L200 100 L0 100Z" fill="${c}" opacity=".55"/>`),

  // Market chart
  chart: (c) => wrap(`
    <path d="M30 88 L170 88 M30 88 L30 14" stroke="${K}" stroke-width="2.5"/>
    <path d="M34 76 L60 64 L82 70 L108 44 L130 50 L164 22" fill="none" stroke="${c}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M154 20 L166 20 L166 32" fill="none" stroke="${c}" stroke-width="4"/>`),

  // Cyber breach: open padlock
  breach: (c) => wrap(`
    <rect x="70" y="46" width="60" height="44" rx="5" fill="${c}" stroke="${K}" stroke-width="2.5"/>
    <path d="M82 46 L82 30 Q82 12 100 12 Q118 12 118 30 L118 34" fill="none" stroke="${K}" stroke-width="5"/>
    <circle cx="100" cy="64" r="6" fill="${K}"/><rect x="97" y="66" width="6" height="12" fill="${K}"/>
    <g font-family="Noto Sans Mono" font-size="9" fill="${K}" opacity=".6"><text x="18" y="30">0101</text><text x="150" y="40">1101</text><text x="14" y="80">1001</text><text x="152" y="86">0110</text></g>`),

  // EU budget: torn euro note
  budget: (c) => wrap(`
    <g transform="rotate(-6 70 54)"><rect x="24" y="30" width="72" height="44" fill="#d9e6f7" stroke="${K}" stroke-width="2"/><text x="60" y="61" text-anchor="middle" font-family="Noto Sans Display" font-weight="800" font-size="24" fill="${c}">€</text></g>
    <g transform="rotate(8 130 54)"><rect x="104" y="30" width="72" height="44" fill="#d9e6f7" stroke="${K}" stroke-width="2"/><g fill="#f4d23a" transform="translate(140 52)">${Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return `<circle cx="${(Math.cos(a) * 12).toFixed(1)}" cy="${(Math.sin(a) * 12).toFixed(1)}" r="2.6"/>`; }).join('')}</g></g>`),
};

export function icon(name, c) {
  const f = icons[name];
  if (!f) throw new Error(`no icon ${name}`);
  return f(c);
}
