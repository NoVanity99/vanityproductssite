// Builds the EXAMPLE screenshots in public/screenshots/.
//
// These are stand-ins drawn with HTML, not captures of the real apps. Once you
// have real screenshots, drop them into public/screenshots/<product>/ under
// the same file names (or change `src` in products.config.ts) and delete this
// folder. Nothing in the site depends on it.
//
// Run:  node scripts/mock-screenshots/render.mjs
// Needs Playwright with Chromium (npm i -D playwright && npx playwright install chromium).
//
// The artwork in wallpapers/ is rendered from Vanity Wallpaper's own shaders.

import { mkdir, readdir, readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

// require() rather than import, so a globally installed Playwright is found too.
const { chromium } = createRequire(import.meta.url)("playwright");

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, "../../public/screenshots");

// ---------------------------------------------------------------- artwork

const artFiles = (await readdir(join(here, "wallpapers"))).filter((f) => f.endsWith(".jpg"));
const artCss = (
  await Promise.all(
    artFiles.map(async (file) => {
      const data = (await readFile(join(here, "wallpapers", file))).toString("base64");
      return `.a-${file.replace(".jpg", "")}{background-image:url(data:image/jpeg;base64,${data})}`;
    }),
  )
).join("\n");

// ---------------------------------------------------------------- icons

const paths = {
  play: '<path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5z" fill="currentColor" stroke="none"/>',
  pause: '<path d="M7 5h3.5v14H7zM13.500 5H17v14h-3.500z" fill="currentColor" stroke="none"/>',
  next: '<path d="M6 6v12l9-6zM17 6v12" fill="currentColor"/>',
  prev: '<path d="M18 6v12l-9-6zM7 6v12" fill="currentColor"/>',
  heart: '<path d="M12 20s-7-4.400-7-9.500A4 4 0 0 1 12 8a4 4 0 0 1 7 2.500c0 5.100-7 9.500-7 9.500z"/>',
  heartFill: '<path d="M12 20s-7-4.400-7-9.500A4 4 0 0 1 12 8a4 4 0 0 1 7 2.500c0 5.100-7 9.500-7 9.500z" fill="currentColor"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="m20 20-4.500-4.500"/>',
  home: '<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z"/>',
  library: '<path d="M5 4v16M10 4v16M15 5l4 15"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.500"/><rect x="13" y="4" width="7" height="7" rx="1.500"/><rect x="4" y="13" width="7" height="7" rx="1.500"/><rect x="13" y="13" width="7" height="7" rx="1.500"/>',
  chart: '<path d="M5 20V10M12 20V4M19 20v-7"/>',
  users: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20a6.500 6.500 0 0 1 13 0M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500a6 6 0 0 1 3.500 5.500"/>',
  download: '<path d="M12 4v11m0 0 4-4m-4 4-4-4M5 19h14"/>',
  check: '<circle cx="12" cy="12" r="9" fill="currentColor" stroke="none"/><path d="m8 12.300 2.700 2.700L16 9.500" stroke="#111"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M5.600 18.400l2.100-2.100M16.300 7.700l2.100-2.100"/>',
  back: '<path d="M15 5 8 12l7 7"/>',
  eye: '<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/>',
  shuffle: '<path d="M3 7h3.500c5 0 6 10 11 10H21M3 17h3.500c1.500 0 2.600-.900 3.500-2.200M21 7h-3.500c-1.500 0-2.600.900-3.500 2.200M18.500 4.500 21 7l-2.500 2.500M18.500 14.500 21 17l-2.500 2.500"/>',
  repeat: '<path d="M4 12V9a2 2 0 0 1 2-2h13m0 0-3-3m3 3-3 3M20 12v3a2 2 0 0 1-2 2H5m0 0 3 3m-3-3 3-3"/>',
  queue: '<path d="M4 6h16M4 11h16M4 16h9M17 14v6l4-3z"/>',
  lyrics: '<path d="M5 5h14v10H10l-5 4z"/>',
  timer: '<circle cx="12" cy="13" r="7"/><path d="M12 9.500V13l2.500 1.500M9.500 3h5"/>',
  flame: '<path d="M12 21c4 0 6.500-2.800 6.500-6.300 0-3.200-2-5-3.500-7.200-.500 2-1.500 3-2.500 3.500.500-3-1-6-3.500-8 .300 3.500-3.500 6-3.500 11.200C5.500 18.200 8 21 12 21z"/>',
  tv: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8"/>',
  film: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4"/>',
  image: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="15" cy="9" r="1.500"/><path d="m4 17 5-5 4 4 2-2 5 5"/>',
  sparkle: '<path d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800z"/>',
  dice: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1" fill="currentColor"/><circle cx="15" cy="15" r="1" fill="currentColor"/><circle cx="15" cy="9" r="1" fill="currentColor"/><circle cx="9" cy="15" r="1" fill="currentColor"/>',
  star: '<path d="m12 4 2.400 5 5.600.700-4.100 3.800 1.100 5.500-5-2.800-5 2.800 1.100-5.500L4 9.700 9.600 9z" fill="currentColor"/>',
  more: '<circle cx="5" cy="12" r="1.500" fill="currentColor"/><circle cx="12" cy="12" r="1.500" fill="currentColor"/><circle cx="19" cy="12" r="1.500" fill="currentColor"/>',
  volume: '<path d="M4 10v4h3l5 4V6l-5 4zM16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11"/>',
};
const icon = (name, size = 20) =>
  `<svg class="i" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round">${paths[name].replaceAll(/(\d)\.(\d)00/g, "$1.$2")}</svg>`;

// ---------------------------------------------------------------- shared styles

const base = `
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%;overflow:hidden}
body{font-family:Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased;font-size:13px;line-height:1.35}
.i{display:block;flex:none}
.row{display:flex;align-items:center}
.col{display:flex;flex-direction:column}
.grow{flex:1;min-width:0}
.art{background-size:cover;background-position:center}
.muted{color:var(--muted)}
.low{background-position:center 77%!important}
.b{font-weight:600}
h1,h2,h3{font-weight:700;letter-spacing:-.02em}
.poster{position:relative;border-radius:10px;overflow:hidden;aspect-ratio:2/3;background-size:cover;background-position:center}
.poster span{position:absolute;inset:auto 0 0 0;padding:28px 10px 10px;font-weight:800;font-size:13px;letter-spacing:-.01em;line-height:1.1;color:#fff;background:linear-gradient(transparent,rgba(0,0,0,.75))}
.status{height:44px;padding:14px 26px 0;justify-content:space-between;font-weight:600;font-size:14px}
.status i{display:inline-block;width:22px;height:11px;border:1.500px solid currentColor;border-radius:3px;position:relative;opacity:.9}
.status i:after{content:"";position:absolute;inset:1.500px 5px 1.500px 1.500px;background:currentColor;border-radius:1px}
${artCss}
`;

