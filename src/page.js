const pageHtml = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<title>Hello, Assassin — Cloudflare Workers</title>
<style>
  :root {
    --bg: #0f0f23;
    --fg: #e2e8f0;
    --muted: #94a3b8;
    --primary: #7c3aed;
    --secondary: #a78bfa;
    --accent: #f43f5e;
    --card: #1e1c35;
    --border: #4c1d95;
    --mx: 0px;
    --my: 0px;
  }
  * { box-sizing: border-box; }
  html, body { min-height: 100%; margin: 0; }
  body {
    background: var(--bg);
    color: var(--fg);
    font-family: "Orbitron", "Arial Black", system-ui, sans-serif;
    overflow-x: hidden;
    display: grid;
    place-items: center;
    padding: 64px 24px 96px;
  }
  .grid, .particles, .orb, .scanlines, .vignette {
    position: fixed;
    inset: 0;
    pointer-events: none;
  }
  .grid {
    background-image:
      linear-gradient(to right, rgba(124,58,237,.22) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(124,58,237,.22) 1px, transparent 1px);
    background-size: 64px 64px;
    transform: perspective(620px) rotateX(64deg) scale(2.4) translateY(18%);
    transform-origin: center 70%;
    animation: gridDrift 14s linear infinite;
    opacity: .75;
    mask-image: linear-gradient(to bottom, transparent 5%, #000 45%, transparent 95%);
  }
  .orb {
    inset: auto;
    width: 52vmax;
    height: 52vmax;
    border-radius: 50%;
    filter: blur(90px);
    opacity: .38;
    mix-blend-mode: screen;
    will-change: transform;
  }
  .orb-a { background: var(--primary); top: -22vmax; left: -16vmax; animation: floatA 18s ease-in-out infinite alternate; transform: translate3d(var(--mx), var(--my), 0); }
  .orb-b { background: var(--accent); bottom: -26vmax; right: -18vmax; animation: floatB 21s ease-in-out infinite alternate; transform: translate3d(calc(var(--mx) * -1), calc(var(--my) * -1), 0); }
  .particles span {
    position: absolute;
    bottom: -12px;
    left: 0;
    width: var(--size, 2px);
    height: var(--size, 2px);
    border-radius: 50%;
    background: hsl(var(--hue, 270) 100% 72%);
    box-shadow: 0 0 12px 2px currentColor;
    color: hsl(var(--hue, 270) 100% 72%);
    opacity: 0;
    animation: rise linear infinite;
  }
  .scanlines {
    background: repeating-linear-gradient(to bottom, transparent 0 3px, rgba(0,0,0,.28) 3px 4px);
    opacity: .35;
    z-index: 4;
  }
  .vignette { background: radial-gradient(ellipse at center, transparent 35%, rgba(5,5,16,.85) 100%); z-index: 3; }
  .stage { position: relative; z-index: 5; width: min(1100px, 100%); text-align: center; }
  .badge {
    display: inline-block;
    border: 1px solid var(--border);
    background: rgba(30,28,53,.72);
    color: var(--secondary);
    font: 700 11px/1.4 "JetBrains Mono", ui-monospace, monospace;
    letter-spacing: .28em;
    text-transform: uppercase;
    padding: 10px 16px;
    animation: reveal .7s .1s both;
  }
  .badge b { color: var(--accent); font-weight: 700; }
  h1 {
    position: relative;
    display: inline-block;
    margin: 28px 0 12px;
    font-size: clamp(2.6rem, 9vw, 7.4rem);
    line-height: .96;
    letter-spacing: .06em;
    text-transform: uppercase;
    color: #fff;
    text-shadow: 0 0 26px rgba(124,58,237,.85), 0 0 70px rgba(244,63,94,.35);
    animation: reveal .8s .22s both, hoverFloat 7s 1s ease-in-out infinite;
  }
  h1::before, h1::after {
    content: attr(data-text);
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  h1::before { color: var(--accent); clip-path: inset(0 0 58% 0); animation: glitchTop 3.4s infinite steps(2, end); }
  h1::after { color: var(--secondary); clip-path: inset(56% 0 0 0); animation: glitchBottom 2.8s infinite steps(2, end); }
  .comma { color: var(--accent); text-shadow: 0 0 24px rgba(244,63,94,.9); }
  .slash {
    height: 3px;
    width: min(560px, 82%);
    margin: 26px auto;
    background: linear-gradient(90deg, transparent, var(--accent) 18%, var(--secondary) 82%, transparent);
    box-shadow: 0 0 20px rgba(244,63,94,.6);
    transform-origin: left;
    animation: slashIn .9s .5s cubic-bezier(.16,1,.3,1) both, slashPulse 4s 1.5s ease-in-out infinite;
  }
  .subtitle {
    margin: 0;
    color: var(--muted);
    font: 500 clamp(.8rem, 2vw, 1rem)/1.8 "JetBrains Mono", ui-monospace, monospace;
    letter-spacing: .12em;
    animation: reveal .8s .38s both;
  }
  .subtitle em { color: var(--fg); font-style: normal; }
  .chips {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 12px;
    margin: 40px auto 36px;
    animation: reveal .8s .55s both;
  }
  .chip {
    border: 1px solid var(--border);
    background: rgba(30,28,53,.6);
    padding: 12px 16px;
    font: 600 10px/1.4 "JetBrains Mono", ui-monospace, monospace;
    letter-spacing: .2em;
    text-transform: uppercase;
    color: var(--muted);
    transition: border-color .2s, color .2s, background .2s, transform .2s;
  }
  .chip:hover { border-color: var(--accent); color: #fff; background: var(--card); transform: translateY(-3px); }
  .chip i { display: block; width: 6px; height: 6px; margin: 0 auto 8px; background: var(--secondary); box-shadow: 0 0 10px var(--secondary); }
  .cta {
    display: inline-block;
    border: 1px solid var(--accent);
    background: var(--accent);
    color: #000;
    font: 700 12px/1 "JetBrains Mono", ui-monospace, monospace;
    letter-spacing: .22em;
    text-transform: uppercase;
    text-decoration: none;
    padding: 18px 30px;
    cursor: pointer;
    transition: background .2s, color .2s, box-shadow .2s, transform .2s;
    animation: reveal .8s .68s both;
  }
  .cta:hover, .cta:focus-visible { background: transparent; color: #fff; box-shadow: 0 0 30px rgba(244,63,94,.55); transform: translateY(-2px); }
  :focus-visible { outline: 2px solid var(--secondary); outline-offset: 4px; }
  .status {
    position: fixed;
    left: 0; right: 0; bottom: 0;
    z-index: 6;
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 24px;
    border-top: 1px solid rgba(124,58,237,.4);
    background: rgba(15,15,35,.78);
    font: 500 10px/1.5 "JetBrains Mono", ui-monospace, monospace;
    letter-spacing: .14em;
    color: var(--muted);
    text-transform: uppercase;
  }
  .status .live { color: #4ade80; }
  @keyframes gridDrift { to { background-position: 0 64px, 64px 0; } }
  @keyframes floatA { to { transform: translate3d(calc(var(--mx) + 8vmax), calc(var(--my) + 6vmax), 0); } }
  @keyframes floatB { to { transform: translate3d(calc(var(--mx) * -1 - 6vmax), calc(var(--my) * -1 - 8vmax), 0); } }
  @keyframes rise {
    0% { transform: translateY(0); opacity: 0; }
    12% { opacity: .9; }
    85% { opacity: .7; }
    100% { transform: translateY(-105vh); opacity: 0; }
  }
  @keyframes glitchTop {
    0%, 82%, 100% { transform: translate(0, 0); }
    84% { transform: translate(-7px, -2px); }
    87% { transform: translate(6px, 1px); }
    90% { transform: translate(-3px, 2px); }
  }
  @keyframes glitchBottom {
    0%, 78%, 100% { transform: translate(0, 0); }
    80% { transform: translate(8px, 2px); }
    83% { transform: translate(-5px, -1px); }
    86% { transform: translate(3px, -2px); }
  }
  @keyframes reveal { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes hoverFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }
  @keyframes slashIn { from { transform: scaleX(0); } to { transform: scaleX(1); } }
  @keyframes slashPulse { 0%, 100% { filter: brightness(1); } 50% { filter: brightness(1.6); } }
  @media (max-width: 640px) {
    body { padding: 48px 16px 88px; }
    .chips { gap: 8px; }
    .chip { padding: 10px 12px; font-size: 9px; }
    .status { padding: 10px 16px; font-size: 9px; }
    .status span:last-child { display: none; }
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation: none !important; transition: none !important; }
    .grid, .particles, .orb { display: none; }
  }
</style>
</head>
<body>
  <div class="grid" aria-hidden="true"></div>
  <div class="orb orb-a" aria-hidden="true"></div>
  <div class="orb orb-b" aria-hidden="true"></div>
  <div class="particles" id="particles" aria-hidden="true"></div>
  <div class="vignette" aria-hidden="true"></div>
  <div class="scanlines" aria-hidden="true"></div>

  <main class="stage">
    <div class="badge">Cloudflare Workers <b>//</b> Demo 001</div>
    <h1 data-text="Hello, Assassin">Hello<span class="comma">,</span> Assassin</h1>
    <div class="slash" aria-hidden="true"></div>
    <p class="subtitle">TARGET ACQUIRED &nbsp;·&nbsp; <em>DEPLOYMENT COMPLETE</em> &nbsp;·&nbsp; EDGE RUNTIME ONLINE</p>
    <div class="chips">
      <div class="chip"><i aria-hidden="true"></i>Global Edge</div>
      <div class="chip"><i aria-hidden="true"></i>Zero Config</div>
      <div class="chip"><i aria-hidden="true"></i>Auto Deploy</div>
      <div class="chip"><i aria-hidden="true"></i>Version 1.0</div>
    </div>
    <a class="cta" href="/api/hello">Inspect payload →</a>
  </main>

  <div class="status">
    <span><span class="live">●</span> System online</span>
    <span>Worker: hello-assassin</span>
    <span>Build 2026.12.18</span>
  </div>

  <script>
    (function () {
      var root = document.documentElement;
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) return;
      var host = document.getElementById('particles');
      var frag = document.createDocumentFragment();
      for (var i = 0; i < 46; i++) {
        var dot = document.createElement('span');
        dot.style.left = (Math.random() * 100).toFixed(2) + '%';
        dot.style.animationDelay = (-Math.random() * 12).toFixed(2) + 's';
        dot.style.animationDuration = (7 + Math.random() * 10).toFixed(2) + 's';
        dot.style.setProperty('--size', (1 + Math.random() * 2.2).toFixed(1) + 'px');
        dot.style.setProperty('--hue', (250 + Math.random() * 100).toFixed(0));
        frag.appendChild(dot);
      }
      host.appendChild(frag);
      window.addEventListener('pointermove', function (e) {
        var x = e.clientX / window.innerWidth - 0.5;
        var y = e.clientY / window.innerHeight - 0.5;
        root.style.setProperty('--mx', (x * 26).toFixed(1) + 'px');
        root.style.setProperty('--my', (y * 18).toFixed(1) + 'px');
      }, { passive: true });
    })();
  </script>
</body>
</html>`;

export { pageHtml };
