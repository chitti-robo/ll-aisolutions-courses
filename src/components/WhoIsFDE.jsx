import { Fragment, useEffect, useRef, useState } from "react";

// All the text for each course lives here. Pick one with <WhoIsFDE variant="fde" />, "ds" or "da".
// Venn variants set where their three circles (a, b, c) sit and where every label goes.
// The "da" variant uses diagram: "dashboard" instead: six chart screens (one per tool) wired to an analyst's desk.
const CONTENT = {
  fde: {
    ariaLabel: "Who is a Forward Deployed Engineer",
    vennLabel: "A Forward Deployed Engineer sits at the spot where a Platform Engineer, a Software Engineer and a Solutions Architect overlap",
    titleTop: "So, who is the",
    titleAccent: "Forward Deployed Engineer?",
    text:
      "A Forward Deployed Engineer sets up at the customer's side, learns where the work really hurts, then writes, ships and keeps running the software that fixes it. Diagnosis and delivery happen in the same room, by the same person.",
    // one circle on top, two below
    circles: { a: [232, 172], b: [158, 300], c: [306, 300] },
    center: [232, 257],
    a: ["Platform", "Engineer"],
    b: ["Software", "Engineer"],
    c: ["Solutions", "Architect"],
    pos: { a: { x: 232, y: 96 }, b: { x: 88, y: 346 }, c: { x: 376, y: 346 } },
    core: ["Forward", "Deployed", "Engineer"],
    chips: ["Platform Engineer", "Software Engineer", "Solutions Architect", "FDE"],
  },
  ds: {
    ariaLabel: "Who is a Data Scientist",
    vennLabel: "Data Science sits at the spot where mathematics and statistics, computer science and business domain knowledge overlap. mathematics with computer science gives ML, DL and GenAI, mathematics with business gives Maths and Stats, and computer science with business gives Python",
    titleTop: "So, who is the",
    titleAccent: "Data Scientist with Gen AI?",
    text:
      "A Data Scientist works where three areas meet: mathematics and statistics, computer science and business domain knowledge. Pair any two and you get ML/DL with GenAI, Maths & Stats or Python. Bring all three together, add Generative AI, and raw data becomes decisions that hold up in the real world.",
    // two circles on top, one below (same layout as the reference diagram)
    circles: { a: [158, 194], b: [306, 194], c: [232, 322] },
    center: [232, 237],
    a: ["Mathematics", "and statistics"],
    b: ["Computer", "science"],
    c: ["Business", "domain", "knowledge"],
    pos: { a: { x: 98, y: 178 }, b: { x: 366, y: 178 }, c: { x: 232, y: 368 } },
    core: ["Data", "Science"],
    // where two circles overlap (a+b, a+c, b+c)
    pairs: [
      { x: 232, y: 125, lines: ["ML/DL", "GenAI"] },
      { x: 138, y: 284, lines: ["Maths &", "Stats"] },
      { x: 326, y: 292, lines: ["Python"] },
    ],
    chips: ["Python", "Maths & Stats", "ML/DL", "GenAI", "Domain Knowledge", "Data Science"],
  },
  da: {
    ariaLabel: "Who is a Data Analyst",
    vennLabel: "A Data Analyst at a desk, wired to six dashboard screens, one for each tool and skill: Python, Excel, SQL, Power BI, Statistics and ML",
    titleTop: "So, who is the",
    titleAccent: "Data Analyst?",
    text:
      "A Data Analyst turns raw data into answers. SQL pulls it, Python and Excel clean and shape it, Statistics and ML find the patterns, and Power BI puts the story on a dashboard that teams can act on.",
    // dashboard diagram instead of a Venn: one screen per tool, drawn in this order (3 per row)
    diagram: "dashboard",
    tools: [
      { name: "Python", color: "#5B93FF", kind: "line" },
      { name: "Excel", color: "#34E3C0", kind: "bars" },
      { name: "SQL", color: "#E56BFF", kind: "table" },
      { name: "Power BI", color: "#FFB547", kind: "donut" },
      { name: "Statistics", color: "#FF6B8A", kind: "bell" },
      { name: "ML", color: "#A78BFF", kind: "scatter" },
    ],
    chips: ["Python", "Excel", "SQL", "Power BI", "Statistics", "ML", "Data Analytics"],
  },
};