const statusBar = `<div class="row status"><span>9:41</span><i></i></div>`;
const poster = ([title, art], extra = "") => `<div class="poster a-${art}" ${extra}><span>${title}</span></div>`;

// ---------------------------------------------------------------- Vanity Launcher

const games = [
  ["Starfall Odyssey", "nebula"],
  ["Hollow Coast", "ocean-waves"],
  ["Ironvale", "misty-mountains"],
  ["Ember Run", "lava-lamp"],
  ["Paper Kingdoms", "paper-layers"],
  ["Deep Current", "flowing-ink"],
  ["Orbitfall", "ringed-planet"],
  ["Mossgrove", "fireflies"],
  ["Last Lantern", "slow-sunset"],
  ["Gravity Well", "black-hole"],
  ["Northern Line", "aurora"],
  ["Sunburst Rally", "sunburst"],
  ["Petalfall", "cherry-blossom"],
  ["Contour", "contour-lines"],
  ["Low Orbit", "planet-horizon"],
  ["Silkroad Drift", "silk-waves"],
];

const launcherCss = `
body{--bg:#0b0d12;--surface:#12151c;--border:#262b36;--text:#e8ebf1;--muted:#8a91a0;--accent:#ff4747;background:var(--bg);color:var(--text);display:flex}
.side{width:214px;background:var(--surface);border-right:1px solid var(--border);padding:18px 12px;gap:2px}
.logo{font-size:19px;font-weight:800;letter-spacing:-.03em;gap:9px;padding:0 8px 4px}
.logo b{width:26px;height:26px;border-radius:8px;background:var(--accent);display:grid;place-items:center}
.level{margin:8px 8px 16px;font-size:11px;color:var(--muted)}
.level div{height:4px;border-radius:2px;background:var(--border);margin-top:6px;overflow:hidden}
.level div:after{content:"";display:block;width:62%;height:100%;background:var(--accent)}
.nav{gap:11px;padding:8px 10px;border-radius:8px;color:var(--muted);font-weight:500}
.nav.on{background:rgba(255,71,71,.12);color:var(--text)}
.nav.on .i{color:var(--accent)}
.cap{font-size:10.500px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);padding:18px 10px 6px;font-weight:600}
.main{flex:1;min-width:0;padding:18px 26px;overflow:hidden}
.searchbox{height:36px;border-radius:9px;background:var(--surface);border:1px solid var(--border);padding:0 12px;gap:9px;color:var(--muted);width:340px}
.kbd{margin-left:auto;font-size:10.500px;border:1px solid var(--border);border-radius:5px;padding:1px 6px}
.btn{height:36px;border-radius:9px;padding:0 14px;gap:8px;font-weight:600;border:1px solid var(--border);background:var(--surface)}
.btn.primary{background:var(--accent);border-color:var(--accent);color:#fff}
.chip{padding:5px 12px;border-radius:99px;border:1px solid var(--border);color:var(--muted);font-weight:500;font-size:12px}
.chip.on{background:var(--text);color:var(--bg);border-color:var(--text)}
.card{background:var(--surface);border:1px solid var(--border);border-radius:14px}
.dot{width:8px;height:8px;border-radius:50%;background:#3ddc84}
`;

const launcherSide = (active) => `
<div class="col side">
  <div class="row logo"><b>${icon("play", 14)}</b>Vanity</div>
  <div class="level">Level 14 · 8,420 XP<div></div></div>
  ${[
    ["grid", "Library"],
    ["flame", "Trending"],
    ["chart", "Stats"],
    ["users", "Friends"],
    ["download", "Downloads"],
  ]
    .map(([i, label]) => `<div class="row nav ${label === active ? "on" : ""}">${icon(i, 18)}${label}</div>`)
    .join("")}
  <div class="cap">Collections</div>
  ${["Favorites", "Co-op nights", "Backlog", "Short sessions"].map((c) => `<div class="row nav">${icon("heart", 16)}${c}</div>`).join("")}
  <div class="grow"></div>
  <div class="row nav">${icon("settings", 18)}Settings</div>
</div>`;

const launcherLibrary = `<style>${base}${launcherCss}
.jump{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:12px 0 22px}
.jump .card{overflow:hidden;position:relative;height:186px}
.jump .art{position:absolute;inset:0;background-position:center 35%}
.jump .info{position:absolute;inset:auto 0 0 0;padding:34px 14px 12px;background:linear-gradient(transparent,rgba(0,0,0,.85))}
.pgrid{display:grid;grid-template-columns:repeat(7,1fr);gap:14px;margin-top:14px}
</style>
${launcherSide("Library")}
<div class="main">
  <div class="row" style="gap:10px">
    <div class="row searchbox">${icon("search", 16)}Search games, pages, actions<span class="kbd">Ctrl K</span></div>
    <div class="grow"></div>
    <div class="row btn">${icon("sparkle", 16)}Vibe Check</div>
    <div class="row btn">${icon("dice", 16)}Surprise me</div>
  </div>
  <h2 style="font-size:17px;margin-top:22px">Jump back in</h2>
  <div class="jump">
    ${[
      [games[0], "Played 2 hours ago · 41 h"],
      [games[1], "Played yesterday · 18 h"],
      [games[2], "Played Sunday · 63 h"],
    ]
      .map(
        ([[title, art], meta]) => `<div class="card"><div class="art a-${art}"></div><div class="info row"><div class="grow"><div class="b" style="font-size:16px">${title}</div><div style="font-size:12px;opacity:.75">${meta}</div></div><div class="row btn primary" style="height:32px">${icon("play", 14)}Play</div></div></div>`,
      )
      .join("")}
  </div>
  <div class="row" style="gap:8px">
    <h2 style="font-size:17px;margin-right:8px">All games <span class="muted" style="font-weight:500">48</span></h2>
    <span class="chip on">All</span><span class="chip">Steam</span><span class="chip">Epic</span><span class="chip">GOG</span><span class="chip">EA</span><span class="chip">Ubisoft</span>
    <div class="grow"></div><span class="muted">Recently played</span>
  </div>
  <div class="pgrid">${games.slice(0, 14).map((g) => poster(g)).join("")}</div>
</div>`;

