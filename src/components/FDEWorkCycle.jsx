import { useEffect, useRef, useState } from "react";

const STEPS = [
  { n: "01", title: "Grasp the Business Reality", text: "Begin by learning how the business truly runs, beyond what the written requirement says." },
  { n: "02", title: "Frame the Right Problem", text: "Turn business pain into a sharp, solvable problem that is genuinely worth applying AI to." },
  { n: "03", title: "Shape the AI Approach", text: "Choose what AI should handle, which data it will draw on, and how success will be judged." },
  { n: "04", title: "Build Within Real Limits", text: "Create solutions that fit the data, systems, security and infrastructure already in place." },
  { n: "05", title: "Launch Into Production", text: "Release working AI into live environments that real users rely on." },
  { n: "06", title: "Own the Results, Keep Improving", text: "Track performance, fix what breaks, and keep refining based on how it is actually used." },
];

// the locomotive that pulls the six cars: silver body, red stripe, charcoal glass
function Engine() {
  const wheel = (cx, cy, r) => (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#1B1F2A" />
      <circle cx={cx} cy={cy} r={r * 0.5} fill="#E9ECF1" />
      <circle cx={cx} cy={cy} r={r * 0.16} fill="#E0322A" />
    </g>
  );
  return (
    <svg viewBox="0 0 240 224" className="wc-engine-svg" role="presentation">
      {/* smoke */}
      <g className="wc-smoke" fill="#FFFFFF">
        <circle cx="57" cy="44" r="10" />
        <circle cx="46" cy="26" r="8" />
        <circle cx="36" cy="12" r="6" />
      </g>
      {/* chimney */}
      <rect x="44" y="62" width="26" height="46" fill="#1B1F2A" />
      <rect x="38" y="54" width="38" height="12" rx="3" fill="#1B1F2A" />
      {/* boiler */}
      <rect x="18" y="104" width="144" height="78" rx="34" fill="#E9ECF1" stroke="#1B1F2A" strokeWidth="3" />
      <rect x="18" y="148" width="144" height="10" fill="#E0322A" />
      <rect x="74" y="104" width="8" height="78" fill="#1B1F2A" />
      <rect x="116" y="104" width="8" height="78" fill="#1B1F2A" />
      <path d="M84 104a16 16 0 0 1 32 0z" fill="#1B1F2A" />
      {/* headlamp + cowcatcher */}
      <circle cx="20" cy="132" r="9" fill="#FFD9A8" stroke="#1B1F2A" strokeWidth="3" />
      <polygon points="2,208 24,184 24,208" fill="#1B1F2A" />
      {/* cab */}
      <rect x="150" y="62" width="84" height="120" rx="8" fill="#FFFFFF" stroke="#1B1F2A" strokeWidth="3" />
      <rect x="142" y="50" width="100" height="14" rx="4" fill="#1B1F2A" />
      <rect x="166" y="84" width="44" height="40" rx="6" fill="#1B1F2A" />
      <rect x="150" y="150" width="84" height="32" fill="#E0322A" />
      {/* chassis */}
      <rect x="12" y="180" width="224" height="14" rx="4" fill="#1B1F2A" />
      {/* wheels */}
      {wheel(62, 198, 26)}
      {wheel(122, 198, 26)}
      {wheel(196, 202, 22)}
      {/* coupler to first car */}
      <rect x="234" y="186" width="34" height="8" rx="4" fill="#1B1F2A" />
    </svg>
  );
}