// A centered SVG label made of one tspan per line
function Label({ x, y, lines, className, dy }) {
  return (
    <text x={x} y={y} textAnchor="middle" className={className}>
      {lines.map((t, i) => (
        <tspan key={t} x={x} dy={i ? dy : undefined}>{t}</tspan>
      ))}
    </text>
  );
}

// The little chart drawn inside each dashboard screen. Drawn in a 108 x 68 box.
function MiniChart({ kind, color }) {
  const soft = "rgba(255,255,255,.22)";
  switch (kind) {
    case "line": {
      const pts = [[0, 52], [18, 40], [36, 46], [54, 26], [72, 32], [90, 12], [108, 18]];
      const line = pts.map((p) => p.join(",")).join(" ");
      return (
        <>
          <polygon points={`${line} 108,68 0,68`} fill={color} opacity=".18" />
          <polyline points={line} fill="none" stroke={color} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
          {[pts[1], pts[3], pts[5]].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="3" fill="#060914" stroke={color} strokeWidth="2" />
          ))}
        </>
      );
    }
    case "bars":
      return (
        <>
          {[22, 34, 28, 46, 38, 58].map((h, i) => (
            <rect key={i} x={i * 19} y={68 - h} width="14" height={h} rx="2.5" fill={color} opacity={0.4 + i * 0.12} />
          ))}
        </>
      );
    case "table":
      return (
        <>
          <rect x="0" y="0" width="108" height="10" rx="2.5" fill={color} opacity=".6" />
          {[16, 30, 44, 58].map((y) => (
            <Fragment key={y}>
              <rect x="0" y={y} width="30" height="8" rx="2.5" fill={soft} />
              <rect x="36" y={y} width="40" height="8" rx="2.5" fill={soft} />
              <rect x="82" y={y} width="26" height="8" rx="2.5" fill={soft} />
            </Fragment>
          ))}
        </>
      );
    case "donut":
      return (
        <>
          <g transform="rotate(-90 30 34)" fill="none" strokeWidth="11">
            <circle cx="30" cy="34" r="24" stroke="rgba(255,255,255,.1)" />
            <circle cx="30" cy="34" r="24" pathLength="100" stroke={color} strokeDasharray="42 58" />
            <circle cx="30" cy="34" r="24" pathLength="100" stroke="rgba(255,255,255,.6)" strokeDasharray="28 72" strokeDashoffset="-44" />
            <circle cx="30" cy="34" r="24" pathLength="100" stroke={color} opacity=".4" strokeDasharray="20 80" strokeDashoffset="-74" />
          </g>
          <rect x="68" y="8" width="40" height="8" rx="2.5" fill={color} opacity=".85" />
          <rect x="68" y="28" width="28" height="8" rx="2.5" fill={soft} />
          <rect x="68" y="48" width="34" height="8" rx="2.5" fill={soft} />
        </>
      );
    case "bell":
      return (
        <>
          <path d="M0 68 C22 68 30 8 54 8 C78 8 86 68 108 68Z" fill={color} opacity=".22" />
          <path d="M0 68 C22 68 30 8 54 8 C78 8 86 68 108 68" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="54" y1="8" x2="54" y2="68" stroke="rgba(255,255,255,.45)" strokeWidth="1.2" strokeDasharray="3 3" />
        </>
      );
    case "scatter":
      return (
        <>
          <line x1="2" y1="58" x2="106" y2="10" stroke={color} strokeWidth="2" strokeLinecap="round" />
          {[[10, 54], [22, 44], [30, 52], [42, 34], [54, 40], [64, 22], [76, 30], [88, 12], [98, 18]].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="2.8" fill={color} />
          ))}
        </>
      );
    default:
      return null;
  }
}