const launcherGame = `<style>${base}${launcherCss}
.main{padding:0;position:relative}
.hero{height:330px;position:relative}
.hero .art{position:absolute;inset:0;background-position:center 30%}
.hero:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,13,18,.1) 30%,var(--bg))}
.body{position:relative;margin-top:-150px;padding:0 34px;z-index:1}
.stat{padding:14px 16px;flex:1}
.stat b{display:block;font-size:19px;letter-spacing:-.02em;margin-top:3px}
.shot{flex:1;aspect-ratio:16/9;border-radius:10px}
dl{display:grid;grid-template-columns:auto 1fr;gap:9px 18px}dt{color:var(--muted)}
</style>
${launcherSide("Library")}
<div class="main">
  <div class="hero"><div class="art a-nebula"></div></div>
  <div class="body">
    <div class="row" style="gap:8px;margin-bottom:10px"><span class="chip on" style="background:var(--accent);border-color:var(--accent);color:#fff">Playing</span><span class="chip" style="color:var(--text);background:rgba(0,0,0,.35)">Steam</span><span class="chip" style="color:var(--text);background:rgba(0,0,0,.35)">Action RPG</span></div>
    <h1 style="font-size:46px">Starfall Odyssey</h1>
    <div class="row" style="gap:10px;margin-top:18px">
      <div class="row btn primary" style="height:46px;padding:0 30px;font-size:16px;border-radius:12px">${icon("play", 18)}Play</div>
      <div class="row btn" style="height:46px;border-radius:12px">${icon("heartFill", 18)}Favorite</div>
      <div class="row btn" style="height:46px;border-radius:12px">${icon("more", 18)}</div>
    </div>
    <div class="row card" style="margin-top:22px">
      <div class="stat"><span class="muted">Playtime</span><b>41 h 12 m</b></div>
      <div class="stat"><span class="muted">Last played</span><b>2 hours ago</b></div>
      <div class="stat"><span class="muted">Sessions</span><b>28</b></div>
      <div class="stat"><span class="muted">Usual session</span><b>1 h 28 m</b></div>
      <div class="stat"><span class="muted">Your rating</span><b class="row" style="display:flex;color:#f5c33b;gap:1px">${icon("star", 19).repeat(4)}<span style="opacity:.25">${icon("star", 19)}</span></b></div>
    </div>
    <div class="row" style="gap:30px;margin-top:22px;align-items:flex-start">
      <div class="grow">
        <p style="font-size:14px;line-height:1.6;color:#c3c8d2">Chart a course across a shattered star system, rebuild your ship one salvaged part at a time, and decide which of the drifting colonies you can afford to save. An open-ended journey where every jump costs something.</p>
        <div class="row" style="gap:12px;margin-top:18px"><div class="shot art a-aurora"></div><div class="shot art a-ringed-planet"></div><div class="shot art a-black-hole"></div></div>
      </div>
      <dl class="card" style="padding:16px 18px;width:270px"><dt>Developer</dt><dd>Lumen Foundry</dd><dt>Released</dt><dd>March 2025</dd><dt>Genres</dt><dd>Action RPG, Space</dd><dt>Source</dt><dd>Steam</dd><dt>Status</dt><dd>Playing</dd></dl>
    </div>
  </div>
</div>`;

const bars = [35, 62, 20, 0, 78, 96, 44, 30, 55, 12, 68, 88, 40, 72];
const year = Array.from({ length: 26 * 7 }, (_, i) => [0, 0, 1, 0, 2, 1, 3, 0, 1, 2, 4, 0, 3][(i * 7 + (i % 5) * 3 + ((i / 7) | 0)) % 13]);
const launcherStats = `<style>${base}${launcherCss}
.tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:18px}
.tiles .card{padding:16px 18px}.tiles b{display:block;font-size:26px;letter-spacing:-.03em;margin-top:4px}
.chart{height:170px;align-items:flex-end;gap:10px;margin-top:16px}
.chart div{flex:1;border-radius:5px 5px 2px 2px;background:var(--accent);min-height:3px}
.most .art{width:34px;height:46px;border-radius:6px}
.track{height:6px;border-radius:3px;background:var(--border);overflow:hidden;margin-top:6px}.track div{height:100%;background:var(--accent)}
.year{display:grid;grid-template-rows:repeat(7,1fr);grid-auto-flow:column;gap:4px;margin-top:14px}
.year i{aspect-ratio:1;border-radius:3px;background:var(--border)}
</style>
${launcherSide("Stats")}
<div class="main">
  <div class="row"><h1 style="font-size:26px">Stats</h1><div class="grow"></div><div class="row btn primary">${icon("play", 14)}Play your Wrapped</div></div>
  <div class="tiles">
    <div class="card"><span class="muted">Total playtime</span><b>312 h</b></div>
    <div class="card"><span class="muted">This week</span><b>9 h 40 m</b></div>
    <div class="card"><span class="muted">Current streak</span><b>6 days</b></div>
    <div class="card"><span class="muted">Games played</span><b>23</b></div>
  </div>
  <div class="row" style="gap:14px;margin-top:14px;align-items:stretch">
    <div class="card grow" style="padding:18px">
      <div class="row"><h3 style="font-size:15px">Last 14 days</h3><div class="grow"></div><span class="muted">Hours per day</span></div>
      <div class="row chart">${bars.map((h) => `<div style="height:${h}%;opacity:${h > 70 ? 1 : 0.55}"></div>`).join("")}</div>
      <div class="row muted" style="justify-content:space-between;margin-top:8px;font-size:11px"><span>2 weeks ago</span><span>Last week</span><span>Today</span></div>
    </div>
    <div class="card col most" style="padding:18px;width:360px;gap:13px">
      <h3 style="font-size:15px">Most played</h3>
      ${[
        [games[2], "63 h", 100],
        [games[0], "41 h", 65],
        [games[5], "36 h", 57],
        [games[1], "18 h", 29],
      ]
        .map(
          ([[title, art], time, pct]) => `<div class="row" style="gap:12px"><div class="art a-${art}"></div><div class="grow"><div class="row"><span class="b grow">${title}</span><span class="muted">${time}</span></div><div class="track"><div style="width:${pct}%"></div></div></div></div>`,
        )
        .join("")}
    </div>
  </div>
  <div class="card" style="padding:18px;margin-top:14px">
    <div class="row"><h3 style="font-size:15px">Your year</h3><div class="grow"></div><span class="muted">142 days played</span></div>
    <div class="year" style="grid-template-columns:repeat(26,1fr);width:74%">${year.map((v) => `<i style="${v ? `background:rgba(255,71,71,${0.25 + v * 0.18})` : ""}"></i>`).join("")}</div>
  </div>
</div>`;

// ---------------------------------------------------------------- Vanity Player

const albums = [
  ["Night Swim", "Oslo Blue", "silk-waves"],
  ["Golden Hour Radio", "Mara Lune", "slow-sunset"],
  ["Low Tide", "Juno Vale", "ocean-waves"],
  ["Soft Static", "Paper Harbor", "soft-orbs"],
  ["Citrus", "Hale & Wren", "lava-lamp"],
  ["Atlas of Small Rooms", "The Quiet Hours", "paper-layers"],
];
const mixes = [
  ["Forgotten favorites", "Songs you loved and left", "liquid-gradient"],
  ["Deep cuts", "From albums you know well", "flowing-ink"],
  ["Time machine", "What you played a year ago", "sunburst"],
  ["Never played", "In your library, still waiting", "contour-lines"],
];

