import { useEffect, useRef, useState } from "react";

const SLIDES = [
  { id: "ft", title: "The AI job everyone is talking about: forward deployed engineers", text: "Job postings for forward-deployed engineers grew by over 800% across 2025." },
  { id: "wsj", title: "Why AI Startups Are Betting on FDEs", text: "Young AI companies bring FDEs in to work alongside customers and tailor their tools to genuine, on-the-ground requirements." },
  { id: "deloitte", title: "The FDE Approach Is Gaining Momentum", text: "Companies are placing engineers right inside client teams to speed up AI rollout and uptake, and the model is catching on quickly." },
];

// Text-built stand-ins for the publisher logos. Swap for official logo images if you have them.
function Logo({ id }) {
  if (id === "ft") return <div className="fd-ft"><b>FT</b><span>Financial<br />Times</span></div>;
  if (id === "wsj") return <div className="fd-wsj"><b>WSJ</b><span>The Wall Street Journal.</span></div>;
  return <div className="fd-deloitte">Deloitte<i>.</i></div>;
}

function useInView(ref, threshold = 0.35) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect(); }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
  return seen;
}

function useCountUp(target, active) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf;
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min((now - t0) / 1600, 1);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, active]);
  return n;
}

export default function DemandSection() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const rootRef = useRef(null);
  const touchX = useRef(null);
  const seen = useInView(rootRef);
  const n = useCountUp(1000, seen);
  const total = SLIDES.length;
  const go = (d) => setI((c) => (c + d + total) % total);

  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
  };

  return (
    <section className={`fd${seen ? " is-seen" : ""}`} ref={rootRef} aria-label="Demand for forward deployed engineers">
      <style>{css}</style>
      <span className="fd-orb fd-orb-a" aria-hidden="true" />
      <span className="fd-orb fd-orb-b" aria-hidden="true" />
      <span className="fd-grid" aria-hidden="true" />

      <div className="fd-wrap">
        {/* ---------- left: the headline stat ---------- */}
        <div className="fd-stat">
          <h2 className="fd-title">
            Hiring for this role is <mark>Surging</mark>
          </h2>

          <div className="fd-big" data-text={`${n}%+`} aria-label="1000 percent plus">{n}%+</div>

          <svg className="fd-chart" viewBox="0 0 420 130" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="fdArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#d4f53c" stopOpacity=".38" />
                <stop offset="1" stopColor="#d4f53c" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path className="fd-area" d="M0 124 C 90 122, 160 116, 230 96 S 340 40, 412 8 L412 130 L0 130 Z" fill="url(#fdArea)" />
            <path className="fd-line" pathLength="1" d="M0 124 C 90 122, 160 116, 230 96 S 340 40, 412 8" />
            <circle className="fd-dot-ring" cx="412" cy="8" r="9" />
            <circle className="fd-dot" cx="412" cy="8" r="5" />
          </svg>
          <div className="fd-axis"><span>Early 2025</span><span>Today</span></div>

          <p className="fd-cap">Hardly any engineers have heard of this career yet, though it ranks among the fastest-expanding positions in tech in 2026.</p>
        </div>

        {/* ---------- right: stacked card deck ---------- */}
        <div
          className="fd-deck-wrap"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="fd-count" aria-hidden="true">
            <b>{String(i + 1).padStart(2, "0")}</b><span>/ {String(total).padStart(2, "0")}</span>
          </div>

          <div className="fd-deck" aria-live="polite">
            {SLIDES.map((s, k) => {
              const pos = (k - i + total) % total;
              return (
                <article className={`fd-card pos-${pos}`} key={s.id} aria-hidden={pos !== 0}>
                  <span className="fd-tab"><small>Featured in</small></span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <div className="fd-src"><Logo id={s.id} /></div>
                </article>
              );
            })}
          </div>

          <div className="fd-controls">
            <div className="fd-progress" aria-hidden="true">
              <i key={i} className={paused ? "paused" : ""} onAnimationEnd={() => go(1)} />
            </div>
            <div className="fd-arrows">
              <button type="button" aria-label="Previous slide" onClick={() => go(-1)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
              </button>
              <button type="button" aria-label="Next slide" onClick={() => go(1)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&display=swap");
.fd {
  --bg1:#1b0e57; --bg2:#2d1782; --bg3:#4326b5;
  --violet:#7b5ce0; --lilac:#a48bf0; --lavender:#cfc6f5; --ink:#1b0e57;
  --lime:#d4f53c; --lime-2:#bff020; --line:rgba(255,255,255,.16);
  position:relative; overflow:hidden; color:#fff; font-family:Inter,system-ui,sans-serif;
  padding:clamp(2.5rem,6vw,5rem) clamp(1rem,4vw,2rem);
  background:radial-gradient(ellipse at 80% 0%, var(--bg3) 0%, transparent 55%), linear-gradient(165deg, var(--bg2) 0%, var(--bg1) 100%);
}
.fd *, .fd *::before, .fd *::after { box-sizing:border-box; }

/* atmosphere */
.fd-orb { position:absolute; border-radius:50%; pointer-events:none; background:radial-gradient(circle at 30% 28%, #a48bf0 0%, #6b4bd6 48%, #3a20a0 100%); }
.fd-orb-a { width:clamp(160px,24vw,320px); aspect-ratio:1; top:-90px; left:-70px; opacity:.5; }
.fd-orb-b { width:clamp(110px,16vw,200px); aspect-ratio:1; bottom:-60px; right:6%; opacity:.35; }
.fd-grid { position:absolute; left:0; right:0; bottom:0; height:42%; pointer-events:none; opacity:.35;
  background-image:linear-gradient(rgba(212,245,60,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(212,245,60,.25) 1px, transparent 1px);
  background-size:48px 48px; transform:perspective(420px) rotateX(58deg); transform-origin:bottom;
  -webkit-mask-image:linear-gradient(0deg,#000 0%,transparent 90%); mask-image:linear-gradient(0deg,#000 0%,transparent 90%); }

.fd-wrap { position:relative; z-index:1; max-width:1080px; margin:0 auto; display:grid; grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr); gap:clamp(2rem,5vw,4.5rem); align-items:center; }

/* ---------- stat ---------- */
.fd-stat { min-width:0; }
.fd-pill { display:inline-flex; align-items:center; gap:8px; padding:6px 12px; margin-bottom:20px; border:1px solid var(--line); border-radius:999px; background:rgba(255,255,255,.06);
  font-size:.68rem; font-weight:700; letter-spacing:.09em; text-transform:uppercase; color:var(--lavender); }
.fd-pill i { width:8px; height:8px; border-radius:50%; background:var(--lime); box-shadow:0 0 0 3px rgba(212,245,60,.25); animation:fdPulse 2s infinite; }
.fd-title { margin:0; font-family:"Space Grotesk",Inter,sans-serif; font-size:clamp(1.8rem,3.8vw,2.9rem); font-weight:700; line-height:1.18; letter-spacing:-.02em; overflow-wrap:break-word; }
.fd-title mark { display:inline-block; padding:0 .28em; margin:0 -.05em; color:var(--ink); background:var(--lime); transform:rotate(-2deg) skewX(-6deg); box-shadow:5px 5px 0 rgba(123,92,224,.9); }

.fd-big { position:relative; width:max-content; max-width:100%; margin:clamp(14px,3vw,26px) 0 6px; font-family:"Space Grotesk",Inter,sans-serif; font-size:clamp(3.6rem,11vw,8rem); font-weight:700; line-height:1; letter-spacing:-.05em; color:var(--lime); font-variant-numeric:tabular-nums; text-shadow:0 0 50px rgba(212,245,60,.28); }
.fd-big::after { content:attr(data-text); position:absolute; left:clamp(4px,.8vw,9px); top:clamp(4px,.8vw,9px); z-index:-1; color:transparent; -webkit-text-stroke:1.5px rgba(212,245,60,.45); text-shadow:none; }

.fd-chart { display:block; width:100%; max-width:440px; height:clamp(80px,14vw,120px); overflow:visible; }
.fd-line { fill:none; stroke:var(--lime); stroke-width:3; stroke-linecap:round; stroke-dasharray:1; stroke-dashoffset:1; filter:drop-shadow(0 0 6px rgba(212,245,60,.7)); }
.fd-area { opacity:0; }
.fd-dot { fill:var(--lime); opacity:0; }
.fd-dot-ring { fill:rgba(212,245,60,.25); opacity:0; transform-box:fill-box; transform-origin:center; }
.fd.is-seen .fd-line { animation:fdDraw 1.8s .15s cubic-bezier(.4,0,.2,1) forwards; }
.fd.is-seen .fd-area { animation:fdFade .8s 1.2s forwards; }
.fd.is-seen .fd-dot { animation:fdFade .4s 1.8s forwards; }
.fd.is-seen .fd-dot-ring { animation:fdFade .4s 1.8s forwards, fdRing 2s 2.2s infinite; }
.fd-axis { display:flex; justify-content:space-between; max-width:440px; margin-top:6px; font-size:.68rem; font-weight:600; letter-spacing:.08em; text-transform:uppercase; color:rgba(207,198,245,.65); }
.fd-cap { margin:18px 0 0; max-width:420px; font-size:.98rem; line-height:1.6; color:var(--lavender); }

/* ---------- deck ---------- */
.fd-deck-wrap { position:relative; min-width:0; padding:0 34px 34px 0; touch-action:pan-y; }
.fd-count { display:flex; align-items:baseline; gap:6px; margin:0 0 14px; font-family:"Space Grotesk",Inter,sans-serif; }
.fd-count b { font-size:1.6rem; color:var(--lime); letter-spacing:-.02em; }
.fd-count span { font-size:.85rem; color:rgba(207,198,245,.7); }
.fd-deck { display:grid; }
.fd-card { grid-area:1/1; position:relative; display:flex; flex-direction:column; min-height:330px; padding:clamp(1.4rem,3.4vw,2.2rem); border-radius:18px;
  background:linear-gradient(160deg,#fbf9ff 0%,#ece6ff 100%); color:var(--ink); border:1px solid rgba(255,255,255,.7);
  box-shadow:0 24px 50px -22px rgba(0,0,0,.55);
  transition:transform .65s cubic-bezier(.2,.8,.2,1), opacity .5s ease, filter .5s ease; will-change:transform; }
.fd-card.pos-0 { z-index:3; transform:none; opacity:1; }
.fd-card.pos-1 { z-index:2; transform:translate(17px,17px) rotate(2.2deg) scale(.97); opacity:.92; filter:brightness(.86) saturate(.9); pointer-events:none; }
.fd-card.pos-2 { z-index:1; transform:translate(34px,34px) rotate(4.4deg) scale(.94); opacity:.8; filter:brightness(.72) saturate(.8); pointer-events:none; }
.fd-card.pos-1 > *, .fd-card.pos-2 > * { opacity:0; }
.fd-card > * { transition:opacity .35s; }
.fd-tab { position:absolute; top:0; right:clamp(1rem,3vw,1.6rem); transform:translateY(-50%); padding:6px 12px; border-radius:999px; background:var(--lime); box-shadow:0 6px 16px -6px rgba(0,0,0,.45); }
.fd-tab small { font-size:.66rem; font-weight:800; letter-spacing:.1em; text-transform:uppercase; color:var(--ink); }
.fd-card h3 { margin:6px 0 0; font-family:"Space Grotesk",Inter,sans-serif; font-size:clamp(1.25rem,2.4vw,1.75rem); font-weight:700; line-height:1.2; letter-spacing:-.01em; overflow-wrap:break-word; }
.fd-card p { margin:14px 0 0; font-size:.97rem; line-height:1.6; color:#3b2f78; }
.fd-src { margin-top:auto; padding-top:22px; }

/* logos (dark-on-light) */
.fd-ft { display:flex; align-items:center; gap:10px; }
.fd-ft b { display:grid; place-items:center; width:40px; height:40px; background:#f1d9cf; color:#2b2a2e; font:700 22px Georgia,serif; }
.fd-ft span { font:500 15px/1.1 Georgia,serif; letter-spacing:.03em; text-transform:uppercase; color:#2b2a2e; }
.fd-wsj { display:flex; align-items:center; gap:10px; }
.fd-wsj b { display:grid; place-items:center; width:44px; height:44px; background:#000; color:#fff; font:700 17px Georgia,serif; letter-spacing:-.02em; }
.fd-wsj span { font:700 11.5px/1 Georgia,serif; letter-spacing:.01em; text-transform:uppercase; color:#000; }
.fd-deloitte { font-family:"Space Grotesk",Inter,sans-serif; font-size:2.1rem; font-weight:700; letter-spacing:-.04em; line-height:1; color:#000; }
.fd-deloitte i { font-style:normal; color:#86bc25; }

/* controls */
.fd-controls { display:flex; align-items:center; gap:16px; margin-top:clamp(40px,6vw,56px); }
.fd-progress { flex:1; height:4px; border-radius:99px; background:rgba(255,255,255,.18); overflow:hidden; }
.fd-progress i { display:block; height:100%; width:100%; background:var(--lime); border-radius:inherit; transform-origin:left; transform:scaleX(0); animation:fdBar 5.5s linear forwards; }
.fd-progress i.paused { animation-play-state:paused; }
.fd-arrows { display:flex; gap:10px; }
.fd-arrows button { display:grid; place-items:center; width:40px; height:40px; padding:0; border:1px solid var(--line); border-radius:12px; background:rgba(255,255,255,.07); color:#fff; cursor:pointer; transition:transform .15s, background .15s, color .15s, border-color .15s; }
.fd-arrows button:hover { background:var(--lime); border-color:var(--lime); color:var(--ink); transform:translateY(-2px); }
.fd button:focus-visible { outline:2px solid var(--lime); outline-offset:3px; }

@keyframes fdDraw { to { stroke-dashoffset:0; } }
@keyframes fdFade { to { opacity:1; } }
@keyframes fdRing { 0%{transform:scale(1);opacity:.9} 100%{transform:scale(2.4);opacity:0} }
@keyframes fdPulse { 0%,100%{box-shadow:0 0 0 3px rgba(212,245,60,.25)} 50%{box-shadow:0 0 0 7px rgba(212,245,60,0)} }
@keyframes fdBar { to { transform:scaleX(1); } }

/* tablet / large phone */
@media (max-width:900px) {
  .fd-wrap { grid-template-columns:minmax(0,1fr); max-width:580px; gap:2.5rem; }
  .fd-big, .fd-chart, .fd-axis, .fd-cap { max-width:100%; }
}
/* phones */
@media (max-width:480px) {
  .fd-deck-wrap { padding:0 20px 22px 0; }
  .fd-card { min-height:350px; }
  .fd-card.pos-1 { transform:translate(10px,10px) rotate(2deg) scale(.97); }
  .fd-card.pos-2 { transform:translate(20px,20px) rotate(4deg) scale(.94); }
  .fd-title mark { box-shadow:3px 3px 0 rgba(123,92,224,.9); }
  .fd-cap, .fd-card p { font-size:.92rem; }
  .fd-arrows button { width:46px; height:46px; }
  .fd-deloitte { font-size:1.8rem; }
}
@media (prefers-reduced-motion:reduce) {
  .fd *, .fd *::before, .fd *::after { animation:none !important; transition:none !important; }
  .fd-line { stroke-dashoffset:0; } .fd-area, .fd-dot { opacity:1; }
}
`;