// Six chart screens wired to an analyst at a desk (inspired by a control-room dashboard)
function Dashboard({ tools, label }) {
  const PW = 132, PH = 112, GAP = 10, X0 = 22, Y0 = 10;
  return (
    <svg viewBox="0 0 460 420" role="img" aria-label={label}>
      {/* wires from the outer screens down to the desk */}
      <g fill="none" stroke="rgba(190,205,255,.35)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path className="wf-flow" d="M22 66 H8 V350 H150 M22 188 H8" />
        <path className="wf-flow" d="M438 66 H452 V350 H310 M438 188 H452" />
        <path className="wf-flow" d="M230 244 V290" />
      </g>

      {/* the six screens */}
      {tools.map((t, i) => {
        const x = X0 + (i % 3) * (PW + GAP);
        const y = Y0 + Math.floor(i / 3) * (PH + GAP);
        return (
          <g key={t.name} transform={`translate(${x} ${y})`}>
            <g className="wf-dash-panel" style={{ "--i": i }}>
              <rect width={PW} height={PH} rx="12" fill="rgba(255,255,255,.06)" stroke={t.color} strokeOpacity=".75" strokeWidth="1.2" />
              <rect width={PW} height={PH} rx="12" fill={t.color} opacity=".07" />
              <circle cx="15" cy="19" r="3.5" fill={t.color} />
              <text x="25" y="24" className="wf-t wf-t-tool">{t.name}</text>
              <g transform="translate(12 34)">
                <MiniChart kind={t.kind} color={t.color} />
              </g>
            </g>
          </g>
        );
      })}

      {/* analyst at the desk */}
      <g className="wf-dash-desk">
        <ellipse cx="230" cy="402" rx="110" ry="6" fill="rgba(0,0,0,.35)" />
        {/* cabinets */}
        <rect x="148" y="334" width="30" height="62" rx="4" fill="#1B2550" stroke="rgba(190,205,255,.35)" />
        <rect x="282" y="334" width="30" height="62" rx="4" fill="#1B2550" stroke="rgba(190,205,255,.35)" />
        <rect x="155" y="344" width="16" height="4" rx="2" fill="#5B93FF" />
        <rect x="155" y="354" width="16" height="4" rx="2" fill="#5B93FF" opacity=".6" />
        <rect x="289" y="344" width="16" height="4" rx="2" fill="#5B93FF" />
        <rect x="289" y="354" width="16" height="4" rx="2" fill="#5B93FF" opacity=".6" />
        {/* chair */}
        <rect x="219" y="338" width="22" height="26" rx="5" fill="rgba(255,255,255,.85)" />
        <line x1="230" y1="364" x2="230" y2="386" stroke="rgba(255,255,255,.7)" strokeWidth="3" />
        <path d="M212 392 H248 M216 396 H244" stroke="rgba(255,255,255,.7)" strokeWidth="3" strokeLinecap="round" />
        {/* monitors */}
        <rect x="160" y="290" width="52" height="34" rx="4" fill="#0F1838" stroke="#7FB0FF" strokeWidth="1.4" />
        <rect x="248" y="290" width="52" height="34" rx="4" fill="#0F1838" stroke="#E56BFF" strokeWidth="1.4" />
        <polyline points="168,316 177,306 186,311 196,298 204,302" fill="none" stroke="#34E3C0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <g fill="#FFB547"><rect x="256" y="310" width="6" height="8" rx="1" /><rect x="266" y="304" width="6" height="14" rx="1" /><rect x="276" y="298" width="6" height="20" rx="1" fill="#E56BFF" /><rect x="286" y="306" width="6" height="12" rx="1" fill="#5B93FF" /></g>
        {/* person, seen from behind */}
        <circle cx="230" cy="312" r="8" fill="#2B1F3A" />
        <path d="M213 336 Q213 321 230 321 Q247 321 247 336Z" fill="#FF6B8A" />
        {/* desk top */}
        <rect x="140" y="326" width="180" height="9" rx="3" fill="#BFD4FF" opacity=".75" />
      </g>
    </svg>
  );
}