export default function FDEWorkCycle() {
  const trackRef = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const [progress, setProgress] = useState(0);

  const update = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft >= max - 4 });
    setProgress(max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 1);
  };

  useEffect(() => {
    update();
    const el = trackRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const scrollByCard = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector(".wc-item");
    const step = card ? card.getBoundingClientRect().width + 24 : 300;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className="wc" aria-label="FDE work cycle">
      <style>{css}</style>

      <div className="wc-head">
        <div>
          <h2 className="wc-title">See How the <span>FDE Work Cycle</span> Runs</h2>
          <p className="wc-sub">Connecting business needs with AI delivery.</p>
        </div>
        <div className="wc-arrows">
          <button type="button" aria-label="Previous steps" disabled={edge.start} onClick={() => scrollByCard(-1)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
          </button>
          <button type="button" aria-label="Next steps" disabled={edge.end} onClick={() => scrollByCard(1)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </button>
        </div>
      </div>

      <ol className="wc-track" ref={trackRef} onScroll={update} tabIndex={0} aria-label="Work cycle steps, scrollable">
        <li className="wc-engine" aria-hidden="true"><Engine /></li>
        {STEPS.map((s) => (
          <li className="wc-item" key={s.n}>
            <article className="wc-body">
              <div className="wc-tag"><span className="wc-plate">{s.n}</span><small>Step</small></div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
            <span className="wc-chassis" aria-hidden="true" />
            <span className="wc-wheels" aria-hidden="true"><i /><i /></span>
          </li>
        ))}
      </ol>

      <div className="wc-bar" aria-hidden="true">
        <i style={{ width: `${25 + progress * 75}%` }} />
      </div>
    </section>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&display=swap");
.wc {
  --edge: max(1.25rem, calc((100vw - 1100px) / 2));
  --bg: #FF5A1F; --card: #FFFFFF; --ink: #1B1F2A; --text: #4A4F5E; --on-bg: #FFFFFF;
  --line: rgba(255,255,255,.55); --pill: rgba(255,255,255,.22); --metal: #1B1F2A;
  --orange: #FF5A1F; --red: #E0322A; --silver: #E9ECF1; --acc: var(--ink);
  position: relative; overflow: hidden; color: var(--on-bg); font-family: Inter, system-ui, sans-serif;
  padding: clamp(2.5rem, 6vw, 4.5rem) 0 clamp(2rem, 4vw, 3rem);
  background:
    radial-gradient(460px 320px at 0% 0%, rgba(255,150,90,.55), transparent 70%),
    radial-gradient(420px 300px at 100% 100%, rgba(200,40,20,.35), transparent 70%),
    var(--bg);
}
.wc *, .wc *::before, .wc *::after { box-sizing: border-box; }

.wc-head { position: relative; z-index: 1; max-width: 1100px; margin: 0 auto; padding: 0 1.25rem; display: flex; align-items: flex-end; justify-content: space-between; gap: 1.5rem; }
.wc-title { margin: 0; max-width: 14ch; font-family: "Space Grotesk", Inter, sans-serif; font-size: clamp(2rem, 4.6vw, 3.4rem); font-weight: 600; line-height: 1.08; letter-spacing: -.03em; color: var(--on-bg); }
.wc-title span { color: var(--ink); }
.wc-sub { margin: 14px 0 0; font-size: 1.02rem; font-weight: 500; color: var(--on-bg); }

.wc-arrows { display: flex; gap: 12px; flex-shrink: 0; }
.wc-arrows button { display: grid; place-items: center; width: 46px; height: 46px; padding: 0; border: 1.5px solid var(--line); border-radius: 50%; background: var(--pill); color: var(--on-bg); cursor: pointer;
  backdrop-filter: blur(6px); transition: transform .15s, background .15s, color .15s, opacity .2s; }
.wc-arrows button:hover:not(:disabled) { background: #FFFFFF; border-color: #FFFFFF; color: var(--orange); transform: translateY(-2px); }
.wc-arrows button:active:not(:disabled) { transform: translateY(1px); }
.wc-arrows button:disabled { opacity: .45; cursor: default; }
.wc button:focus-visible, .wc-track:focus-visible { outline: 3px solid #FFFFFF; outline-offset: 3px; border-radius: 12px; }

/* ---------- the train ---------- */
.wc-track { position: relative; z-index: 1; list-style: none; margin: clamp(24px, 4vw, 40px) 0 0; padding: 26px var(--edge) 0; display: flex; align-items: flex-end; gap: 24px; overflow-x: auto;
  scroll-snap-type: x mandatory; scroll-padding-left: var(--edge); scrollbar-width: none; -webkit-overflow-scrolling: touch; }
.wc-track::-webkit-scrollbar { display: none; }

/* shared rail under every car and the engine */
.wc-engine, .wc-item { position: relative; flex: 0 0 auto; }
.wc-engine::before, .wc-item::before { content: ""; position: absolute; left: 0; right: -24px; bottom: 0; height: 6px;
  background: linear-gradient(var(--line), var(--line)) top / 100% 3px no-repeat, repeating-linear-gradient(90deg, var(--line) 0 4px, transparent 4px 16px) bottom / 100% 3px no-repeat; }
.wc-item:last-child::before { right: -48px; }

/* engine */
.wc-engine { width: clamp(200px, 22vw, 260px); padding-bottom: 6px; scroll-snap-align: start; }
.wc-engine-svg { display: block; width: 100%; height: auto; overflow: visible; filter: drop-shadow(0 10px 18px rgba(120,20,0,.35)); }
.wc-smoke circle { transform-box: fill-box; transform-origin: center; opacity: 0; animation: wcPuff 3.2s ease-out infinite; }
.wc-smoke circle:nth-child(2) { animation-delay: .9s; }
.wc-smoke circle:nth-child(3) { animation-delay: 1.8s; }

/* car: each one takes the next trim colour, charcoal > red > silver-grey */
.wc-item { width: 280px; padding-bottom: 46px; scroll-snap-align: start; --acc: var(--ink); --on: #FFFFFF; }
.wc-item:nth-child(3n+3) { --acc: var(--orange); --on: #FFFFFF; }
.wc-item:nth-child(3n+1) { --acc: var(--red); --on: #FFFFFF; }
.wc-item:not(:last-child)::after { content: ""; position: absolute; right: -26px; bottom: 36px; width: 28px; height: 8px; border-radius: 4px; background: var(--ink); }

.wc-body { position: relative; min-height: 210px; padding: 22px 22px 38px; border: 2px solid #FFFFFF; border-radius: 12px 12px 4px 4px; color: var(--ink);
  background: repeating-linear-gradient(90deg, transparent 0 38px, rgba(27,31,42,.04) 38px 40px), linear-gradient(180deg, #FFFFFF, var(--silver));
  transition: box-shadow .25s; }
.wc-body::before { content: ""; position: absolute; top: -10px; left: -6px; right: -6px; height: 12px; border-radius: 8px; background: var(--acc); border: 2px solid #FFFFFF; }
.wc-body::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 16px;
  background: radial-gradient(circle, var(--card) 0 2px, transparent 2.6px) 0 50% / 18px 14px repeat-x, var(--acc); }
.wc-body > * { position: relative; }

.wc-tag { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
.wc-plate { display: inline-grid; place-items: center; min-width: 54px; height: 34px; padding: 0 10px; border-radius: 8px; background: var(--acc); color: var(--on);
  font-family: "Space Grotesk", Inter, sans-serif; font-size: 1.05rem; font-weight: 700; letter-spacing: -.01em; }
.wc-tag small { font-size: .68rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--text); }
.wc-body h3 { margin: 0; font-family: "Space Grotesk", Inter, sans-serif; font-size: 1.28rem; font-weight: 700; line-height: 1.2; letter-spacing: -.015em; color: var(--ink); }
.wc-body p { margin: 12px 0 0; font-size: .9rem; line-height: 1.6; color: var(--text); }

.wc-chassis { position: absolute; left: 10px; right: 10px; bottom: 34px; height: 12px; border-radius: 0 0 5px 5px; background: var(--metal); }
.wc-wheels { position: absolute; left: 32px; right: 32px; bottom: 6px; display: flex; justify-content: space-between; }
.wc-wheels i { position: relative; display: block; width: 34px; height: 34px; border-radius: 50%; background: var(--metal); }
.wc-wheels i::before { content: ""; position: absolute; inset: 9px; border-radius: 50%; background: var(--silver); }
.wc-wheels i::after { content: ""; position: absolute; left: 50%; top: 4px; bottom: 4px; width: 3px; margin-left: -1.5px; border-radius: 2px; background: var(--red); }

/* hover: the car lifts with a soft shadow and the wheels roll */
.wc-item:hover .wc-body { box-shadow: 0 16px 30px -8px rgba(120,20,0,.55); }
.wc-item:hover .wc-wheels i { animation: wcSpin .9s linear infinite; }

/* scroll progress */
.wc-bar { position: relative; z-index: 1; max-width: 1100px; height: 6px; margin: 22px auto 0; width: calc(100% - 2.5rem); border-radius: 99px; background: var(--pill); overflow: hidden; }
.wc-bar i { display: block; height: 100%; border-radius: inherit; background: #FFFFFF; transition: width .15s linear; }

@keyframes wcSpin { to { transform: rotate(360deg); } }
@keyframes wcPuff { 0% { opacity: 0; transform: translate(10px, 12px) scale(.5); } 25% { opacity: .85; } 100% { opacity: 0; transform: translate(-14px, -20px) scale(1.5); } }

/* tablet / phone */
@media (max-width: 720px) {
  .wc-head { flex-direction: column; align-items: flex-start; gap: 1.2rem; }
  .wc-title { max-width: none; }
  .wc-item { width: min(78vw, 300px); }
  .wc-engine { width: 190px; }
}
@media (max-width: 480px) {
  .wc-track { gap: 20px; }
  .wc-item:not(:last-child)::after { right: -22px; width: 24px; }
  .wc-engine::before, .wc-item::before { right: -20px; }
  .wc-arrows button { width: 48px; height: 48px; }
}
/* touch devices have no hover: lift the car while pressed */
@media (hover: none) {
  .wc-item:hover .wc-body { box-shadow: none; }
  .wc-item:hover .wc-wheels i { animation: none; }
  .wc-item:active .wc-body { box-shadow: 0 16px 30px -8px rgba(120,20,0,.55); }
  .wc-item:active .wc-wheels i { animation: wcSpin .9s linear infinite; }
}
@media (prefers-reduced-motion: reduce) {
  .wc *, .wc *::before, .wc *::after { transition: none !important; animation: none !important; }
  .wc-smoke circle { opacity: .6; }
}
`;