const playerCss = `
body{--bg:#0f0e14;--surface:#19171f;--raise:#24212c;--text:#f3f1f8;--muted:#a09bb0;--accent:#a98bff;background:var(--bg);color:var(--text)}
.sq{aspect-ratio:1;border-radius:10px}
.pill{padding:7px 14px;border-radius:99px;background:var(--raise);font-weight:500}
.pill.on{background:var(--text);color:var(--bg)}
.prog{height:4px;border-radius:2px;background:rgba(255,255,255,.18);position:relative}
.prog:before{content:"";position:absolute;inset:0 57% 0 0;background:#fff;border-radius:2px}
.tabs{height:76px;padding:10px 0 22px;border-top:1px solid rgba(255,255,255,.07);background:var(--surface)}
.tabs div{flex:1;align-items:center;gap:4px;font-size:11px;color:var(--muted);font-weight:500}
.tabs .on{color:var(--text)}
`;

const playerDesktop = `<style>${base}${playerCss}
body{display:grid;grid-template-columns:226px 1fr 286px;grid-template-rows:1fr 84px}
.side{background:#0a090e;padding:20px 12px;gap:2px}
.nav{gap:12px;padding:9px 12px;border-radius:9px;color:var(--muted);font-weight:600;font-size:14px}.nav.on{color:var(--text);background:var(--surface)}
.pl{gap:10px;padding:6px 12px;color:var(--muted)}.pl .art{width:34px;height:34px;border-radius:6px}
.main{padding:26px 30px;overflow:hidden;background:linear-gradient(180deg,#2a2148,var(--bg) 300px)}
.cards{display:grid;gap:16px;margin-top:14px}
.card{background:rgba(255,255,255,.05);border-radius:14px;padding:12px;min-width:0}
.queue{background:var(--surface);padding:22px 18px;border-left:1px solid rgba(255,255,255,.06);overflow:hidden}
.q{gap:11px;padding:7px 0}.q .art{width:40px;height:40px;border-radius:6px}
.bar{grid-column:1/-1;background:#16141c;border-top:1px solid rgba(255,255,255,.07);padding:0 20px;gap:20px}
.round{width:40px;height:40px;border-radius:50%;background:#fff;color:#111;display:grid;place-items:center}
</style>
<div class="col side">
  <div class="row" style="font-size:18px;font-weight:800;letter-spacing:-.03em;padding:0 12px 16px;gap:9px"><span style="width:26px;height:26px;border-radius:8px;background:var(--accent);color:#16122a;display:grid;place-items:center">${icon("play", 14)}</span>Vanity Player</div>
  <div class="row nav on">${icon("home")}Home</div>
  <div class="row nav">${icon("search")}Search</div>
  <div class="row nav">${icon("library")}Library</div>
  <div class="muted" style="font-size:11px;letter-spacing:.08em;text-transform:uppercase;font-weight:600;padding:22px 12px 8px">Playlists</div>
  <div class="row pl"><div class="art" style="background:linear-gradient(135deg,#a98bff,#5b3fd1);display:grid;place-items:center;color:#fff">${icon("heartFill", 16)}</div><div><div style="color:var(--text);font-weight:500">Liked Songs</div>318 songs</div></div>
  ${[
    ["Late drives", "42 songs", "nebula"],
    ["Sunday kitchen", "27 songs", "cherry-blossom"],
    ["Focus, no words", "64 songs", "contour-lines"],
    ["Most Played", "50 songs", "aurora"],
  ]
    .map(([name, count, art]) => `<div class="row pl"><div class="art a-${art}"></div><div><div style="color:var(--text);font-weight:500">${name}</div>${count}</div></div>`)
    .join("")}
</div>
<div class="main">
  <h1 style="font-size:30px">Good evening</h1>
  <h2 style="font-size:18px;margin-top:24px">Made for you</h2>
  <div class="cards" style="grid-template-columns:repeat(4,1fr)">
    ${mixes.map(([name, sub, art]) => `<div class="card"><div class="art sq a-${art}"></div><div class="b" style="margin-top:11px;font-size:14px">${name}</div><div class="muted" style="font-size:12px;margin-top:2px">${sub}</div></div>`).join("")}
  </div>
  <h2 style="font-size:18px;margin-top:26px">Recently played</h2>
  <div class="cards" style="grid-template-columns:repeat(5,1fr)">
    ${albums.slice(0, 5).map(([name, artist, art]) => `<div class="card"><div class="art sq a-${art}"></div><div class="b" style="margin-top:11px;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${name}</div><div class="muted" style="font-size:12px;margin-top:2px">${artist}</div></div>`).join("")}
  </div>
</div>
<div class="queue">
  <h3 style="font-size:16px">Up next</h3>
  <div class="muted" style="margin:4px 0 10px">Playing from Deep cuts</div>
  ${[
    ["Paper Boats", "Oslo Blue", "silk-waves", "3:58"],
    ["Slow Weather", "Juno Vale", "ocean-waves", "4:21"],
    ["Marigold", "Mara Lune", "slow-sunset", "3:12"],
    ["Room With No Clock", "The Quiet Hours", "paper-layers", "5:04"],
    ["Tangerine Sky", "Hale & Wren", "lava-lamp", "2:49"],
    ["Static Bloom", "Paper Harbor", "soft-orbs", "3:33"],
    ["North Window", "Oslo Blue", "aurora", "4:10"],
    ["Halfway Home", "Mara Lune", "misty-mountains", "3:41"],
  ]
    .map(([t, a, art, d], i) => `<div class="row q"><div class="art a-${art}"></div><div class="grow"><div class="b" style="${i === 0 ? "color:var(--accent)" : ""}">${t}</div><div class="muted" style="font-size:12px">${a}</div></div><span class="muted" style="font-size:12px">${d}</span></div>`)
    .join("")}
</div>
<div class="row bar">
  <div class="row" style="gap:12px;width:270px"><div class="art a-silk-waves" style="width:54px;height:54px;border-radius:8px"></div><div><div class="b" style="font-size:14px">Paper Boats</div><div class="muted">Oslo Blue</div></div><span style="color:var(--accent);margin-left:8px">${icon("heartFill", 18)}</span></div>
  <div class="col grow" style="align-items:center;gap:9px">
    <div class="row" style="gap:22px;color:var(--muted)">${icon("shuffle", 18)}<span style="color:var(--text)">${icon("prev", 22)}</span><span class="round">${icon("pause", 20)}</span><span style="color:var(--text)">${icon("next", 22)}</span>${icon("repeat", 18)}</div>
    <div class="row muted" style="gap:10px;width:100%;max-width:520px;font-size:11px">1:42<div class="prog grow"></div>3:58</div>
  </div>
  <div class="row muted" style="gap:16px;width:270px;justify-content:flex-end">${icon("lyrics", 18)}${icon("queue", 18)}${icon("volume", 18)}<div class="prog" style="width:90px"></div></div>