export default function WhoIsFDE({ variant = "fde" }) {
  const c = CONTENT[variant] || CONTENT.fde;
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const isDashboard = c.diagram === "dashboard";
  // venn-only values (the dashboard variant has no circles)
  const { a, b, c: cc } = c.circles || {};
  const [mx, my] = c.center || [0, 0];
  // keeps the center label vertically centered whether it has 2 or 3 lines
  const coreY = my + 2 - ((c.core || []).length - 1) * 11;

  return (
    <section className={`wf${seen ? " is-in" : ""}`} ref={ref} aria-label={c.ariaLabel}>
      <style>{css}</style>
      <span className="wf-glow wf-glow-a" aria-hidden="true" />
      <span className="wf-glow wf-glow-b" aria-hidden="true" />

      <div className="wf-inner">
        {/* ---------- copy ---------- */}
        <div className="wf-copy">
          <h2 className="wf-title">
            {c.titleTop}
            <span>{c.titleAccent}</span>
          </h2>
          {c.text && <p>{c.text}</p>}
        </div>

        {/* ---------- diagram ---------- */}
        <div className="wf-venn">
          {isDashboard ? (
            <Dashboard tools={c.tools} label={c.vennLabel} />
          ) : (
            <svg viewBox="0 0 460 460" role="img" aria-label={c.vennLabel}>
              <defs>
                <linearGradient id="wf-ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5B93FF" /><stop offset="1" stopColor="#2347D8" /></linearGradient>
                <linearGradient id="wf-gb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#22D8B6" /><stop offset="1" stopColor="#0C7C9A" /></linearGradient>
                <linearGradient id="wf-gc" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E56BFF" /><stop offset="1" stopColor="#6A3FE0" /></linearGradient>
                <linearGradient id="wf-gcore" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#B9D4FF" /></linearGradient>
                <filter id="wf-blur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="16" /></filter>

                {/* three identical circles, centers form an equilateral triangle */}
                <circle id="wf-sa" cx={a[0]} cy={a[1]} r="140" />
                <circle id="wf-sb" cx={b[0]} cy={b[1]} r="140" />
                <circle id="wf-sc" cx={cc[0]} cy={cc[1]} r="140" />

                <clipPath id="wf-ca"><use href="#wf-sa" /></clipPath>
                <clipPath id="wf-cb"><use href="#wf-sb" /></clipPath>
              </defs>

              {/* slow orbit ring with three glowing beads */}
              <g className="wf-orbit" style={{ transformOrigin: `${mx}px ${my}px` }}>
                <circle cx={mx} cy={my} r="212" fill="none" stroke="rgba(190,205,255,.22)" strokeWidth="1.2" strokeDasharray="2 9" strokeLinecap="round" />
                <circle cx={mx + 106} cy={my - 184} r="5" fill="#7FB0FF" /><circle cx={mx + 106} cy={my - 184} r="11" fill="#7FB0FF" opacity=".25" />
                <circle cx={mx + 106} cy={my + 184} r="5" fill="#F08BFF" /><circle cx={mx + 106} cy={my + 184} r="11" fill="#F08BFF" opacity=".25" />
                <circle cx={mx - 212} cy={my} r="5" fill="#4DF0CF" /><circle cx={mx - 212} cy={my} r="11" fill="#4DF0CF" opacity=".25" />
              </g>

              {/* the three circles, light adds up where they cross */}
              <g style={{ mixBlendMode: "screen" }}>
                <use href="#wf-sc" className="wf-shape wf-d3" fill="url(#wf-gc)" fillOpacity=".55" />
                <use href="#wf-sb" className="wf-shape wf-d2" fill="url(#wf-gb)" fillOpacity=".55" />
                <use href="#wf-sa" className="wf-shape wf-d1" fill="url(#wf-ga)" fillOpacity=".55" />
              </g>

              {/* rim light */}
              <g className="wf-rim" fill="none" strokeWidth="1.6">
                <use href="#wf-sa" stroke="#9CC4FF" />
                <use href="#wf-sb" stroke="#7FF5E0" />
                <use href="#wf-sc" stroke="#F2A8FF" />
              </g>

              {/* triple overlap: glowing core */}
              <circle className="wf-core wf-core-glow" cx={mx} cy={my} r="46" fill="#8DB8FF" filter="url(#wf-blur)" />
              <g className="wf-core" clipPath="url(#wf-ca)">
                <g clipPath="url(#wf-cb)">
                  <use href="#wf-sc" fill="url(#wf-gcore)" />
                </g>
              </g>

              <g className="wf-labels">
                <Label x={c.pos.a.x} y={c.pos.a.y} lines={c.a} dy={23} className="wf-t wf-t-role" />
                <Label x={c.pos.b.x} y={c.pos.b.y} lines={c.b} dy={23} className="wf-t wf-t-role" />
                <Label x={c.pos.c.x} y={c.pos.c.y} lines={c.c} dy={23} className="wf-t wf-t-role" />
                {(c.pairs || []).map((p) => (
                  <Label key={p.lines.join(" ")} x={p.x} y={p.y} lines={p.lines} dy={19} className="wf-t wf-t-pair" />
                ))}
                <Label x={mx} y={coreY} lines={c.core} dy={22} className="wf-t wf-t-core" />
              </g>
            </svg>
          )}
        </div>

        {/* ---------- equation: always one line, full width ---------- */}
        {c.chips && (
          <div className="wf-eq" aria-hidden="true">
            {c.chips.map((chip, i) => {
              const last = i === c.chips.length - 1;
              return (
                <Fragment key={chip}>
                  {i > 0 && <b>{last ? "=" : "+"}</b>}
                  <span className={`wf-chip ${last ? "wf-chip-core" : "wf-chip-" + "abcdef"[i]}`}>{chip}</span>
                </Fragment>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&display=swap");
.wf {
  --bg: #060914; --ink: #FFFFFF; --text: #A9B4D6;
  --blue: #5B93FF; --aqua: #34E3C0; --pink: #E56BFF;
  position: relative; overflow: hidden; isolation: isolate; color: var(--ink);
  padding: clamp(2.5rem, 6vw, 5rem) clamp(1rem, 4vw, 2rem); font-family: Inter, system-ui, sans-serif;
  background:
    radial-gradient(900px 520px at 12% -10%, rgba(60,100,255,.28), transparent 65%),
    radial-gradient(800px 520px at 100% 110%, rgba(190,80,255,.24), transparent 65%),
    var(--bg);
}
.wf *, .wf *::before, .wf *::after { box-sizing: border-box; }

/* fine dot grid that fades out toward the edges */
.wf::before { content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none; opacity: .5;
  background-image: radial-gradient(rgba(170,190,255,.28) 1px, transparent 1.4px); background-size: 28px 28px;
  -webkit-mask-image: radial-gradient(ellipse 70% 65% at 50% 50%, #000 20%, transparent 78%); mask-image: radial-gradient(ellipse 70% 65% at 50% 50%, #000 20%, transparent 78%); }

/* soft light orbs in two corners */
.wf-glow { position: absolute; z-index: -1; border-radius: 50%; pointer-events: none; filter: blur(70px); }
.wf-glow-a { width: clamp(220px, 34vw, 460px); aspect-ratio: 1; top: -12%; left: -8%; background: rgba(52,227,192,.2); }
.wf-glow-b { width: clamp(200px, 30vw, 420px); aspect-ratio: 1; bottom: -14%; right: -6%; background: rgba(91,147,255,.26); }

.wf-inner { position: relative; z-index: 1; max-width: 1100px; margin: 0 auto; display: grid; grid-template-columns: minmax(0, 1.02fr) minmax(0, .98fr); gap: clamp(1.5rem, 5vw, 4rem); align-items: center; }

/* ---------- copy ---------- */
.wf-title { margin: 0; font-family: "Space Grotesk", Inter, sans-serif; font-size: clamp(2.3rem, 5.4vw, 4.2rem); font-weight: 700; line-height: 1.03; letter-spacing: -.045em; color: var(--ink); overflow-wrap: break-word; }
.wf-title span { display: block; padding-bottom: .06em; background: linear-gradient(95deg, #7FB0FF 0%, #4DF0CF 45%, #F08BFF 100%); -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-text-fill-color: transparent; }
.wf-copy p { margin: 22px 0 0; max-width: 480px; font-size: 1.02rem; line-height: 1.7; color: var(--text); }

/* ---------- equation: single line, scales with the viewport ---------- */
.wf-eq { grid-column: 1 / -1; display: flex; flex-wrap: nowrap; align-items: center; justify-content: center; gap: .6em;
  font-size: min(.9rem, 1.5vw); margin-top: clamp(0rem, 1vw, .75rem); }
.wf-eq b { font-family: "Space Grotesk", Inter, sans-serif; font-size: 1.4em; line-height: 1; color: #7D89B3; }
.wf-chip { display: inline-flex; align-items: center; gap: .55em; padding: .6em 1.1em; border-radius: 999px; font-size: 1em; font-weight: 600; line-height: 1.2; color: var(--ink); white-space: nowrap;
  background: rgba(255,255,255,.06); border: 1px solid var(--c); box-shadow: 0 0 22px -8px var(--c), inset 0 1px 0 rgba(255,255,255,.08); backdrop-filter: blur(6px); }
.wf-chip::before { content: ""; width: .55em; height: .55em; border-radius: 50%; background: var(--c); box-shadow: 0 0 10px var(--c); }
.wf-chip-a { --c: #5B93FF; }
.wf-chip-b { --c: #34E3C0; }
.wf-chip-c { --c: #E56BFF; }
.wf-chip-d { --c: #FFB547; }
.wf-chip-e { --c: #FF6B8A; }
.wf-chip-f { --c: #A78BFF; }
.wf-chip-core { border: 0; background: linear-gradient(120deg, #3F7BFF, #8A5CFF 60%, #E56BFF); font-weight: 700; letter-spacing: .02em; box-shadow: 0 10px 30px -8px rgba(110,100,255,.75); }
.wf-chip-core::before { display: none; }

/* ---------- diagram ---------- */
.wf-venn svg { display: block; width: 100%; max-width: 500px; height: auto; margin: 0 auto; overflow: visible; }
.wf-orbit { transform-box: view-box; animation: wfOrbit 60s linear infinite; }
.wf-shape, .wf-rim, .wf-core, .wf-labels { transition: opacity .8s ease, transform .9s cubic-bezier(.2,.8,.2,1); }
.wf-shape { opacity: 0; transform: scale(.82); transform-box: fill-box; transform-origin: center; }
.wf-rim, .wf-labels { opacity: 0; transition-delay: .6s; }
.wf-core { opacity: 0; transform: scale(.92); transform-box: fill-box; transform-origin: center; transition-delay: .5s; }
.wf-core-glow { transform: scale(.7); }
.wf-labels { transition-delay: .85s; }
.wf-d2 { transition-delay: .12s; }
.wf-d3 { transition-delay: .24s; }
.wf.is-in .wf-shape, .wf.is-in .wf-core { opacity: 1; transform: none; }
.wf.is-in .wf-core-glow { animation: wfPulse 4s ease-in-out 1.6s infinite; }
.wf.is-in .wf-rim, .wf.is-in .wf-labels { opacity: 1; }

/* dashboard screens rise in one after another, then the desk fades in */
.wf-dash-panel { opacity: 0; transform: translateY(14px); transition: opacity .7s ease, transform .8s cubic-bezier(.2,.8,.2,1); transition-delay: calc(var(--i) * .12s + .1s); }
.wf-dash-desk { opacity: 0; transition: opacity .8s ease .85s; }
.wf.is-in .wf-dash-panel { opacity: 1; transform: none; }
.wf.is-in .wf-dash-desk { opacity: 1; }
.wf-flow { stroke-dasharray: 3 7; animation: wfFlow 2.4s linear infinite; }

.wf-t { font-family: "Space Grotesk", Inter, sans-serif; font-size: 20px; font-weight: 600; letter-spacing: -.01em; }
.wf-t-role { fill: #FFFFFF; }
.wf-t-core { font-size: 19px; font-weight: 700; fill: #0B1B4D; }
.wf-t-pair { font-size: 16px; font-weight: 600; fill: #FFFFFF; paint-order: stroke; stroke: rgba(6,9,20,.55); stroke-width: 3px; stroke-linejoin: round; }
.wf-t-tool { font-size: 15px; font-weight: 700; fill: #FFFFFF; letter-spacing: 0; }

@keyframes wfOrbit { to { transform: rotate(360deg); } }
@keyframes wfPulse { 0%,100% { opacity: .75; } 50% { opacity: 1; } }
@keyframes wfFlow { to { stroke-dashoffset: -20; } }

/* tablet / phone */
@media (max-width: 820px) {
  .wf-inner { grid-template-columns: minmax(0, 1fr); max-width: 540px; gap: 1.75rem; }
  .wf-copy { text-align: center; }
  .wf-copy p { margin-left: auto; margin-right: auto; }
}
@media (max-width: 420px) {
  .wf-t-role, .wf-t-core { font-size: 21px; }
  .wf-t-tool { font-size: 17px; }
}
@media (prefers-reduced-motion: reduce) {
  .wf-shape, .wf-rim, .wf-core, .wf-labels, .wf-dash-panel, .wf-dash-desk { transition: none; opacity: 1; transform: none; }
  .wf-orbit, .wf-core-glow, .wf-flow { animation: none !important; }
}
`;