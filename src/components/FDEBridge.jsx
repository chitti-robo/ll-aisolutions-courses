import { useEffect, useRef, useState } from "react";

// ---------- bridge geometry (all in one 800 x 460 drawing) ----------
// The arch is an annulus around (400, 640). The roadway sits on top of it.
const CX = 400, CY = 640, R_IN = 310, R_OUT = 340;
const rad = (d) => (d * Math.PI) / 180;
const pt = (r, a) => [CX + r * Math.sin(rad(a)), CY - r * Math.cos(rad(a))];
const f = (n) => n.toFixed(1);
function sector(a1, a2, rIn = R_IN, rOut = R_OUT) {
  const [ox1, oy1] = pt(rOut, a1), [ox2, oy2] = pt(rOut, a2);
  const [ix2, iy2] = pt(rIn, a2), [ix1, iy1] = pt(rIn, a1);
  return `M${f(ox1)} ${f(oy1)} A${rOut} ${rOut} 0 0 1 ${f(ox2)} ${f(oy2)} L${f(ix2)} ${f(iy2)} A${rIn} ${rIn} 0 0 0 ${f(ix1)} ${f(iy1)} Z`;
}
const ARCH = sector(-42.5, 42.5);

// the gap is 140 wide (x 330 to 470); the FDE block fills roadway + arch crown
const GAP_L = 330, GAP_R = 470, DECK_Y = 270, DECK_H = 22;
const YB = CY - Math.sqrt(R_IN * R_IN - 70 * 70); // where the block meets the inner arch at its sides
const PIECE = `M${GAP_L} ${DECK_Y} H${GAP_R} V${f(YB)} A${R_IN} ${R_IN} 0 0 0 ${GAP_L} ${f(YB)} Z`;

// hangers from roadway down to the arch
const hangerXs = [200, 245, 290];
const hangers = [...hangerXs, ...hangerXs.map((x) => 800 - x)].map((x) => {
  const y = CY - Math.sqrt(R_OUT * R_OUT - (x - CX) * (x - CX));
  return { x, y1: DECK_Y + DECK_H - 2, y2: y + 4 };
});

// railing posts, both halves
const posts = [];
for (let x = 8; x <= 300; x += 36) posts.push(x);
posts.push(322);
const allPosts = [...posts, ...posts.map((x) => 800 - x - 4)];

const wave = (y, n = 30) => `M-60 ${y} q15 -8 30 0` + " t30 0".repeat(n);

// hand: [x1, y1, x2, y2, width, colour, cap]
const SKIN = "#f2c9a1", SKIN2 = "#e0ab7e";
const LIMBS = [
  [504, 119, 720, -100, 70, "#a48bf0", "butt"], // sleeve
  [495.8, 127.3, 504.2, 118.7, 74, "#d4f53c", "butt"], // cuff
  [420, 205, 500, 124, 46, SKIN, "round"], // wrist
  [388, 236, 388, 262, 18, SKIN2, "round"], // back fingers
  [414, 234, 414, 264, 18, SKIN2, "round"],
  [366, 236, 348, 282, 22, SKIN, "round"], // thumb
  [434, 236, 452, 282, 22, SKIN, "round"], // index finger
];

function useInView(ref, threshold = 0.25) {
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
      const p = Math.min((now - t0) / 1500, 1);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, active]);
  return n;
}