</div>`;

const playerNowPlaying = `<style>${base}${playerCss}
body{background:linear-gradient(180deg,#4a3a8c 0%,#1d1736 55%,#0f0e14 100%)}
.wrap{padding:6px 26px}
.round{width:72px;height:72px;border-radius:50%;background:#fff;color:#111;display:grid;place-items:center}
</style>
${statusBar}
<div class="col wrap">
  <div class="row" style="justify-content:space-between;padding:10px 0 26px"><span style="transform:rotate(-90deg)">${icon("back", 24)}</span><div style="text-align:center"><div style="font-size:11px;letter-spacing:.08em;text-transform:uppercase;opacity:.7">Playing from</div><div class="b">Deep cuts</div></div>${icon("more", 24)}</div>
  <div class="art sq a-silk-waves" style="border-radius:16px;box-shadow:0 24px 50px rgba(0,0,0,.45)"></div>
  <div class="row" style="margin-top:30px"><div class="grow"><h1 style="font-size:25px">Paper Boats</h1><div style="font-size:16px;opacity:.75;margin-top:3px">Oslo Blue</div></div><span style="color:var(--accent)">${icon("heartFill", 28)}</span></div>
  <div class="prog" style="margin-top:26px"></div>
  <div class="row" style="justify-content:space-between;font-size:12px;opacity:.7;margin-top:8px"><span>1:42</span><span>3:58</span></div>
  <div class="row" style="justify-content:space-between;margin-top:14px">${icon("shuffle", 24)}${icon("prev", 38)}<span class="round">${icon("pause", 32)}</span>${icon("next", 38)}<span style="color:var(--accent)">${icon("repeat", 24)}</span></div>
  <div class="row" style="justify-content:space-between;margin-top:30px;opacity:.85">${icon("lyrics", 22)}<span class="row pill" style="gap:7px;font-size:12px;background:rgba(255,255,255,.12)"><span style="color:#6ee7a8">${icon("check", 16)}</span>Downloaded</span>${icon("timer", 22)}${icon("queue", 22)}</div>
  <div style="margin-top:26px;border-radius:16px;background:rgba(255,255,255,.1);padding:18px"><div style="font-size:11px;letter-spacing:.08em;text-transform:uppercase;opacity:.7;font-weight:600">Lyrics</div><p style="font-size:19px;font-weight:700;line-height:1.4;margin-top:10px">Fold the map into a paper boat<br><span style="opacity:.45">and let the river read it</span></p></div>
</div>`;

const playerLibrary = `<style>${base}${playerCss}
body{display:flex;flex-direction:column}
.list{padding:0 20px;gap:14px}
.it .art{width:56px;height:56px;border-radius:8px}
.mini{margin:0 10px 8px;background:#3a2f6b;border-radius:12px;padding:8px 12px 8px 8px;gap:11px}
</style>
${statusBar}
<div class="row" style="padding:12px 20px 14px"><h1 style="font-size:28px" class="grow">Library</h1>${icon("search", 24)}</div>
<div class="row" style="gap:8px;padding:0 20px 18px"><span class="pill on">Playlists</span><span class="pill">Albums</span><span class="pill">Artists</span><span class="pill">Downloaded</span></div>
<div class="col list grow">
  <div class="row it" style="gap:14px"><div class="art" style="background:linear-gradient(135deg,#a98bff,#5b3fd1);display:grid;place-items:center">${icon("heartFill", 24)}</div><div class="grow"><div class="b" style="font-size:16px">Liked Songs</div><div class="muted">Playlist · 318 songs</div></div><span style="color:#6ee7a8">${icon("check", 20)}</span></div>
  <div class="row it" style="gap:14px"><div class="art" style="background:var(--raise);display:grid;place-items:center;color:var(--accent)">${icon("chart", 24)}</div><div class="grow"><div class="b" style="font-size:16px">Most Played</div><div class="muted">Made for you · 50 songs</div></div></div>
  ${[
    ["Late drives", "Playlist · 42 songs", "nebula", 1],
    ["Sunday kitchen", "Playlist · 27 songs", "cherry-blossom", 0],
    ["Focus, no words", "Playlist · 64 songs", "contour-lines", 1],
    ["Night Swim", "Album · Oslo Blue", "silk-waves", 1],
    ["Golden Hour Radio", "Album · Mara Lune", "slow-sunset", 0],
    ["Low Tide", "Album · Juno Vale", "ocean-waves", 1],
  ]
    .map(([name, sub, art, dl]) => `<div class="row it" style="gap:14px"><div class="art a-${art}"></div><div class="grow"><div class="b" style="font-size:16px">${name}</div><div class="muted">${sub}</div></div>${dl ? `<span style="color:#6ee7a8">${icon("check", 20)}</span>` : `<span class="muted">${icon("download", 20)}</span>`}</div>`)
    .join("")}
</div>
<div class="row mini"><div class="art a-silk-waves" style="width:42px;height:42px;border-radius:7px"></div><div class="grow"><div class="b">Paper Boats</div><div style="opacity:.7;font-size:12px">Oslo Blue</div></div>${icon("heartFill", 22)}${icon("pause", 26)}</div>
<div class="row tabs"><div class="col">${icon("home", 24)}Home</div><div class="col">${icon("search", 24)}Search</div><div class="col on">${icon("library", 24)}Library</div></div>`;

// ---------------------------------------------------------------- VanityTV

const shows = [
  ["Low Orbit", "planet-horizon"],
  ["The Long Meridian", "misty-mountains"],
  ["Saltwater", "ocean-waves"],
  ["Northbound", "aurora"],
  ["Glass Orchard", "cherry-blossom"],
  ["Echo Station", "ringed-planet"],
  ["A Small Winter", "soft-orbs"],
  ["Harbor Lights", "fireflies"],
  ["Kite Season", "sunburst"],
  ["Ninth Moon", "nebula"],
];

const tvCss = `
body{--bg:#0c0d13;--text:#f2f1f6;--muted:#9a98a8;--accent:#8ab4ff;background:var(--bg);color:var(--text)}
.wide{position:relative;aspect-ratio:16/9;border-radius:10px;overflow:hidden;background-size:cover;background-position:center 40%}
.wide .t{position:absolute;inset:auto 0 0 0;padding:26px 12px 12px;background:linear-gradient(transparent,rgba(0,0,0,.85));font-weight:600}
.wide .p{position:absolute;left:0;bottom:0;height:4px;background:var(--accent)}
.focus{outline:3px solid #fff;outline-offset:3px;transform:scale(1.04)}
.tbtn{height:46px;border-radius:10px;padding:0 22px;gap:9px;font-weight:600;font-size:15px;background:rgba(255,255,255,.14)}
.tbtn.on{background:#fff;color:#0c0d13}
`;

const tvHome = `<style>${base}${tvCss}
.top{position:absolute;inset:0 0 auto 0;padding:26px 48px;gap:30px;font-size:15px;font-weight:500;z-index:2}
.hero{height:440px;position:relative}
.hero .art{position:absolute;inset:0;background-position:center 62%}
.hero:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(12,13,19,.92) 0%,rgba(12,13,19,.35) 55%,transparent),linear-gradient(0deg,var(--bg) 0%,transparent 45%)}
.hero .copy{position:absolute;left:48px;bottom:96px;z-index:1;width:480px}
.rows{position:relative;margin-top:-76px;padding:0 48px;z-index:1}
.r{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-top:12px}
</style>
<div class="row top"><span style="font-size:20px;font-weight:800;letter-spacing:-.03em;margin-right:14px">VanityTV</span><span style="border-bottom:2px solid #fff;padding-bottom:4px">Home</span><span class="muted">Movies</span><span class="muted">Shows</span><span class="muted">Search</span><div class="grow"></div><span style="width:34px;height:34px;border-radius:50%;background:var(--accent);color:#0c0d13;display:grid;place-items:center;font-weight:700">J</span></div>
<div class="hero"><div class="art low a-planet-horizon"></div>
  <div class="copy"><h1 style="font-size:56px;line-height:1">Low Orbit</h1><div class="row muted" style="gap:10px;margin-top:12px;font-size:15px;color:#d5d3de">2024<span>·</span>2 h 8 m<span>·</span>Science fiction<span>·</span>4K</div><p style="font-size:15px;line-height:1.5;margin-top:12px;color:#d5d3de">Six weeks from home, a survey crew picks up a signal from the planet they were told was empty.</p></div>
</div>
<div class="rows">
  <h2 style="font-size:19px">Continue watching</h2>
  <div class="r">
    ${[
      ["Low Orbit", "48 min left", "planet-horizon", 62],
      ["Saltwater · S2 E4", "12 min left", "ocean-waves", 78],
      ["The Long Meridian", "1 h 20 m left", "misty-mountains", 30],
      ["Harbor Lights · S1 E7", "31 min left", "fireflies", 45],
    ]
      .map(([t, left, art, pct], i) => `<div class="wide a-${art} ${i === 0 ? "focus low" : ""}"><div class="t">${t}<div class="muted" style="font-weight:400;font-size:12px;color:#d5d3de">${left}</div></div><div class="p" style="width:${pct}%"></div></div>`)
      .join("")}
  </div>
  <h2 style="font-size:19px;margin-top:26px">Next up</h2>
  <div class="r">${shows.slice(4, 8).map(([t, art]) => `<div class="wide a-${art}"><div class="t">${t}</div></div>`).join("")}</div>
</div>`;

const tvDetails = `<style>${base}${tvCss}
.bg{position:absolute;inset:0;background-position:center 30%}
.scrim{position:absolute;inset:0;background:linear-gradient(90deg,rgba(12,13,19,.96) 0%,rgba(12,13,19,.7) 50%,rgba(12,13,19,.25)),linear-gradient(0deg,var(--bg) 4%,transparent 50%)}
.c{position:relative;padding:76px 56px 0;gap:40px;align-items:flex-start}
.more{position:relative;padding:34px 56px 0}
.more .g{display:grid;grid-template-columns:repeat(8,1fr);gap:16px;margin-top:12px}
.tag{border:1px solid rgba(255,255,255,.35);border-radius:5px;padding:1px 7px;font-size:12px}
</style>
<div class="art bg a-misty-mountains"></div><div class="scrim"></div>
<div class="row c">
  <div class="poster a-misty-mountains" style="width:230px;flex:none;border-radius:14px;box-shadow:0 20px 50px rgba(0,0,0,.5)"></div>
  <div style="max-width:640px">
    <h1 style="font-size:58px;line-height:1.02">The Long Meridian</h1>
    <div class="row" style="gap:12px;margin-top:16px;font-size:15px;color:#d5d3de">2023<span>·</span>2 h 14 m<span>·</span>Drama, Adventure<span class="tag">4K</span><span class="tag">5.1</span><span class="row" style="gap:4px;color:#f5c33b">${icon("star", 16)}<b style="color:#fff">8.1</b></span></div>
    <p style="font-size:16px;line-height:1.55;margin-top:18px;color:#d5d3de">A cartographer and her estranged brother cross a mountain range on foot to finish the map their father never could, and find the border has moved since he drew it.</p>
    <div class="row" style="gap:12px;margin-top:26px"><div class="row tbtn on focus">${icon("play", 18)}Resume from 54:10</div><div class="row tbtn">Play from start</div><div class="row tbtn">${icon("heart", 18)}Favorite</div></div>
    <div style="margin-top:18px;height:4px;border-radius:2px;background:rgba(255,255,255,.2);width:340px"><div style="height:100%;width:40%;background:var(--accent);border-radius:2px"></div></div>
    <div class="muted" style="margin-top:8px">1 h 20 m left · Audio: English · Subtitles: Off</div>
  </div>
</div>
<div class="more"><h2 style="font-size:19px">More like this</h2><div class="g">${[shows[2], shows[3], shows[4], shows[5], shows[7], shows[8], shows[9], shows[0]].map((s) => poster(s)).join("")}</div></div>`;

const tvPhone = `<style>${base}${tvCss}
body{display:flex;flex-direction:column}
.hero{margin:6px 16px 0;height:300px;border-radius:18px;overflow:hidden;position:relative}
.hero .art{position:absolute;inset:0;background-position:center 60%}
.hero .copy{position:absolute;inset:auto 0 0 0;padding:60px 16px 16px;background:linear-gradient(transparent,rgba(0,0,0,.9))}
.strip{display:flex;gap:12px;padding:10px 16px 0;overflow:hidden}
.strip .wide{width:210px;flex:none}.strip .poster{width:112px;flex:none}
.tabs{height:76px;padding:10px 0 22px;border-top:1px solid rgba(255,255,255,.08);background:#12131b}
.tabs div{flex:1;align-items:center;gap:4px;font-size:11px;color:var(--muted);font-weight:500}.tabs .on{color:var(--text)}
</style>
${statusBar}
<div class="row" style="padding:10px 18px 8px"><span class="grow" style="font-size:22px;font-weight:800;letter-spacing:-.03em">VanityTV</span>${icon("search", 24)}</div>
<div class="hero"><div class="art low a-planet-horizon"></div><div class="copy"><h1 style="font-size:30px">Low Orbit</h1><div style="color:#d5d3de;margin-top:4px">2024 · 2 h 8 m · Science fiction</div><div class="row" style="gap:10px;margin-top:12px"><div class="row tbtn on" style="height:40px;font-size:14px;padding:0 18px">${icon("play", 16)}Resume</div><div class="row tbtn" style="height:40px;font-size:14px;padding:0 18px">Details</div></div></div></div>
<h2 style="font-size:18px;padding:20px 16px 0">Continue watching</h2>
<div class="strip">
  ${[
    ["Saltwater · S2 E4", "12 min left", "ocean-waves", 78],
    ["The Long Meridian", "1 h 20 m left", "misty-mountains", 40],
  ]
    .map(([t, left, art, pct]) => `<div class="wide a-${art}"><div class="t">${t}<div style="font-weight:400;font-size:12px;color:#d5d3de">${left}</div></div><div class="p" style="width:${pct}%"></div></div>`)
    .join("")}
</div>
<h2 style="font-size:18px;padding:20px 16px 0">Recently added</h2>
<div class="strip grow">${[shows[4], shows[5], shows[8], shows[9]].map((s) => poster(s)).join("")}</div>
<div class="row tabs"><div class="col on">${icon("home", 24)}Home</div><div class="col">${icon("film", 24)}Movies</div><div class="col">${icon("tv", 24)}Shows</div><div class="col">${icon("search", 24)}Search</div></div>`;

// ---------------------------------------------------------------- Vanity Wallpaper

const wp = {
  Nature: [
    ["Aurora Waves", "aurora"],
    ["Misty Mountains", "misty-mountains"],
    ["Ocean Waves", "ocean-waves"],
    ["Cherry Blossom", "cherry-blossom"],
    ["Fireflies", "fireflies"],
  ],
  Space: [
    ["Ringed Planet", "ringed-planet"],
    ["Drifting Nebula", "nebula"],
    ["Black Hole", "black-hole"],
    ["Planet Horizon", "planet-horizon"],
  ],
  Minimal: [
    ["Slow Sunset", "slow-sunset"],
    ["Paper Layers", "paper-layers"],
    ["Soft Orbs", "soft-orbs"],
    ["Contour Lines", "contour-lines"],
  ],
  Abstract: [
    ["Liquid Gradient", "liquid-gradient"],
    ["Lava Lamp", "lava-lamp"],
    ["Flowing Ink", "flowing-ink"],
    ["Silk Waves", "silk-waves"],
  ],
};

const wpCss = `
body{--bg:#f6f7f8;--surface:#fff;--text:#17201f;--muted:#69736f;--accent:#0e7c70;--line:rgba(0,0,0,.08);background:var(--bg);color:var(--text)}
.tile{border-radius:14px;overflow:hidden;position:relative;aspect-ratio:9/16;background-size:cover;background-position:center}
.tile span{position:absolute;inset:auto 0 0 0;padding:22px 10px 9px;color:#fff;font-weight:600;font-size:12px;background:linear-gradient(transparent,rgba(0,0,0,.6))}
.chip{padding:8px 15px;border-radius:99px;background:var(--surface);border:1px solid var(--line);font-weight:500;white-space:nowrap}
.chip.on{background:var(--accent);border-color:var(--accent);color:#fff}
.tabs{height:78px;padding:10px 0 22px;border-top:1px solid var(--line);background:var(--surface)}
.tabs div{flex:1;align-items:center;gap:4px;font-size:11px;color:var(--muted);font-weight:500}
.tabs .on{color:var(--accent)}
.glass{width:42px;height:42px;border-radius:50%;background:rgba(0,0,0,.35);backdrop-filter:blur(12px);display:grid;place-items:center;color:#fff}
.sheet{position:absolute;inset:auto 0 0 0;border-radius:26px 26px 0 0;background:rgba(18,22,24,.78);backdrop-filter:blur(26px);color:#fff;padding:12px 22px 34px}
.sheet:before{content:"";display:block;width:38px;height:4px;border-radius:2px;background:rgba(255,255,255,.35);margin:0 auto 16px}
.big{height:52px;border-radius:26px;justify-content:center;gap:9px;font-weight:600;font-size:15px;flex:1}
.full{position:absolute;inset:0;background-size:cover;background-position:center}
.light{color:#fff;position:relative}
`;

const tile = ([name, art]) => `<div class="tile a-${art}"><span>${name}</span></div>`;

const wpBrowse = `<style>${base}${wpCss}
body{display:flex;flex-direction:column}
.g{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:10px 16px 0}
</style>
${statusBar}
<div class="row" style="padding:10px 18px 12px"><h1 class="grow" style="font-size:28px">Wallpapers</h1></div>
<div class="row" style="margin:0 16px;height:46px;border-radius:23px;background:var(--surface);border:1px solid var(--line);padding:0 16px;gap:10px;color:var(--muted);font-size:15px">${icon("search", 20)}Search 50 wallpapers</div>
<div class="row" style="gap:8px;padding:14px 16px 4px;overflow:hidden"><span class="chip on">All</span><span class="chip">Abstract</span><span class="chip">Space</span><span class="chip">Nature</span><span class="chip">Neon</span><span class="chip">Minimal</span></div>
<div class="grow" style="overflow:hidden">
  <div class="row" style="padding:14px 18px 0"><h2 class="grow" style="font-size:18px">Nature</h2><span style="color:var(--accent);font-weight:600">See all</span></div>
  <div class="g">${wp.Nature.slice(0, 3).map(tile).join("")}</div>
  <div class="row" style="padding:20px 18px 0"><h2 class="grow" style="font-size:18px">Space</h2><span style="color:var(--accent);font-weight:600">See all</span></div>
  <div class="g">${wp.Space.slice(0, 3).map(tile).join("")}</div>
</div>
<div class="row tabs"><div class="col on">${icon("grid", 24)}Browse</div><div class="col">${icon("image", 24)}My Wallpapers</div><div class="col">${icon("settings", 24)}Settings</div></div>`;

const wpPreview = `<style>${base}${wpCss}</style>
<div class="full a-aurora"></div>
<div class="light">${statusBar}<div class="row" style="justify-content:space-between;padding:10px 16px"><span class="glass">${icon("back", 22)}</span><span class="glass">${icon("eye", 22)}</span></div></div>
<div class="sheet">
  <div class="row"><div class="grow"><h1 style="font-size:26px">Aurora Waves</h1><div style="opacity:.7;margin-top:4px;font-size:14px">Nature · Reacts to touch</div></div><span class="glass" style="background:rgba(255,255,255,.14)">${icon("heart", 22)}</span></div>
  <p style="font-size:15px;line-height:1.5;opacity:.85;margin-top:14px">Curtains of light over a dark ridge. Tap anywhere to make them shiver.</p>
  <div class="row" style="gap:10px;margin-top:20px"><div class="row big" style="background:rgba(255,255,255,.16)">${icon("download", 20)}Download</div><div class="row big" style="background:#2dd4bf;color:#06201c">Set as Wallpaper</div></div>
  <div class="row" style="justify-content:center;gap:8px;margin-top:16px;font-weight:600;color:#5eead4">${icon("settings", 18)}Customize</div>
</div>`;

const slider = (label, pct, value) => `<div style="margin-top:16px"><div class="row" style="font-size:14px"><span class="grow">${label}</span><span style="opacity:.6">${value}</span></div><div style="height:5px;border-radius:3px;background:rgba(255,255,255,.2);margin-top:11px;position:relative"><div style="position:absolute;inset:0 ${100 - pct}% 0 0;background:#2dd4bf;border-radius:3px"></div><div style="position:absolute;left:calc(${pct}% - 10px);top:-8px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.4)"></div></div></div>`;

const wpCustomize = `<style>${base}${wpCss}
.sw{width:50px;height:50px;border-radius:50%;border:3px solid rgba(255,255,255,.9)}
.toggle{width:50px;height:30px;border-radius:15px;background:#2dd4bf;position:relative}.toggle:after{content:"";position:absolute;right:3px;top:3px;width:24px;height:24px;border-radius:50%;background:#fff}
</style>
<div class="full a-liquid-gradient"></div>
<div class="light">${statusBar}<div class="row" style="justify-content:space-between;padding:10px 16px"><span class="glass">${icon("back", 22)}</span><span class="glass">${icon("eye", 22)}</span></div></div>
<div class="sheet">
  <div class="row"><h1 class="grow" style="font-size:22px">Customize</h1><span style="color:#5eead4;font-weight:600;font-size:15px">Reset</span></div>
  <div class="row" style="margin-top:18px;font-size:15px"><span class="grow">Touch reactions</span><span class="toggle"></span></div>
  <div style="margin-top:18px;font-size:14px">Colours</div>
  <div class="row" style="gap:14px;margin-top:11px"><span class="sw" style="background:#ff7a59"></span><span class="sw" style="background:#7b3fe4"></span><span class="sw" style="background:#f6c453"></span><span class="sw" style="background:#3fa9f5"></span></div>
  ${slider("Speed", 45, "0.9×")}${slider("Flow", 68, "68")}${slider("Brightness", 55, "+5")}${slider("Saturation", 74, "+24")}
</div>`;

const wpDesktop = `<style>${base}${wpCss}
body{display:flex}
.side{width:212px;background:var(--surface);border-right:1px solid var(--line);padding:22px 12px;gap:2px}
.nav{gap:11px;padding:9px 12px;border-radius:9px;color:var(--muted);font-weight:500;font-size:14px}
.nav.on{background:rgba(14,124,112,.1);color:var(--accent);font-weight:600}
.main{flex:1;padding:22px 28px;overflow:hidden}
.g{display:grid;grid-template-columns:repeat(6,1fr);gap:14px;margin-top:12px}
</style>
<div class="col side">
  <div class="row" style="font-size:18px;font-weight:800;letter-spacing:-.03em;padding:0 12px 18px;gap:9px"><span style="width:26px;height:26px;border-radius:8px;background:var(--accent);color:#fff;display:grid;place-items:center">${icon("image", 16)}</span>Wallpaper</div>
  <div class="row nav on">${icon("grid", 18)}Browse</div><div class="row nav">${icon("image", 18)}My Wallpapers</div><div class="row nav">${icon("heart", 18)}Favorites</div>
  <div style="font-size:11px;letter-spacing:.08em;text-transform:uppercase;font-weight:600;color:var(--muted);padding:22px 12px 8px">Categories</div>
  ${["Abstract", "Space", "Nature", "Neon", "Minimal", "Retro"].map((c) => `<div class="row nav">${c}<div class="grow"></div><span style="font-size:12px">8+</span></div>`).join("")}
  <div class="grow"></div><div class="row nav">${icon("settings", 18)}Settings</div>
</div>
<div class="main">
  <div class="row" style="gap:10px"><h1 class="grow" style="font-size:26px">Browse</h1><div class="row" style="width:300px;height:40px;border-radius:20px;background:var(--surface);border:1px solid var(--line);padding:0 14px;gap:9px;color:var(--muted)">${icon("search", 18)}Search 50 wallpapers</div></div>
  <div class="row" style="gap:8px;margin-top:16px"><span class="chip on">All</span><span class="chip">Reacts to touch</span><span class="chip">Downloaded</span><span class="chip">New</span></div>
  <h2 style="font-size:17px;margin-top:20px">Nature &amp; Space</h2>
  <div class="g">${[...wp.Nature.slice(0, 3), ...wp.Space.slice(0, 3)].map(tile).join("")}</div>
  <h2 style="font-size:17px;margin-top:22px">Minimal &amp; Abstract</h2>
  <div class="g">${[...wp.Minimal.slice(0, 3), ...wp.Abstract.slice(0, 3)].map(tile).join("")}</div>
</div>`;

// ---------------------------------------------------------------- render

const frames = {
  desktop: { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1.5 },
  tv: { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 },
  phone: { viewport: { width: 390, height: 845 }, deviceScaleFactor: 2 },
};

const screens = [
  ["launcher/library", "desktop", launcherLibrary],
  ["launcher/game", "desktop", launcherGame],
  ["launcher/stats", "desktop", launcherStats],
  ["player/desktop-home", "desktop", playerDesktop],
  ["player/phone-now-playing", "phone", playerNowPlaying],
  ["player/phone-library", "phone", playerLibrary],
  ["tv/tv-home", "tv", tvHome],
  ["tv/tv-details", "tv", tvDetails],
  ["tv/phone-home", "phone", tvPhone],
  ["wallpaper/phone-browse", "phone", wpBrowse],
  ["wallpaper/phone-preview", "phone", wpPreview],
  ["wallpaper/phone-customize", "phone", wpCustomize],
  ["wallpaper/desktop-browse", "desktop", wpDesktop],
];

const only = process.argv[2];
const browser = await chromium.launch();
for (const [name, frame, html] of screens) {
  if (only && !name.includes(only)) continue;
  const page = await browser.newPage(frames[frame]);
  await page.setContent(`<!doctype html><meta charset="utf-8"><body>${html}</body>`);
  const path = join(outDir, `${name}.png`);
  await mkdir(dirname(path), { recursive: true });
  await page.screenshot({ path });
  await page.close();
  console.log("wrote", `public/screenshots/${name}.png`);
}
await browser.close();