export default function FDEBridge() {
  const ref = useRef(null);
  const seen = useInView(ref);
  const n = useCountUp(75, seen);

  return (
    <section className={`wb${seen ? " is-in" : ""}`} ref={ref} aria-label="Why FDEs matter">
      <style>{css}</style>

      <div className="wb-stat" aria-label="75 percent">{n}<small>%</small></div>
      <h2 className="wb-head">of AI pilots are falling short, and <em>FDEs</em> are the ones who bridge that gap.</h2>

      <div className="wb-stage">
      <svg className="wb-art" viewBox="0 130 800 330" role="img" aria-label="An arch bridge with a missing middle section. A hand lowers a lime block marked FDE into the gap and completes the bridge.">
        <defs>
          <linearGradient id="wb-cream" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3efff" /><stop offset="1" stopColor="#a48bf0" /></linearGradient>
          <linearGradient id="wb-deck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7b5ce0" /><stop offset="1" stopColor="#5a3dc2" /></linearGradient>
          <linearGradient id="wb-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#eeff94" /><stop offset="1" stopColor="#d4f53c" /></linearGradient>
          <linearGradient id="wb-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4326b5" /><stop offset="1" stopColor="#241270" /></linearGradient>
          <clipPath id="wb-sides"><rect x="0" y="0" width={GAP_L} height="460" /><rect x={GAP_R} y="0" width={800 - GAP_R} height="460" /></clipPath>
        </defs>

        {/* sky bits */}
        <circle cx="104" cy="192" r="42" fill="none" stroke="#a48bf0" strokeWidth="1.5" opacity=".3" />
        <circle cx="104" cy="192" r="28" fill="#d4f53c" opacity=".92" />
        {[[700, 170, 0], [620, 228, 1], [250, 160, 2], [560, 214, 3]].map(([x, y, k]) => (
          <text key={k} className="wb-spark" x={x} y={y} textAnchor="middle" style={{ animationDelay: `${k * 0.8}s` }}>◆</text>
        ))}

        {/* river */}
        <rect x="0" y="398" width="800" height="62" fill="url(#wb-water)" />
        <g className="wb-waves" fill="none" stroke="#a48bf0" strokeWidth="2" strokeLinecap="round" opacity=".4">
          <path d={wave(418)} />
          <path d={wave(436)} transform="translate(-30 0)" />
          <path d={wave(452)} />
        </g>

        {/* arch ribs (two halves, the middle is missing) */}
        <path d={ARCH} clipPath="url(#wb-sides)" fill="url(#wb-cream)" stroke="#1b0e57" strokeWidth="3" strokeLinejoin="round" />

        {/* banks */}
        <path d="M0 292 H200 L215 340 L205 400 L195 460 H0 Z" fill="#120845" />
        <path d="M800 292 H600 L585 340 L595 400 L605 460 H800 Z" fill="#120845" />
        <path d="M0 292 H200 M800 292 H600" stroke="#a48bf0" strokeWidth="2" opacity=".5" />

        {/* hangers */}
        {hangers.map((h) => (
          <rect key={h.x} x={h.x - 4} y={h.y1} width="8" height={Math.max(h.y2 - h.y1, 0)} fill="#cfc6f5" stroke="#1b0e57" strokeWidth="1.5" />
        ))}

        {/* roadway */}
        {[[0, GAP_L], [GAP_R, 800]].map(([x1, x2]) => (
          <g key={x1}>
            <rect x={x1} y={DECK_Y} width={x2 - x1} height={DECK_H} fill="url(#wb-deck)" stroke="#1b0e57" strokeWidth="3" />
            <line x1={x1 + 10} y1={DECK_Y + 11} x2={x2 - 10} y2={DECK_Y + 11} stroke="#f1ecff" strokeWidth="2.5" strokeDasharray="14 12" opacity=".6" />
            <rect x={x1} y="244" width={x2 - x1} height="3" fill="#cfc6f5" />
            <rect x={x1} y="258" width={x2 - x1} height="3" fill="#cfc6f5" />
          </g>
        ))}
        {allPosts.map((x) => <rect key={x} x={x} y="240" width="4" height="30" fill="#cfc6f5" />)}

        {/* a car that crosses once the bridge is whole */}
        <g className="wb-car">
          <rect x="0" y="254" width="44" height="14" rx="5" fill="#d4f53c" stroke="#1b0e57" strokeWidth="2" />
          <rect x="22" y="256.5" width="14" height="7" rx="2" fill="#1b0e57" />
          <circle cx="11" cy="269" r="5" fill="#1b0e57" /><circle cx="34" cy="269" r="5" fill="#1b0e57" />
        </g>

        {/* where the block goes */}
        <path className="wb-target" d={PIECE} fill="rgba(212,245,60,.08)" stroke="#a48bf0" strokeWidth="2.5" strokeDasharray="7 7" />

        {/* the FDE block */}
        <g className="wb-piece">
          <path d={PIECE} fill="url(#wb-gold)" stroke="#1b0e57" strokeWidth="3" strokeLinejoin="round" />
          <rect x="338" y="274" width="124" height="5" rx="2.5" fill="#fff" opacity=".4" />
          <circle cx="346" cy="283" r="3" fill="#1b0e57" /><circle cx="454" cy="283" r="3" fill="#1b0e57" />
          <text x="400" y="308" textAnchor="middle" dominantBaseline="central" className="wb-fde">FDE</text>
        </g>
        <path className="wb-glow" d={PIECE} fill="none" stroke="#e9ff73" strokeWidth="5" />

        {/* the hand that places it */}
        <g className="wb-hand">
          {LIMBS.map(([x1, y1, x2, y2, w, , cap], i) => (
            <line key={`u${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1b0e57" strokeWidth={w + 6} strokeLinecap={cap} />
          ))}
          <ellipse cx="400" cy="218" rx="61" ry="33" fill="#1b0e57" />
          {LIMBS.slice(0, 5).map(([x1, y1, x2, y2, w, c, cap], i) => (
            <line key={`a${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth={w} strokeLinecap={cap} />
          ))}
          <ellipse cx="400" cy="218" rx="58" ry="30" fill={SKIN} />
          {LIMBS.slice(5).map(([x1, y1, x2, y2, w, c, cap], i) => (
            <line key={`b${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth={w} strokeLinecap={cap} />
          ))}
        </g>
      </svg>
      </div>

      <h3 className="wb-join">
        Step onto one of India&rsquo;s first structured pathways to becoming a <em>Forward Deployed Engineer.</em>
      </h3>
      <p className="wb-sub">Designed and taught by practising FDEs who deploy AI systems in real-world settings.</p>

      <ul className="wb-meta" aria-hidden="true">
        <li>Structured pathway</li><li className="wb-dia">◆</li>
        <li>Taught by working FDEs</li><li className="wb-dia">◆</li>
        <li>Built for the real world</li>
      </ul>
    </section>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap");
.wb {
  --navy: #1b0e57; --navy-d: #120845; --navy-l: #4326b5; --gold: #d4f53c; --muted: #a48bf0; --cream: #f1ecff;
  position: relative; overflow: hidden; text-align: center; color: var(--cream);
  padding: clamp(3rem, 7vw, 5.5rem) 1.25rem clamp(2.5rem, 6vw, 4.5rem); font-family: Inter, system-ui, sans-serif;
  background: radial-gradient(ellipse 70% 45% at 50% 58%, var(--navy-l) 0%, transparent 70%), linear-gradient(165deg, #2d1782 0%, #1b0e57 100%);
}
.wb *, .wb *::before, .wb *::after { box-sizing: border-box; }
.wb > * { position: relative; }

.wb-eyebrow { display: inline-flex; align-items: center; gap: 10px; padding: 6px 14px; border: 1px solid rgba(164,139,240,.5); border-radius: 999px;
  font-size: .72rem; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); }
.wb-eyebrow i { font-style: normal; font-size: .6rem; color: var(--gold); }

.wb-stat { margin: clamp(10px, 2vw, 18px) auto 0; font-family: "Instrument Serif", Georgia, serif; font-size: clamp(6rem, 24vw, 13rem); line-height: .9; letter-spacing: -.04em; color: var(--gold); font-variant-numeric: tabular-nums; }
.wb-stat small { font-size: .5em; vertical-align: .55em; margin-left: .04em; letter-spacing: 0; }
.wb-head { margin: 6px auto 0; max-width: 780px; font-family: "Instrument Serif", Georgia, serif; font-size: clamp(1.7rem, 4.2vw, 3.1rem); font-weight: 400; line-height: 1.08; letter-spacing: -.01em; color: var(--cream); }
.wb-head em, .wb-join em { font-style: italic; color: var(--gold); }

/* the stage crops the drawing; on small screens the svg is wider than the stage so the bridge stays big */
.wb-stage { width: 100%; max-width: 1040px; margin: clamp(.75rem, 2.5vw, 1.75rem) auto 0; border-radius: 18px; overflow: hidden; background: linear-gradient(180deg, rgba(18,8,69,.55), rgba(18,8,69,.15)); }
.wb-art { display: block; width: 100%; height: auto; }
.wb-spark { font-size: 16px; fill: var(--muted); opacity: .5; animation: wbTwinkle 3.4s ease-in-out infinite; }
.wb-fde { font-family: "Instrument Serif", Georgia, serif; font-size: 40px; fill: #1b0e57; letter-spacing: -.01em; }
.wb-waves { animation: wbWave 3.2s linear infinite; }

.wb-join { margin: clamp(1rem, 3vw, 2rem) auto 0; max-width: 820px; font-family: "Instrument Serif", Georgia, serif; font-size: clamp(1.7rem, 3.8vw, 2.8rem); font-weight: 400; line-height: 1.1; letter-spacing: -.01em; }
.wb-sub { margin: 18px auto 0; max-width: 560px; font-size: clamp(.98rem, 1.7vw, 1.2rem); line-height: 1.55; color: #cfc6f5; }
.wb-meta { list-style: none; margin: 22px auto 0; padding: 0; display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 6px 12px;
  font-size: .8rem; font-weight: 500; letter-spacing: .03em; color: var(--muted); }
.wb-dia { font-size: .55rem; }

/* the hand lowers the block into the gap, lets go, and withdraws; then a car drives over */
.wb-piece, .wb-hand, .wb-glow, .wb-car { opacity: 0; }
.wb-glow { transform-box: fill-box; transform-origin: center; }
.wb.is-in .wb-piece { animation: wbDrop 1.7s cubic-bezier(.34,1.25,.5,1) 1s both; }
.wb.is-in .wb-hand { animation: wbDrop 1.7s cubic-bezier(.34,1.25,.5,1) 1s both, wbLeave 1.1s ease-in 3.1s forwards; }
.wb.is-in .wb-target { animation: wbFadeOut .4s ease 2.7s forwards; }
.wb.is-in .wb-glow { animation: wbGlow 1.3s ease-out 2.7s both; }
.wb.is-in .wb-car { animation: wbDrive 11s linear 4.6s infinite; }

@keyframes wbDrop { 0% { opacity: 0; transform: translate(150px, -320px); } 12% { opacity: 1; } 100% { opacity: 1; transform: none; } }
@keyframes wbLeave { 0% { opacity: 1; transform: none; } 100% { opacity: 0; transform: translate(190px, -330px); } }
@keyframes wbGlow { 0% { opacity: 0; transform: scale(1); } 15% { opacity: .95; } 100% { opacity: 0; transform: scale(1.18); } }
@keyframes wbFadeOut { to { opacity: 0; } }
@keyframes wbDrive { 0% { opacity: 0; transform: translateX(-60px); } 2% { opacity: 1; } 28% { opacity: 1; } 30% { opacity: 0; transform: translateX(860px); } 100% { opacity: 0; transform: translateX(860px); } }
@keyframes wbWave { to { transform: translateX(-60px); } }
@keyframes wbTwinkle { 0%, 100% { opacity: .25; } 50% { opacity: .8; } }

@media (max-width: 720px) {
  .wb-art { width: 165%; margin-left: -32.5%; }
}
@media (max-width: 480px) {
  .wb-meta { font-size: .74rem; }
  .wb-stage { border-radius: 12px; }
  .wb-art { width: 205%; margin-left: -52.5%; }
}
@media (prefers-reduced-motion: reduce) {
  .wb-piece { opacity: 1; animation: none !important; }
  .wb-hand, .wb-glow, .wb-car, .wb-target { display: none; }
  .wb-spark, .wb-waves { animation: none; }
}
`;