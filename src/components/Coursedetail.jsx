import { useEffect, useRef, useState } from "react";
import { COURSES } from "../courses";
import { getCourseDetails } from "../courseDetails";
import BrochurePopup from "./BrochurePopup.jsx";
import Journey from "./Journey.jsx";
import Accreditation from "./Accreditation.jsx";
import Testimonial from "./Testimonial.jsx";
import Experts from "./Experts.jsx";
import Tech from "./Tech.jsx";
import { Contact } from "./Contact.jsx";
import HeroForm from "./HeroForm.jsx";
import DemandSection from "./DemandSection.jsx";
import WhoIsFDE from "./WhoIsFDE.jsx";
import FDEWorkCycle from "./FDEWorkCycle.jsx";
import FDEBridge from "./FDEBridge.jsx";

// Same reusable photos on every course page
const ELIGIBILITY_IMAGE = "https://res.cloudinary.com/dsg6jkvon/image/upload/v1792060999/prog_knxzlr.png";
const FAQ_IMAGE = "https://res.cloudinary.com/dsg6jkvon/image/upload/v1791455996/faq_zez8ye.jpg";
const PLACEMENT_PATH_IMAGE = "https://res.cloudinary.com/dsg6jkvon/image/upload/v1793791650/Placement_Path_a8eqas.png";

// Course fee in ₹ (before GST). Key = course slug without "-training-in-hyderabad".
const COURSE_FEES = {
  "forward-deployed-engineer": 75000,
  "data-science": 35000,
  "gen-ai-agentic-ai": 75000,
  "ai-in-health-care": 60000,
  "ai-and-ml": 35000,
  "data-analytics": 35000,
  "data-engineering": 75000,
  "full-stack-web-development": 35000,
  "quantum-computing": 75000,
};
const EMI_MONTHS = 6; // monthly installment = fee ÷ this
const formatINR = (n) => `Rs.${Math.round(n).toLocaleString("en-IN")}`;

// ---------- small inline icon set (no icon library needed) ----------
const ICONS = {
  shield: <><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6l8-3z" /><path d="M9 12l2 2 4-4" /></>,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" /></>,
  users: <><circle cx="9" cy="8" r="3.2" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /><path d="M16 5.2a3.2 3.2 0 0 1 0 5.6M18 14.4c1.8.8 3 2.5 3 4.6" /></>,
  database: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>,
  award: <><circle cx="12" cy="9" r="6" /><path d="M8.5 14 7 22l5-3 5 3-1.5-8" /></>,
  rocket: <><path d="M12 15l-3-3a22 22 0 0 1 4-8c2-2.5 6-2 8-2 0 2 .5 6-2 8a22 22 0 0 1-8 4z" /><path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2" /><circle cx="15" cy="9" r="1.4" /></>,
  cap: <><path d="M22 10 12 5 2 10l10 5 10-5Z" /><path d="M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" /></>,
  laptop: <><rect x="4" y="5" width="16" height="11" rx="1.5" /><path d="M2 20h20" /></>,
  building: <><rect x="5" y="3" width="14" height="18" rx="1" /><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2" /></>,
  file: <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 13l2 2 4-4" /></>,
  help: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7M12 17h.01" /></>,
  phone: <><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></>,
  chevron: <path d="M6 9l6 6 6-6" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  check: <><circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.7 2.7L16 9.8" /></>,
};

function Icon({ name, size = 22, sw = 2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

const ROLE_ICONS = ["briefcase", "user", "shield", "database", "file", "globe"];

// FDE curriculum tracks (by module index, 0-based)
const FDE_TRACKS = [
  { name: "Track 1 · Technical Engineering", short: "Track 1", from: 0, to: 4, color: "#7c3aed" },
  { name: "Track 2 · AI Consultancy & Solutions Engineering", short: "Track 2", from: 5, to: 8, color: "#1d7de8" },
  { name: "Capstone", short: "Capstone", from: 9, to: 9, color: "#16a34a" },
];
const getTrack = (i) => FDE_TRACKS.find((t) => i >= t.from && i <= t.to);

const ELIGIBILITY_ICONS = ["briefcase", "award", "cap", "laptop", "building", "file", "user", "users"];

const LEARNING_PATH_IMAGES = {
  "forward-deployed-engineer": "https://res.cloudinary.com/dsg6jkvon/image/upload/v1795777174/fde_dihkfh.png",
  "data-science": "https://res.cloudinary.com/dsg6jkvon/image/upload/v1795777992/ds_hthxol.png",
  "gen-ai-agentic-ai": "https://res.cloudinary.com/dsg6jkvon/image/upload/v1792145321/genai_and_agentic_ai_dblw6o.png",
  "ai-in-health-care": "https://res.cloudinary.com/dsg6jkvon/image/upload/v1792146104/health_ufigvj.png",
  "ai-and-ml": "https://res.cloudinary.com/dsg6jkvon/image/upload/v1792146251/AIml_jqnhhi.png",
  "data-analytics": "https://res.cloudinary.com/dsg6jkvon/image/upload/v1792145550/anal_zsvsee.png",
  "data-engineering": "https://res.cloudinary.com/dsg6jkvon/image/upload/v1792145779/data_engineer_lif0sc.png",
  "full-stack-web-development": "https://res.cloudinary.com/dsg6jkvon/image/upload/v1792146359/web_fv9vz5.png",
  "quantum-computing": "https://res.cloudinary.com/dsg6jkvon/image/upload/v1792145925/quantum_computing_pggu46.png",
};
// One colour per card, like the reference (main = border/badge, soft = icon background)
const WHO_COLORS = [
  { main: "#7c3aed", soft: "#f1e9ff" },
  { main: "#1d7de8", soft: "#e3f1ff" },
  { main: "#16a34a", soft: "#e4f7e8" },
  { main: "#f97316", soft: "#fff0dd" },
  { main: "#e11d48", soft: "#ffe4e8" },
  { main: "#5b21b6", soft: "#ece6ff" },
  { main: "#0d9488", soft: "#dcf5f1" },
  { main: "#db2777", soft: "#fde4f0" },
];

// Purple + peach + lime icon chips
const STAT_STYLES = [
  { icon: "users", bg: "#00543A", color: "#D5F5E1" },
  { icon: "building", bg: "#00543A", color: "#D5F5E1" },
  { icon: "rocket", bg: "#00543A", color: "#D5F5E1" },
];
const ACCENTS = [
  { bg: "#ece3fb", color: "#4b1a9a" },
  { bg: "#fde5da", color: "#4b1a9a" },
  { bg: "#eaff7a", color: "#3b1480" },
  { bg: "#e2d4f8", color: "#4b1a9a" },
  { bg: "#fbd3c1", color: "#4b1a9a" },
];

// Counts a stat like "1,000+" up from 0 the first time it scrolls into view
function AnimatedNumber({ value }) {
  const match = value.match(/^([\d,]+)(.*)$/);
  const target = match ? parseInt(match[1].replace(/,/g, ""), 10) : null;
  const suffix = match ? match[2] : "";
  const ref = useRef(null);
  const [display, setDisplay] = useState(target !== null ? `0${suffix}` : value);

  useEffect(() => {
    if (target === null) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setDisplay(value);
      return;
    }
    let done = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || done) return;
        done = true;
        const start = performance.now();
        const step = (now) => {
          const p = Math.min((now - start) / 1200, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setDisplay(`${Math.round(target * eased).toLocaleString("en-IN")}${suffix}`);
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        io.disconnect();
      },
      { threshold: 0.4 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [target, suffix, value]);

  return <span ref={ref}>{display}</span>;
}

// Company logo with a fallback to a generated initials badge
function CompanyLogo({ name, domain }) {
  const sources = [
    `https://unavatar.io/${domain}?fallback=false`,
    `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=F3EEFC&color=4B1A9A&bold=true&size=128&font-size=0.36`,
  ];
  const [i, setI] = useState(0);
  return <img src={sources[i]} alt={name} loading="lazy" onError={() => setI((n) => Math.min(n + 1, sources.length - 1))} />;
}

const goToContact = () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

const API_URL = "https://y44rse7sv4xvyxii7o5ipo4ovi0cpamn.lambda-url.ap-south-1.on.aws/"; // same URL your other pages call

function loadRazorpay() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

async function startPayment({ courseKey, courseTitle, plan, name, email, phone }) {
  if (!(await loadRazorpay())) return alert("Could not load the payment gateway. Please try again.");
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "createCourseOrder", payload: { courseKey, plan, name, email, phone } }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) return alert(data.error || "Could not start payment");

  new window.Razorpay({
    key: data.keyId,
    order_id: data.orderId,
    amount: data.amount,
    currency: "INR",
    name: "L&L AI Academy",
    description: `${courseTitle} – ${plan === "full" ? "Full payment" : "First installment"}`,
    prefill: { name, email, contact: phone },
    theme: { color: "#4b1a9a" },
    handler: () => alert("Payment successful! A confirmation email is on its way."),
  }).open();
}

export default function CourseDetail({ slug }) {
  const course = COURSES.find((c) => c.slug === slug);
  const [activeModule, setActiveModule] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [flippedRole, setFlippedRole] = useState(null); // tap-to-flip on touch screens
  const [brochureOpen, setBrochureOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // connectors: measure the ring + each card and draw a dotted line between them
  const whoGridRef = useRef(null);
  const [whoLinks, setWhoLinks] = useState({ w: 0, h: 0, items: [] });

  useEffect(() => {
    const grid = whoGridRef.current;
    if (!grid) return;
    const measure = () => {
      const g = grid.getBoundingClientRect();
      if (window.matchMedia("(max-width: 1000px)").matches) {
        setWhoLinks({ w: g.width, h: g.height, items: [] });
        return;
      }
      const photo = grid.querySelector(".cd-who-photo");
      if (!photo) return;
      const p = photo.getBoundingClientRect();
      const cx = p.left + p.width / 2 - g.left;
      const cy = p.top + p.height / 2 - g.top;
      const r = p.width / 2 + 13; // dashed ring sits 14px outside the photo
      const items = [...grid.querySelectorAll(".cd-who-card")].map((card) => {
        const b = card.getBoundingClientRect();
        const isLeft = card.classList.contains("left");
        const x2 = (isLeft ? b.right : b.left) - g.left;
        const y2 = b.top + b.height / 2 - g.top;
        const dx = x2 - cx;
        const dy = y2 - cy;
        const d = Math.hypot(dx, dy) || 1;
        const nx = dx / d;
        const ny = dy / d;
        const x1 = cx + nx * r;
        const y1 = cy + ny * r;
        const len = Math.abs(x2 - x1);
        // leave the ring in the outward direction, arrive at the card horizontally
        const c1x = x1 + nx * len * 0.35;
        const c1y = y1 + ny * len * 0.35;
        const c2x = x2 + (isLeft ? 1 : -1) * len * 0.45;
        const c2y = y2;
        return {
          x1,
          y1,
          x2,
          y2,
          d: `M ${x1} ${y1} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${x2} ${y2}`,
          color: card.style.getPropertyValue("--a"),
        };
      });
      setWhoLinks({ w: g.width, h: g.height, items });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(grid);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [slug]);

  if (!course) {
    return (
      <section style={{ padding: "96px 20px", textAlign: "center", fontFamily: "Inter, system-ui, sans-serif" }}>
        <h1 style={{ color: "#24104d" }}>Course not found</h1>
        <p style={{ color: "#5f5576" }}>We couldn't find that program.</p>
        <a href="/#courses" style={{ color: "#4b1a9a", fontWeight: 700 }}>&larr; Back to all programs</a>
      </section>
    );
  }

  const details = getCourseDetails(course);
const isFDE = course.slug.startsWith("forward-deployed-engineer");
  const isDS = course.slug.startsWith("data-science");
  const isDA = course.slug.startsWith("data-analytics");
  const hasForm = isFDE || isDS || isDA; // courses that show the enquiry form in the hero
  const learningPathImage = LEARNING_PATH_IMAGES[course.slug.replace(/-training-in-hyderabad$/, "")];

  // "Who should join" cards: left cards end with the number badge, right cards start with it
  const whoHalf = Math.ceil(details.eligibility.length / 2);
  const renderWho = (item, i, side) => {
    const w = WHO_COLORS[i % WHO_COLORS.length];
    const badge = <span className="cd-who-num">{String(i + 1).padStart(2, "0")}</span>;
    return (
      <li className={`cd-who-card ${side}`} key={item} style={{ "--a": w.main, "--soft": w.soft }}>
        {side === "right" && badge}
        <span className="cd-who-icon"><Icon name={ELIGIBILITY_ICONS[i % ELIGIBILITY_ICONS.length]} size={26} /></span>
        <span className="cd-who-text">{item}</span>
        {side === "left" && badge}
      </li>
    );
  };

  return (
    <div className="cd">
      {/* ═══════════ HERO ═══════════ */}
      <section className="cd-hero">
        <div className="cd-bubbles" aria-hidden="true">
          <div className="cd-blobs">
            <b className="cd-blob cd-blob-back" />
            <b className="cd-blob cd-blob-bean" />
            <b className="cd-blob cd-blob-main" />
          </div>
        </div>
        <div className="cd-hero-crumbs">
          <a href="/#courses" className="cd-back-link">&larr; All programs</a>
        </div>

        <div className={`cd-hero-inner${hasForm ? " has-form" : ""}`}>
          <div className="cd-hero-copy">
            <span className="cd-eyebrow"><i /> Admissions Open · Cohort Himalaya</span>
<h1>{course.title}</h1>
            <ul className="cd-points">
              {details.highlights.map(([bold, rest]) => (
                <li key={bold}><span><strong>{bold}</strong> {rest}</span></li>
              ))}
            </ul>
            <div className="cd-hero-actions">
              <button type="button" className="cd-btn cd-btn-primary" onClick={goToContact}>Enroll Now</button>
              <button type="button" className="cd-btn cd-btn-secondary" onClick={() => setBrochureOpen(true)}>Download Brochure</button>
            </div>
          </div>

          {hasForm ? (
  <HeroForm course={course} />
) : (
  <div className="cd-hero-media">
    <img src={course.image} alt={course.title} />
    <div className="cd-placement-badge">
      <span className="cd-placement-check"><Icon name="shield" size={20} sw={2.5} /></span>
      <span className="cd-placement-text">
        <span className="cd-placement-value">100%</span>
        <span className="cd-placement-label">Placement Guarantee</span>
      </span>
    </div>
  </div>
)}
        </div>

      </section>

      {/* ═══════════ HIGHLIGHT BAR (ticker) ═══════════ */}
      <section className="cd-bar" aria-label="Program highlights">
        <div className="cd-bar-viewport">
          <div className="cd-bar-track">
            {[0, 1].map((copy) =>
              [
                ["clock", details.duration, "of Training"],
                ["award", "Certified", "On Completion"],
                ["users", "1:1", "Mentorship"],
                ["laptop", "Flexible", "Training Modes"],
                ...details.stats.map((s, i) => [STAT_STYLES[i % STAT_STYLES.length].icon, s.value, s.label]),
              ].map(([icon, value, label]) => (
                <div className="cd-bar-item" key={`${copy}-${label}`} aria-hidden={copy === 1 ? "true" : undefined}>
                  <span className="cd-bar-icon"><Icon name={icon} size={36} sw={1.8} /></span>
                  <span className="cd-bar-text"><strong>{value}</strong><span>{label}</span></span>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

       {/* ═══════════ FDE STORY SECTIONS ═══════════ */}
      {isFDE && (
        <>
          <DemandSection />
          <WhoIsFDE />
          <FDEWorkCycle />
          <FDEBridge />
        </>
      )}

      {isDS && <WhoIsFDE variant="ds" />}
      {isDA && <WhoIsFDE variant="da" />}

      {/* ═══════════ INDUSTRY EXPERTS (FDE only) ═══════════ */}
      {!/quantum|data[\s-]engineering/i.test(`${course.slug} ${course.title}`) && <Experts />}

      {/* ═══════════ ALUMNI WORKS AT (slow ticker) ═══════════ */}
      <section className="cd-alumni" aria-label="Our alumni work at">
        <h2>Our Alumni <span>Works At</span></h2>
        <div className="cd-alumni-viewport">
          <div className="cd-alumni-track" style={{ animationDuration: `${Math.max(details.hiringCompanies.length * 4, 30)}s` }}>
            {[0, 1].map((copy) =>
              details.hiringCompanies.map((c) => (
                <div className="cd-alumni-item" key={`${copy}-${c.name}`} aria-hidden={copy === 1 ? "true" : undefined}>
                  <CompanyLogo name={c.name} domain={c.domain} />
                  <span>{c.name}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* ═══════════ ELIGIBILITY (who should join) ═══════════ */}
      <section className="cd-who">
        <h2 className="cd-who-title">Who Should Do The <span>{course.title}?</span></h2>
        <p className="cd-who-sub">Who this program is built for.</p>
        <div className="cd-who-grid" ref={whoGridRef}>
          <svg className="cd-who-links" width={whoLinks.w} height={whoLinks.h} aria-hidden="true">
            {whoLinks.items.map((l, i) => (
              <g key={i}>
                <path d={l.d} fill="none" stroke={l.color} strokeWidth="3" strokeLinecap="round" strokeDasharray="0.1 8" />
                <circle cx={l.x1} cy={l.y1} r="6" fill={l.color} />
                <circle cx={l.x2} cy={l.y2} r="4" fill={l.color} />
              </g>
            ))}
          </svg>
          <ul className="cd-who-col">
            {details.eligibility.slice(0, whoHalf).map((item, i) => renderWho(item, i, "left"))}
          </ul>
          <div className="cd-who-center">
            <div className="cd-who-photo"><img src={ELIGIBILITY_IMAGE} alt="Who should join this program" loading="lazy" /></div>
          </div>
          <ul className="cd-who-col">
            {details.eligibility.slice(whoHalf).map((item, i) => renderWho(item, i + whoHalf, "right"))}
          </ul>
        </div>
      </section>

      {/* ═══════════ LEARNING PATH ═══════════ */}
      {learningPathImage && (
        <section className="cd-lp" aria-label="Learning path">
          <h2 className="cd-heading">{course.title} <span>Learning Path</span></h2>
          <p className="cd-sub">Learn &rarr; Build &rarr; Deploy &rarr; Solve Real Problems &rarr; Get Placed</p>
          <div className="cd-lp-image">
            <img src={learningPathImage} alt={course.title + " learning path"} loading="lazy" />
          </div>
        </section>
      )}

      {false && (
        <section className="cd-lp" aria-label="Learning path">
          <h2 className="cd-heading">{course.title} <span>Learning Path</span></h2>
          <p className="cd-sub">Learn &rarr; Build &rarr; Deploy &rarr; Solve Real Problems &rarr; Get Placed</p>
          {LEARNING_PATH_IMAGE && (
            <div className="cd-lp-banner"><img src={LEARNING_PATH_IMAGE} alt={`${course.title} learning path`} loading="lazy" /></div>
          )}
          <ol className="cd-lp-list">
            {learningPath.map((step, i) => {
              const side = i % 2 === 0 ? "left" : "right";
              return (
                <li className={`cd-lp-item ${side}`} key={step.title} style={{ "--c": step.color, "--soft": step.soft }}>
                  <span className="cd-lp-node">{String(i + 1).padStart(2, "0")}</span>
                  <article className="cd-lp-card">
                    <header className="cd-lp-head">
                      <span className="cd-lp-thumb">
                        {step.img ? <img src={step.img} alt="" loading="lazy" /> : <Icon name={step.icon} size={24} />}
                      </span>
                      <h3>{step.title}</h3>
                      <span className="cd-lp-weeks"><Icon name="clock" size={14} sw={2.4} />{step.weeks}</span>
                    </header>
                    <ul className="cd-lp-points">
                      {step.points.map((p) => <li key={p}>{p}</li>)}
                    </ul>
                    <p className="cd-lp-outcome">{step.outcome}</p>
                  </article>
                </li>
              );
            })}
          </ol>
          <div className="cd-lp-end"><span>FDE Ready</span> Get Placed &middot; Build Real Solutions &middot; Create Impact</div>
        </section>
      )}

      {/* ═══════════ SKILLS & TOOLS COVERED (course-wise) ═══════════ */}
      <Tech course={`${course.title} ${course.slug}`} />

      {/* ═══════════ PLACEMENT PATH ═══════════ */}
      <section className="cd-path" aria-label="Placement path">
        <h2 className="cd-heading">Placement <span>Path</span></h2>
        <p className="cd-sub">From your first class to your first offer letter, here is how we take you there.</p>
        <div className="cd-path-frame">
          <img src={PLACEMENT_PATH_IMAGE} alt="Placement path: Get trained, submit assignments, work on real-life projects, 100% Placement Guarantee Program and job readiness" loading="lazy" />
        </div>
      </section>

      {/* ═══════════ CAREER OPPORTUNITIES ═══════════ */}
      <section className="cd-section cd-roles-section">
        <h2 className="cd-heading">Career Opportunities <span>with {course.title}</span></h2>
        <p className="cd-sub">Tap or hover a card to see what the role looks like day to day.</p>
        <div className="cd-roles-grid">
          {details.careerRoles.map((role, i) => {
            const [roleTitle, rolePay] = role.split(" — ");
            const flipped = flippedRole === role;
            return (
              <div
                className={`cd-role-card${flipped ? " is-flipped" : ""}`}
                key={role}
                onClick={() => setFlippedRole((cur) => (cur === role ? null : role))}
              >
                <div className="cd-role-card-inner">
                  <div className="cd-role-face cd-role-front">
                    <span className="cd-role-icon"><Icon name={ROLE_ICONS[i % ROLE_ICONS.length]} size={26} /></span>
                    <span className="cd-role-title">{roleTitle}</span>
                    {rolePay && <span className="cd-role-pay">Pay Scale: {rolePay}</span>}
                  </div>
                  <div className="cd-role-face cd-role-back">
                    <span className="cd-role-back-title">{roleTitle}</span>
                    <span className="cd-role-back-divider" />
                    <p className="cd-role-back-desc">
                      A career path open to {course.title} graduates, matched with our hiring partners for real-world opportunities in this role.
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <Accreditation />

            {/* ═══════════ CURRICULUM ═══════════ */}
      <section className="cd-section cd-cur">
        <h2 className="cd-cur-title">{course.title} <span>Curriculum</span></h2>
        <p className="cd-sub">Comprehensive modules designed to build {course.title} skills step by step.</p>
        {isFDE && (
          <div className="cd-cur-tracks">
            {FDE_TRACKS.map((t) => (
              <div className="cd-cur-track-card" key={t.name} style={{ "--t": t.color }}>
                <strong>{t.name}</strong>
                <span>{t.from === t.to ? `Module ${t.from + 1}` : `Modules ${t.from + 1}–${t.to + 1}`}</span>
              </div>
            ))}
          </div>
        )}
        <ol className="cd-cur-list">
          {details.curriculum.map((module, i) => {
            const open = activeModule === i;
            const topics = module.topics ?? module.learn;
            const track = isFDE ? getTrack(i) : null;
            return (
              <li className={`cd-cur-item${open ? " is-open" : ""}`} key={module.title}>
                <span className="cd-cur-dot" />
                <div className="cd-cur-card">
                  <button type="button" className="cd-cur-head" aria-expanded={open} onClick={() => setActiveModule(open ? null : i)}>
                    <span className="cd-cur-head-text">
                      <span className="cd-cur-name">{module.title}</span>
                      <span className="cd-cur-meta">
                        Module {i + 1}
                        {module.weeks && <><span className="cd-cur-sep" />{module.weeks}</>}
                        {track && <><span className="cd-cur-sep" /><span className="cd-cur-track" style={{ "--t": track.color }}>{track.short}</span></>}
                      </span>
                    </span>
                    <span className="cd-cur-chev"><Icon name="chevron" size={16} sw={2.5} /></span>
                  </button>
                  {open && (
                    <div className="cd-cur-body">
                      <p className="cd-cur-summary">{module.summary}</p>
                      <div className={`cd-cur-cols${module.relevance ? "" : " single"}`}>
                        <div>
                          <h4>Key Topics</h4>
                          <ul className="cd-cur-topics">
                            {topics.map((t) => (
                              <li key={t}><Icon name="check" size={20} sw={1.8} /><span>{t}</span></li>
                            ))}
                          </ul>
                        </div>
                        {module.relevance && (
                          <div>
                            <h4>Industry Relevance</h4>
                            <div className="cd-cur-chips">
                              {module.relevance.map((r) => <span className="cd-cur-chip" key={r}>{r}</span>)}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </section>
      
      {/* ═══════════ PLACEMENT MENTORSHIP ═══════════ */}
      <section className="cd-mentorship">
        <div className="cd-mentorship-inner">
          <h2>The L&amp;L AI Solutions <span>Placement Mentorship</span> Program</h2>
          <p>
            At L&amp;L AI Solutions, we treat every learner as a professional in progress. Our Placement Mentorship Program pairs you with
            dedicated mentors who guide, support, and push you through every stage of your journey, from your first module to your final
            interview, so you leave not just trained, but genuinely ready to build a career in {course.title}.
          </p>
        </div>
      </section>

      <Journey />
      <Testimonial />

      {/* ═══════════ FAQ ═══════════ */}
      <section className="cd-faq-section">
        <div className="cd-faq-head">
          <span className="cd-faq-eyebrow"><Icon name="help" size={14} sw={2.5} />Got Questions?</span>
          <h2 className="cd-heading">{course.title} FAQs</h2>
          <p className="cd-sub">Everything you need to know about the course and admissions.</p>
        </div>

        <div className="cd-faq-layout">
          <div className="cd-faq-list">
            {details.faqs.map((faq, i) => {
              const open = openFaq === i;
              return (
                <div className={`cd-faq-item${open ? " is-open" : ""}`} key={faq.question}>
                  <button type="button" className={`cd-faq-question${open ? " active" : ""}`} aria-expanded={open} onClick={() => setOpenFaq(open ? null : i)}>
                    <span>{faq.question}</span>
                    <span className={`cd-faq-icon${open ? " active" : ""}`}><Icon name="chevron" size={16} sw={2.5} /></span>
                  </button>
                  {open && <p className="cd-faq-answer">{faq.answer}</p>}
                </div>
              );
            })}
          </div>

          <div className="cd-faq-media-wrap">
            <div className="cd-faq-media">
              <img src={FAQ_IMAGE} alt="Talk to our counselors" className="cd-faq-media-img" loading="lazy" />
              <div className="cd-faq-media-overlay">
                <h3>Still have questions?</h3>
                <p>Our counselors are here to help you understand if this is the right career path for you.</p>
                <button type="button" className="cd-faq-callback-btn" onClick={goToContact}>
                  <Icon name="phone" size={18} />Request a Call Back
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enroll / call-back buttons scroll here */}
      <Contact />

      {brochureOpen && <BrochurePopup key={course.slug} course={course} onClose={() => setBrochureOpen(false)} />}

      <style>{CSS}</style>
    </div>
  );
}

/*
  Palette (purple + cream + lime, matching the Courses section):
  --ink      #24104d  headings / text on light
  --purple   #4b1a9a  main brand colour
  --deep     #2e0f66  dark end of gradients
  --lime     #e3ff4d  buttons and highlights
  --peach    #f9d3c4  text on dark purple
  --cream    #fff4ee  card / section backgrounds
  --tint     #f3eefc  light lavender
  --line     #e4dbf5  borders
*/
const CSS = `
.cd {
  font-family: Inter, system-ui, sans-serif; color: #24104d;
  --ink: #24104d; --purple: #4b1a9a; --deep: #2e0f66; --lime: #e3ff4d; --lime-dark: #cdee2b;
  --peach: #f9d3c4; --cream: #fff4ee; --tint: #f3eefc; --line: #e4dbf5; --muted: #5f5576;
  overflow-x: clip;
}
.cd *, .cd *::before, .cd *::after { box-sizing: border-box; }
.cd img { max-width: 100%; }
.cd button:focus-visible, .cd a:focus-visible { outline: 3px solid var(--lime); outline-offset: 2px; }

/* ---------- hero ---------- */
.cd-hero {
  position: relative; isolation: isolate; overflow: hidden; color: #fff;
  padding: clamp(1.25rem, 2.5vw, 2rem) clamp(1.25rem, 6vw, 5rem) 7rem;
  background:
    url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 380'><defs><radialGradient id='a' cx='.35' cy='.28' r='.85'><stop offset='0' stop-color='%23c9b8ff'/><stop offset='.4' stop-color='%237c4dff'/><stop offset='1' stop-color='%232e1480'/></radialGradient><radialGradient id='b' cx='.3' cy='.2' r='.95'><stop offset='0' stop-color='%23a98bff'/><stop offset='.5' stop-color='%235b2fc0'/><stop offset='1' stop-color='%231d0e57'/></radialGradient><filter id='s'><feGaussianBlur stdDeviation='9'/></filter></defs><g opacity='0'><ellipse cx='210' cy='350' rx='160' ry='20' fill='%2312062a' fill-opacity='.55' filter='url(%23s)'/><ellipse cx='255' cy='255' rx='150' ry='82' transform='rotate(-28 255 255)' fill='url(%23b)'/><ellipse cx='62' cy='160' rx='58' ry='42' transform='rotate(-22 62 160)' fill='url(%23b)'/><ellipse cx='175' cy='140' rx='98' ry='118' fill='url(%23a)'/><ellipse cx='140' cy='88' rx='34' ry='20' transform='rotate(-30 140 88)' fill='%23fff' fill-opacity='.25' filter='url(%23s)'/></g></svg>") calc(50% - min(380px, 30vw)) 58% / clamp(260px, 38vw, 560px) auto no-repeat,
    radial-gradient(circle at 18% 28%, rgba(167,139,250,.35), transparent 34%),
    radial-gradient(circle at 82% 74%, rgba(227,255,77,.16), transparent 36%),
    linear-gradient(135deg, #1d0e57 0%, #2e1480 45%, #3a1a9a 100%);
}
/* perspective grid floor */
.cd-hero::before {
  content: ""; position: absolute; z-index: -1; left: -25%; right: -25%; bottom: 0; height: 170px;
  background-image:
    linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px);
  background-size: 64px 64px;
  transform: perspective(520px) rotateX(62deg); transform-origin: 50% 100%;
  -webkit-mask-image: linear-gradient(to top, #000 10%, transparent 90%);
  mask-image: linear-gradient(to top, #000 10%, transparent 90%);
}
/* glowing lime wave + translucent ribbons */
.cd-hero::after {
  content: ""; position: absolute; z-index: -1; left: 0; right: 0; bottom: 0; height: 150px;
  background: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 600' preserveAspectRatio='none'><defs><filter id='g' x='-5%25' y='-50%25' width='110%25' height='200%25'><feGaussianBlur stdDeviation='5'/></filter></defs><path d='M0 330 C220 300 330 470 560 420 C760 375 820 210 1010 230 C1200 250 1300 300 1440 200 L1440 330 C1300 420 1180 330 1010 340 C820 350 760 500 560 520 C330 545 220 420 0 440 Z' fill='%23a78bfa' fill-opacity='.16'/><path d='M0 380 C240 360 340 480 560 450 C770 420 850 330 1030 340 C1200 350 1320 400 1440 330 L1440 440 C1320 470 1200 420 1030 440 C850 460 770 540 560 550 C340 560 240 470 0 500 Z' fill='%23a78bfa' fill-opacity='.14'/><path d='M0 400 C220 380 360 470 560 440 C760 410 840 300 1010 310 C1200 320 1300 380 1440 300' fill='none' stroke='%23a78bfa' stroke-width='2' stroke-opacity='.9'/><path d='M0 330 C200 330 330 520 520 480 C720 440 780 220 980 220 C1180 220 1300 300 1440 230' fill='none' stroke='%23d9d0f0' stroke-width='6' stroke-opacity='.55' filter='url(%23g)'/><path d='M0 330 C200 330 330 520 520 480 C720 440 780 220 980 220 C1180 220 1300 300 1440 230' fill='none' stroke='%23d9d0f0' stroke-width='2.5'/><circle cx='640' cy='430' r='6' fill='%23d9d0f0'/><circle cx='1120' cy='110' r='3' fill='%23d9d0f0' fill-opacity='.8'/><circle cx='1290' cy='270' r='3' fill='%23d9d0f0' fill-opacity='.7'/></svg>") center / 100% 100% no-repeat;
  opacity: .9; pointer-events: none;
}
@media (max-width: 640px) {
  .cd-hero { padding-bottom: 7rem; }
  .cd-hero::before { background-size: 44px 44px; height: 120px; }
  .cd-hero::after { height: 110px; opacity: .7; }
}
.cd-hero-crumbs { max-width: 1280px; margin: 0 auto 14px; }
.cd-back-link { color: var(--peach); text-decoration: none; font-size: .92rem; font-weight: 600; }
.cd-back-link:hover { color: var(--lime); }
.cd-hero-inner { max-width: 1280px; margin: 0 auto; display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr); gap: clamp(32px, 5vw, 56px); align-items: center; }
.cd-hero-copy { min-width: 0; position: relative; }
.cd-hero-copy::before { content: ""; position: absolute; z-index: -1; inset: -30px -40px; background: radial-gradient(ellipse at center, rgba(20,6,50,.6), transparent 72%); pointer-events: none; }
.cd-hero-inner.has-form { align-items: stretch; }
.cd-hero-inner.has-form .cd-hero-copy { position: relative; display: flex; flex-direction: column; justify-content: center; }
@media (max-width: 900px) {
  .cd-hero-inner.has-form .cd-hero-copy { position: relative; }
}
.cd-hero h1 { margin: 8px 0 0; font-size: clamp(1.9rem, 5.5vw, 3.4rem); font-weight: 800; line-height: 1.15; letter-spacing: -.02em; color: var(--lime); overflow-wrap: break-word; text-shadow: 0 2px 16px rgba(20,6,50,.55); }
.cd-lede { margin: 18px 0 0; font-size: clamp(.98rem, 1.6vw, 1.15rem); line-height: 1.7; color: var(--peach); max-width: 640px; }
.cd-hero-actions { display: flex; flex-wrap: wrap; gap: 16px; margin-top: 42px; }
.cd-points { list-style: none; margin: 30px 0 0; padding: 0; display: flex; flex-direction: column; gap: 20px; max-width: 640px; }
.cd-points li { display: flex; align-items: flex-start; gap: 12px; font-size: clamp(.98rem, 1.6vw, 1.15rem); line-height: 1.5; color: #f3eeff; text-shadow: 0 1px 8px rgba(20,6,50,.6); }
.cd-points li::before { content: "\\2713"; flex-shrink: 0; width: 26px; height: 26px; margin-top: 1px; border-radius: 50%; background: var(--lime); color: var(--deep); display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: .8rem; }
.cd-points strong { color: #fff; font-weight: 700; text-shadow: 0 1px 8px rgba(20,6,50,.6); }
.cd-btn { padding: 15px 28px; border-radius: 12px; border: 2px solid transparent; font-family: inherit; font-weight: 700; font-size: 1rem; cursor: pointer; transition: background .15s, color .15s, transform .15s; }
.cd-btn:hover { transform: translateY(-2px); }
.cd-btn-primary { background: var(--lime); color: var(--deep); }
.cd-btn-primary:hover { background: var(--lime-dark); }
.cd-btn-secondary { background: rgba(20,6,50,.35); border-color: #fff; color: #fff; }
.cd-btn-secondary:hover { background: rgba(249,211,196,.12); }
.cd-hero-media { position: relative; border-radius: 18px; box-shadow: 0 20px 50px rgba(20,6,50,.45); }
.cd-hero-media img { display: block; width: 100%; aspect-ratio: 5 / 4; object-fit: cover; border-radius: 18px; }
.cd-placement-badge { position: absolute; right: 20px; bottom: -24px; background: var(--cream); border-radius: 14px; padding: 12px 18px; display: flex; align-items: center; gap: 10px; box-shadow: 0 12px 30px rgba(20,6,50,.3); }
.cd-placement-check { width: 34px; height: 34px; border-radius: 50%; background: var(--lime); color: var(--deep); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.cd-placement-text { display: flex; flex-direction: column; line-height: 1.25; }
.cd-placement-value { font-weight: 800; font-size: 1.05rem; color: var(--ink); }
.cd-placement-label { font-size: .78rem; color: var(--muted); white-space: nowrap; }
.cd-hero-pills { max-width: 1280px; margin: 44px auto 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid rgba(249,211,196,.25); }
.cd-pill { display: flex; flex-direction: column; gap: 3px; padding: 26px clamp(1rem, 3vw, 1.75rem); border-right: 1px solid rgba(249,211,196,.25); min-width: 0; }
.cd-pill:last-child { border-right: none; }
.cd-pill-value { font-size: clamp(1.05rem, 2vw, 1.3rem); font-weight: 800; color: #fff; overflow-wrap: break-word; }
.cd-pill-label { font-size: .85rem; color: var(--peach); }

/* ---------- highlight bar (ticker) ---------- */
.cd-bar { background: #D5F5E1; color: #00543A; padding: 22px 0; border-bottom: 1px solid #B5DBC8; box-shadow: 0 10px 24px rgba(0,84,58,.12); position: relative; z-index: 1; overflow: hidden; }
.cd-bar-viewport { overflow: hidden; -webkit-mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); }
.cd-bar-track { display: flex; width: max-content; animation: cd-ticker 32s linear infinite; }
.cd-bar:hover .cd-bar-track { animation-play-state: paused; }
@keyframes cd-ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.cd-bar-item { display: flex; align-items: center; gap: 12px; margin-right: clamp(40px, 6vw, 80px); flex-shrink: 0; }
.cd-bar-icon { width: 48px; height: 48px; border-radius: 50%; background: #00543A; color: #D5F5E1; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.cd-bar-icon svg { width: 24px; height: 24px; }
.cd-bar-text { display: flex; flex-direction: column; line-height: 1.15; white-space: nowrap; }
.cd-bar-text strong { font-size: clamp(1.05rem, 1.5vw, 1.35rem); font-weight: 800; color: #00543A; }
.cd-bar-text > span { font-size: .85rem; font-weight: 500; color: #3F7D63; }
@media (max-width: 640px) {
  .cd-bar { padding: 16px 0; }
  .cd-bar-track { animation-duration: 24s; }
  .cd-bar-icon { width: 40px; height: 40px; }
  .cd-bar-icon svg { width: 20px; height: 20px; }
  .cd-bar-text strong { font-size: 1.05rem; }
  .cd-bar-text > span { font-size: .78rem; }
}
@media (prefers-reduced-motion: reduce) {
  .cd-bar-track { animation: none; width: auto; flex-wrap: wrap; justify-content: center; gap: 18px 0; padding: 0 1rem; }
  .cd-bar-item[aria-hidden="true"] { display: none; }
}

/* ---------- shared ---------- */
.cd-section { max-width: 1100px; margin: 0 auto; padding: clamp(2.5rem, 5vw, 4rem) clamp(1rem, 5vw, 1.5rem); }
.cd-roles-section { max-width: 1200px; position: relative; isolation: isolate; background: #4B1A96; box-shadow: 0 0 0 100vmax #4B1A96; clip-path: inset(0 -100vmax); }
.cd-roles-section::before { content: ""; position: absolute; z-index: -1; top: -90px; left: -150px; width: 480px; height: 480px; border-radius: 50%; background: #5C2AA8; }
.cd-roles-section::after { content: ""; position: absolute; z-index: -1; bottom: -120px; right: -160px; width: 440px; height: 440px; border-radius: 50%; background: #5C2AA8; }
.cd-roles-section .cd-heading { color: #FBCDBD; }
.cd-roles-section .cd-heading span { color: #fff; }
.cd-roles-section .cd-sub { color: #FBCDBD; }
.cd-heading { margin: 0 0 8px; text-align: center; font-size: clamp(1.4rem, 3.2vw, 2.1rem); font-weight: 800; letter-spacing: -.01em; line-height: 1.25; color: var(--ink); }
.cd-heading span { color: var(--purple); }
.cd-heading-icon { display: inline-flex; vertical-align: middle; margin-right: 8px; }
.cd-sub { text-align: center; max-width: 560px; margin: 0 auto 28px; color: var(--muted); }

/* ---------- stats ---------- */
.cd-stats-grid { display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; }
.cd-stat-card { flex: 1 1 220px; max-width: 280px; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 8px; padding: 26px 20px; border-radius: 16px; background: #D5F5E1; border: 1.5px solid #B5DBC8; transition: border-color .2s, box-shadow .2s, transform .2s; }
.cd-stat-card:hover { border-color: #00543A; box-shadow: 0 10px 24px rgba(0,84,58,.22); transform: translateY(-2px); }
.cd-stat-icon { width: 48px; height: 48px; border-radius: 50%; display: flex; align-items: center; justify-content: center; }
.cd-stat-value { font-size: clamp(1.4rem, 3vw, 1.6rem); font-weight: 800; color: #00543A; }
.cd-stat-label { font-size: .8rem; color: #3F7D63; text-transform: uppercase; letter-spacing: .04em; }

/* ---------- who should join ---------- */
.cd-who { background: radial-gradient(circle at 8% 0%, #fde9dc, transparent 42%), radial-gradient(circle at 96% 100%, #f1e6ff, transparent 45%), #fffaf6; padding: clamp(2.5rem, 6vw, 4.5rem) clamp(1rem, 4vw, 2rem); overflow: hidden; }
.cd-who-title { margin: 0; text-align: center; font-size: clamp(1.7rem, 4.2vw, 3rem); font-weight: 800; line-height: 1.15; letter-spacing: -.02em; color: #1b0f3a; }
.cd-who-title span { display: block; background: linear-gradient(90deg, #5b21b6, #c026d3 55%, #ef4444); -webkit-background-clip: text; background-clip: text; color: transparent; overflow-wrap: break-word; }
.cd-who-sub { text-align: center; margin: 12px 0 0; color: var(--muted); }
.cd-who-grid { position: relative; --gap: clamp(32px, 4.5vw, 64px); --link: calc(var(--gap) + 3px); max-width: 1240px; margin: clamp(2rem, 4vw, 3rem) auto 0; display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); gap: var(--gap); align-items: center; }
.cd-who-col { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 20px; }
.cd-who-card { position: relative; display: flex; align-items: center; gap: 14px; min-height: 100px; padding: 14px 18px; border-radius: 999px; background: #fff; border: 2px solid var(--a); box-shadow: 0 14px 30px -14px var(--a); transition: transform .2s, box-shadow .2s; }
.cd-who-card:hover { transform: translateY(-4px); box-shadow: 0 20px 36px -14px var(--a); }
/* connectors drawn by the SVG overlay */
.cd-who-links { position: absolute; top: 0; left: 0; pointer-events: none; z-index: 1; overflow: visible; }
.cd-who-icon { width: 58px; height: 58px; border-radius: 18px; background: var(--soft); color: var(--a); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.cd-who-num { width: 48px; height: 48px; border-radius: 50%; background: var(--a); color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 1.1rem; flex-shrink: 0; box-shadow: 0 8px 16px -6px var(--a); }
.cd-who-text { flex: 1; min-width: 0; font-weight: 600; font-size: .98rem; line-height: 1.4; color: #24104d; }
.cd-who-center { position: relative; display: grid; place-items: center; margin: 0 16px; }
.cd-who-center::before { content: ""; position: absolute; inset: -14px; border: 2px dashed #a78bfa; border-radius: 50%; }
.cd-who-photo { width: clamp(240px, 26vw, 340px); aspect-ratio: 1; border-radius: 50%; overflow: hidden; background: radial-gradient(circle at 50% 35%, #e9d5ff, #f6edff 65%, #fff); box-shadow: 0 24px 50px -18px rgba(91,33,182,.5); }
.cd-who-photo img { display: block; width: 100%; height: 100%; object-fit: cover; }
@media (max-width: 1000px) {
  .cd-who-grid { grid-template-columns: minmax(0, 1fr); max-width: 560px; gap: 20px; }
  .cd-who-center { order: -1; margin: 14px auto 18px; }
  .cd-who-photo { width: min(70vw, 280px); }
  .cd-who-card.left .cd-who-num { order: -1; }
  .cd-who-links { display: none; }
}
@media (max-width: 480px) {
  .cd-who-card { min-height: 0; padding: 12px 14px; border-radius: 26px; gap: 12px; }
  .cd-who-icon { width: 48px; height: 48px; border-radius: 14px; }
  .cd-who-num { width: 40px; height: 40px; font-size: 1rem; }
  .cd-who-text { font-size: .9rem; }
}

/* ---------- learning path ---------- */
.cd-lp-image { max-width: 1000px; margin: 0 auto; }
.cd-lp-image img { display: block; width: 100%; height: auto; }
.cd-lp { background: #fff; padding: clamp(2.5rem, 6vw, 4.5rem) clamp(1rem, 4vw, 2rem); overflow: hidden; }
.cd-lp-banner { max-width: 900px; margin: 0 auto 36px; border-radius: 20px; overflow: hidden; box-shadow: 0 24px 50px -20px rgba(75,26,154,.4); }
.cd-lp-banner img { display: block; width: 100%; height: auto; }
.cd-lp-list { position: relative; list-style: none; margin: 0 auto; padding: 0; max-width: 1100px; display: flex; flex-direction: column; gap: 26px; }
.cd-lp-list::before { content: ""; position: absolute; top: 10px; bottom: 10px; left: 50%; width: 0; border-left: 3px dashed #b9a6ee; transform: translateX(-50%); }
.cd-lp-item { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) 68px minmax(0, 1fr); align-items: center; }
.cd-lp-node { grid-column: 2; grid-row: 1; justify-self: center; z-index: 1; width: 56px; height: 56px; border-radius: 50%; background: var(--c); color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 1.15rem; border: 4px solid #fff; box-shadow: 0 0 0 3px var(--c), 0 10px 22px -6px var(--c); }
.cd-lp-card { grid-row: 1; background: #fff; border-radius: 18px; border: 1.5px solid var(--c); overflow: hidden; box-shadow: 0 16px 34px -18px var(--c); transition: transform .2s, box-shadow .2s; }
.cd-lp-card:hover { transform: translateY(-4px); box-shadow: 0 24px 40px -18px var(--c); }
.cd-lp-item.left .cd-lp-card { grid-column: 1; margin-right: 8px; }
.cd-lp-item.right .cd-lp-card { grid-column: 3; margin-left: 8px; }
.cd-lp-head { display: flex; align-items: center; gap: 12px; padding: 14px 16px; background: var(--c); color: #fff; }
.cd-lp-head h3 { flex: 1; min-width: 0; margin: 0; font-size: 1.02rem; font-weight: 800; line-height: 1.3; }
.cd-lp-thumb { width: 46px; height: 46px; border-radius: 12px; background: rgba(255,255,255,.2); display: flex; align-items: center; justify-content: center; flex-shrink: 0; overflow: hidden; }
.cd-lp-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
.cd-lp-weeks { display: inline-flex; align-items: center; gap: 5px; flex-shrink: 0; padding: 5px 10px; border-radius: 999px; background: rgba(255,255,255,.22); font-size: .74rem; font-weight: 700; white-space: nowrap; }
.cd-lp-points { list-style: none; margin: 0; padding: 16px 18px 6px; display: grid; gap: 8px; }
.cd-lp-points li { position: relative; padding-left: 26px; font-size: .9rem; line-height: 1.45; color: #3a2d57; }
.cd-lp-points li::before { content: "\\2713"; position: absolute; left: 0; top: 1px; width: 18px; height: 18px; border-radius: 50%; background: var(--soft); color: var(--c); display: flex; align-items: center; justify-content: center; font-size: .65rem; font-weight: 800; }
.cd-lp-outcome { margin: 10px 18px 16px; padding: 10px 12px; border-radius: 10px; background: var(--soft); color: #2a1d4a; font-size: .84rem; font-weight: 600; line-height: 1.45; }
.cd-lp-end { max-width: 1100px; margin: 34px auto 0; text-align: center; font-weight: 700; color: var(--muted); }
.cd-lp-end span { display: inline-block; margin-right: 8px; padding: 6px 14px; border-radius: 999px; background: var(--lime); color: var(--deep); font-weight: 800; }
@media (max-width: 800px) {
  .cd-lp-list::before { left: 27px; transform: none; }
  .cd-lp-item { grid-template-columns: 56px minmax(0, 1fr); gap: 0 14px; align-items: start; }
  .cd-lp-node { grid-column: 1; width: 52px; height: 52px; font-size: 1.05rem; }
  .cd-lp-item.left .cd-lp-card, .cd-lp-item.right .cd-lp-card { grid-column: 2; margin: 0; }
  .cd-lp-head { flex-wrap: wrap; }
  .cd-lp-weeks { margin-left: 58px; }
}
@media (max-width: 480px) {
  .cd-lp-head h3 { font-size: .95rem; }
  .cd-lp-points { padding: 14px 14px 4px; }
  .cd-lp-outcome { margin: 8px 14px 14px; }
}

/* ---------- alumni ticker ---------- */
.cd-alumni { background: #fff; padding: clamp(2.5rem, 5vw, 4rem) 0; text-align: center; overflow: hidden; }
.cd-alumni h2 { margin: 0 0 28px; padding: 0 1rem; font-size: clamp(1.4rem, 3.2vw, 2.1rem); font-weight: 800; letter-spacing: -.01em; line-height: 1.25; color: #033a6b; }
.cd-alumni h2 span { color: #1b5fc4; }
.cd-alumni-viewport { overflow: hidden; -webkit-mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); }
.cd-alumni-track { display: flex; width: max-content; animation: cd-alumni-scroll 48s linear infinite; }
.cd-alumni:hover .cd-alumni-track { animation-play-state: paused; }
@keyframes cd-alumni-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.cd-alumni-item { display: flex; align-items: center; gap: 12px; margin-right: 20px; padding: 14px 26px 14px 16px; flex-shrink: 0; background: #e8f4ff; border: 1.5px solid #c8d8e8; border-radius: 14px; transition: border-color .2s; }
.cd-alumni-item:hover { border-color: #033a6b; }
.cd-alumni-item img { width: 38px; height: 38px; object-fit: contain; border-radius: 8px; flex-shrink: 0; }
.cd-alumni-item span { font-weight: 700; font-size: 1rem; color: #033a6b; white-space: nowrap; }
@media (prefers-reduced-motion: reduce) {
  .cd-alumni-track { animation: none; width: auto; flex-wrap: wrap; justify-content: center; gap: 14px; padding: 0 1rem; }
  .cd-alumni-item { margin-right: 0; }
  .cd-alumni-item[aria-hidden="true"] { display: none; }
}

/* ---------- placement path ---------- */
.cd-path { background: #fff; padding: clamp(2.5rem, 5vw, 4rem) clamp(1rem, 4vw, 2rem); }
.cd-path-frame { max-width: 1200px; margin: 0 auto; background: #fff; }
.cd-path-frame img { display: block; width: 100%; height: auto; }
@media (max-width: 640px) {
  .cd-path { padding-left: .5rem; padding-right: .5rem; }
  .cd-path .cd-sub { padding: 0 .5rem; }
}

/* ---------- course fees ---------- */
.cd-fees { background: #fff; padding: clamp(2.5rem, 5vw, 4rem) clamp(1rem, 4vw, 2rem); }
.cd-fees-grid { max-width: 880px; margin: 0 auto; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; align-items: stretch; }
.cd-fee-card { position: relative; display: flex; flex-direction: column; padding: 32px 28px 28px; border: 1px solid var(--line); border-radius: 20px; background: #fff; overflow: hidden; box-shadow: 0 10px 28px -16px rgba(75,26,154,.25); transition: transform .2s, box-shadow .2s; }
.cd-fee-card:hover { transform: translateY(-4px); box-shadow: 0 18px 36px -16px rgba(75,26,154,.35); }
.cd-fee-card.is-popular { border-color: var(--purple); background: linear-gradient(135deg, #fff 45%, #f3eefc); }
.cd-fee-ribbon { position: absolute; top: 24px; right: -46px; width: 170px; padding: 6px 0; text-align: center; transform: rotate(45deg); background: var(--lime); color: var(--deep); font-weight: 800; font-size: .76rem; letter-spacing: .05em; text-transform: uppercase; }
.cd-fee-icon { width: 56px; height: 56px; border-radius: 50%; border: 1px solid var(--line); background: #fff; color: var(--purple); display: flex; align-items: center; justify-content: center; font-size: 1.5rem; font-weight: 700; }
.cd-fee-name { margin: 18px 0 0; font-size: 1.15rem; font-weight: 600; color: var(--purple); }
.cd-fee-price { margin: 12px 0 0; font-size: clamp(1.7rem, 3.4vw, 2.2rem); font-weight: 800; line-height: 1.15; color: var(--ink); }
.cd-fee-price small { margin-left: 8px; font-size: .95rem; font-weight: 600; color: var(--muted); }
.cd-fee-list { list-style: none; margin: 18px 0 28px; padding: 0; display: flex; flex-direction: column; gap: 10px; flex: 1; }
.cd-fee-list li { position: relative; padding-left: 28px; font-size: .95rem; line-height: 1.5; color: #46395f; }
.cd-fee-list li::before { content: "\\2713"; position: absolute; left: 0; top: 1px; width: 20px; height: 20px; border-radius: 50%; background: var(--lime); color: var(--deep); display: flex; align-items: center; justify-content: center; font-size: .7rem; font-weight: 800; }
.cd-fee-btn { padding: 14px 20px; border-radius: 12px; border: 2px solid var(--purple); background: #fff; color: var(--purple); font-family: inherit; font-weight: 700; font-size: 1rem; cursor: pointer; transition: background .15s, color .15s, transform .15s; }
.cd-fee-btn:hover { background: var(--purple); color: #fff; transform: translateY(-2px); }
.cd-fee-btn-filled { background: var(--purple); color: #fff; }
.cd-fee-btn-filled:hover { background: var(--deep); border-color: var(--deep); }
@media (max-width: 700px) {
  .cd-fees-grid { grid-template-columns: minmax(0, 1fr); max-width: 460px; }
}

/* ---------- pay modal ---------- */
.cd-pay-overlay { position: fixed; inset: 0; z-index: 1000; background: rgba(20,6,50,.6); display: flex; align-items: center; justify-content: center; padding: 16px; }
.cd-pay-modal { width: 100%; max-width: 400px; background: #fff; border-radius: 18px; padding: 28px 24px; display: flex; flex-direction: column; gap: 12px; box-shadow: 0 30px 60px -12px rgba(20,6,50,.5); }
.cd-pay-modal h3 { margin: 0; font-size: 1.3rem; color: var(--purple); }
.cd-pay-modal p { margin: 0 0 6px; color: var(--muted); }
.cd-pay-modal input { padding: 13px 14px; border: 1.5px solid var(--line); border-radius: 10px; font: inherit; }
.cd-pay-modal input:focus { outline: none; border-color: var(--purple); }
.cd-pay-cancel { background: none; border: none; color: var(--muted); font: inherit; cursor: pointer; padding: 6px; }

/* ---------- career roles (flip cards) ---------- */
.cd-roles-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
.cd-role-card { perspective: 1200px; height: 220px; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.cd-role-card-inner { position: relative; width: 100%; height: 100%; transition: transform .6s cubic-bezier(.4,.2,.2,1); transform-style: preserve-3d; }
@media (hover: hover) and (pointer: fine) { .cd-role-card:hover .cd-role-card-inner { transform: rotateY(180deg); } }
.cd-role-card.is-flipped .cd-role-card-inner { transform: rotateY(180deg); }
.cd-role-face { position: absolute; inset: 0; backface-visibility: hidden; -webkit-backface-visibility: hidden; border-radius: 16px; padding: 28px 22px; display: flex; overflow: hidden; }
.cd-role-front { flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: 14px; border: 1px solid #F3D7CB; background: #fff; box-shadow: 0 14px 30px rgba(20,6,50,.3); }
.cd-role-icon { width: 60px; height: 60px; border-radius: 50%; background: linear-gradient(135deg, #4B1A96, #2A0F55); color: #FBCDBD; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.cd-role-title { font-weight: 700; font-size: 1.02rem; line-height: 1.35; color: #2A0F55; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.cd-role-pay { display: inline-block; max-width: 100%; padding: 8px 18px; border-radius: 999px; background: #FFF1EA; color: #4B1A96; font-weight: 700; font-size: .8rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.cd-role-back { transform: rotateY(180deg); flex-direction: column; justify-content: center; align-items: center; text-align: center; gap: 12px; background: linear-gradient(135deg, #7A4CC8, #2A0F55); border: 2px solid #FBCDBD; }
.cd-role-back-title { font-weight: 700; font-size: 1.05rem; line-height: 1.35; color: #FBCDBD; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.cd-role-back-divider { width: 40px; height: 2px; border-radius: 2px; background: rgba(251,205,189,.6); flex-shrink: 0; }
.cd-role-back-desc { margin: 0; font-size: .86rem; line-height: 1.6; color: #fff; display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden; }

/* ---------- curriculum (accordion) ---------- */
.cd-cur { max-width: 1100px; position: relative; isolation: isolate; background: #D5F5E1; box-shadow: 0 0 0 100vmax #D5F5E1; clip-path: inset(0 -100vmax); }
.cd-cur::before { content: ""; position: absolute; z-index: -1; top: -90px; left: -150px; width: 480px; height: 480px; border-radius: 50%; background: #B5DBC8; }
.cd-cur::after { content: ""; position: absolute; z-index: -1; bottom: -120px; right: -160px; width: 440px; height: 440px; border-radius: 50%; background: #B5DBC8; }
.cd-cur-title { margin: 0 0 8px; font-size: clamp(1.6rem, 3.6vw, 2.4rem); font-weight: 800; line-height: 1.2; letter-spacing: -.01em; color: var(--ink); }
.cd-cur-title { color: #00543A; }
.cd-cur-title span { color: #0A6B48; }
.cd-cur .cd-sub { text-align: left; margin: 0 0 28px; max-width: 640px; color: #00543A; }
.cd-cur-list { list-style: none; margin: 0; padding: 24px 24px 24px 46px; background: rgba(255,255,255,.5); border-radius: 20px; display: flex; flex-direction: column; gap: 16px; }
.cd-cur-item { position: relative; }
.cd-cur-dot { position: absolute; left: -27px; top: 31px; width: 10px; height: 10px; border-radius: 50%; background: #00543A; }
.cd-cur-item:not(:last-child)::before { content: ""; position: absolute; left: -22.5px; top: 41px; bottom: -41px; border-left: 1.5px dashed #7fb89d; }
.cd-cur-card { background: #fff; border-radius: 14px; border: 1.5px solid #B5DBC8; box-shadow: 0 8px 22px -12px rgba(0,84,58,.25); transition: box-shadow .2s; }
.cd-cur-item.is-open .cd-cur-card { border-color: #00543A; box-shadow: 0 14px 30px -14px rgba(0,84,58,.4); }
.cd-cur-head { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 22px 24px; background: none; border: none; text-align: left; font: inherit; color: #00543A; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.cd-cur-head-text { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.cd-cur-name { font-size: clamp(1.05rem, 2vw, 1.35rem); font-weight: 700; line-height: 1.3; overflow-wrap: break-word; }
.cd-cur-meta { display: flex; align-items: center; font-size: .9rem; color: #3F7D63; }
.cd-cur-sep { width: 4px; height: 4px; border-radius: 50%; background: #7fb89d; margin: 0 10px; }
.cd-cur-chev { flex-shrink: 0; width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: #D5F5E1; color: #00543A; transition: transform .25s, background .2s, color .2s; }
.cd-cur-item.is-open .cd-cur-chev { transform: rotate(180deg); background: #D5F5E1; color: #00543A; }
.cd-cur-item.is-open .cd-cur-head { background: linear-gradient(90deg, #00543A, #0A6B48); color: #fff; border-radius: 12.5px 12.5px 0 0; }
.cd-cur-item.is-open .cd-cur-meta { color: #D5F5E1; }
.cd-cur-item.is-open .cd-cur-sep { background: #D5F5E1; }
.cd-cur-body { margin: 0 24px; padding: 20px 0 26px; border-top: none; }
.cd-cur-summary { margin: 0 0 22px; font-size: 1.02rem; line-height: 1.6; color: #00543A; }
.cd-cur-cols { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); gap: 32px; align-items: start; }
.cd-cur-cols.single { grid-template-columns: minmax(0, 1fr); }
.cd-cur-cols h4 { margin: 0 0 14px; font-size: 1.05rem; font-weight: 700; color: #00543A; }
.cd-cur-topics { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 12px; }
.cd-cur-topics li { display: flex; align-items: flex-start; gap: 10px; font-size: .98rem; line-height: 1.45; color: #00543A; }
.cd-cur-topics svg { flex-shrink: 0; margin-top: 1px; color: #0A6B48; }
.cd-cur-chips { display: flex; flex-wrap: wrap; gap: 10px; }
.cd-cur-tracks { display: flex; flex-wrap: wrap; gap: 12px; margin: 0 0 18px; }
.cd-cur-track-card { flex: 1 1 220px; display: flex; flex-direction: column; gap: 2px; padding: 12px 16px; border-radius: 12px; background: #fff; border: 1.5px solid var(--t); border-left-width: 6px; }
.cd-cur-track-card strong { font-size: .95rem; color: var(--t); }
.cd-cur-track-card span { font-size: .82rem; color: #3F7D63; }
.cd-cur-track { padding: 3px 10px; border-radius: 999px; background: #fff; color: var(--t); border: 1px solid var(--t); font-size: .74rem; font-weight: 700; white-space: nowrap; }
.cd-cur-chip { padding: 10px 14px; border-radius: 10px; background: #D5F5E1; border: 1px solid #B5DBC8; color: #00543A; font-size: .88rem; line-height: 1.3; }
@media (max-width: 800px) {
  .cd-cur-cols { grid-template-columns: minmax(0, 1fr); gap: 24px; }
}
@media (max-width: 480px) {
  .cd-cur-list { padding: 14px 12px 14px 32px; gap: 12px; border-radius: 16px; }
  .cd-cur-dot { left: -21px; top: 27px; width: 8px; height: 8px; }
  .cd-cur-item:not(:last-child)::before { left: -17.5px; top: 35px; bottom: -35px; }
  .cd-cur-head { padding: 16px 14px; }
  .cd-cur-body { margin: 0 14px; }
}

/* ---------- mentorship ---------- */
.cd-mentorship { background: linear-gradient(135deg, var(--deep), var(--purple)); padding: clamp(3rem, 7vw, 5rem) clamp(1.25rem, 6vw, 4rem); }
.cd-mentorship-inner { max-width: 900px; margin: 0 auto; text-align: center; }
.cd-mentorship h2 { margin: 0 0 20px; font-size: clamp(1.5rem, 4vw, 2.5rem); font-weight: 800; line-height: 1.25; color: var(--peach); overflow-wrap: break-word; }
.cd-mentorship h2 span { color: var(--lime); }
.cd-mentorship p { margin: 0; font-size: clamp(.98rem, 1.6vw, 1.1rem); line-height: 1.75; color: var(--peach); opacity: .95; }

/* ---------- FAQ ---------- */
.cd-faq-section { background: var(--cream); padding: clamp(2.5rem, 5vw, 4rem) clamp(1rem, 5vw, 1.5rem); }
.cd-faq-head { max-width: 1100px; margin: 0 auto; text-align: center; }
.cd-faq-eyebrow { display: inline-flex; align-items: center; gap: 7px; margin-bottom: 14px; padding: 7px 16px; border-radius: 999px; background: var(--lime); color: var(--deep); font-weight: 700; font-size: .78rem; letter-spacing: .03em; text-transform: uppercase; }
.cd-faq-layout { max-width: 1240px; margin: 0 auto; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 36px; align-items: start; }
.cd-faq-list { display: flex; flex-direction: column; gap: 12px; min-width: 0; }
.cd-faq-item { border: 1px solid var(--line); border-radius: 14px; background: #fff; overflow: hidden; transition: box-shadow .2s, border-color .2s; }
.cd-faq-item:hover { box-shadow: 0 10px 22px rgba(75,26,154,.08); }
.cd-faq-item.is-open { border-color: var(--purple); box-shadow: 0 16px 32px rgba(75,26,154,.14); }
.cd-faq-question { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 17px 20px; background: none; border: none; text-align: left; font: inherit; font-weight: 600; line-height: 1.4; color: var(--ink); cursor: pointer; }
.cd-faq-question.active { color: var(--purple); }
.cd-faq-question { -webkit-tap-highlight-color: transparent; }
.cd-faq-question > span:first-child { flex: 1; min-width: 0; overflow-wrap: break-word; }
.cd-faq-icon { flex-shrink: 0; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: var(--tint); color: var(--purple); transition: transform .25s, background .2s, color .2s; }
.cd-faq-icon.active { background: var(--lime); color: var(--deep); transform: rotate(180deg); }
.cd-faq-answer { margin: 0; padding: 0 20px 18px; color: var(--muted); line-height: 1.65; font-size: .92rem; }
.cd-faq-media-wrap { position: sticky; top: 110px; height: min(700px, calc(100vh - 140px)); min-height: 540px; }
.cd-faq-media { position: relative; height: 100%; border-radius: 20px; overflow: hidden; box-shadow: 0 30px 60px -12px rgba(20,6,50,.4); }
.cd-faq-media-img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: center 15%; }
.cd-faq-media-overlay { position: absolute; inset: auto 0 0 0; padding: 56px 28px 26px; background: linear-gradient(180deg, transparent 0%, rgba(32,8,76,.6) 55%, rgba(32,8,76,.92) 100%); }
.cd-faq-media-overlay h3 { margin: 0 0 10px; font-size: clamp(1.3rem, 3vw, 1.6rem); font-weight: 800; color: var(--lime); }
.cd-faq-media-overlay p { margin: 0 0 22px; font-size: .92rem; line-height: 1.6; color: var(--peach); max-width: 320px; }
.cd-faq-callback-btn { display: inline-flex; align-items: center; gap: 9px; padding: 14px 24px; border-radius: 999px; border: none; background: var(--lime); color: var(--deep); font-family: inherit; font-weight: 800; font-size: .95rem; cursor: pointer; box-shadow: 0 12px 24px -6px rgba(0,0,0,.4); transition: transform .15s, background .15s; }
.cd-faq-callback-btn:hover { transform: translateY(-2px); background: var(--lime-dark); }

/* ---------- responsive ---------- */

/* small laptops */
@media (max-width: 1100px) {
  .cd-roles-grid { gap: 16px; }
  .cd-curriculum { grid-template-columns: minmax(0, 260px) minmax(0, 1fr); }
}

/* tablets */
@media (max-width: 900px) {
  .cd-hero-inner { grid-template-columns: minmax(0, 1fr); }
  .cd-hero-media { order: -1; margin-bottom: 32px; max-width: 640px; width: 100%; margin-inline: auto; }
  .cd-hero-copy { text-align: left; }
  .cd-hero-pills { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .cd-pill:nth-child(2) { border-right: none; }
  .cd-pill:nth-child(-n+2) { border-bottom: 1px solid rgba(249,211,196,.25); }
  .cd-eligibility-inner { grid-template-columns: minmax(0, 1fr); }
  .cd-eligibility-media { max-width: 360px; width: 100%; margin: 0 auto; }
  .cd-eligibility-media-frame img { aspect-ratio: 4 / 3.4; }
  .cd-roles-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .cd-role-card { height: 210px; }

  /* module list becomes a swipeable row of chips */
  .cd-curriculum { grid-template-columns: minmax(0, 1fr); }
  .cd-curriculum-list { flex-direction: row; overflow-x: auto; gap: 8px; padding-bottom: 8px; scroll-snap-type: x proximity; -webkit-overflow-scrolling: touch; }
  .cd-curriculum-item { flex: 0 0 auto; max-width: 260px; scroll-snap-align: start; }
  .cd-module-name { white-space: normal; }
  .cd-curriculum-detail { position: static; }

  /* FAQ image stays, but shorter and below the questions */
  .cd-faq-layout { grid-template-columns: minmax(0, 1fr); gap: 24px; }
  .cd-faq-media-wrap { position: static; height: 480px; min-height: 0; max-width: 640px; width: 100%; margin: 0 auto; }
  .cd-faq-media-img { object-position: center 20%; }
}

/* large phones */
@media (max-width: 640px) {
  .cd-stat-card { flex: 1 1 45%; max-width: none; padding: 22px 14px; }
  .cd-roles-grid { grid-template-columns: minmax(0, 1fr); }
  .cd-role-card { height: 200px; }
  .cd-faq-media-wrap { height: 440px; }
  .cd-faq-media-overlay { padding: 80px 20px 22px; }
}

/* phones */
@media (max-width: 480px) {
  .cd-hero { padding-top: 2rem; }
  .cd-btn { width: 100%; }
  .cd-hero-actions { flex-direction: column; gap: 12px; margin-top: 26px; }
  .cd-hero-pills { grid-template-columns: minmax(0, 1fr); margin-top: 36px; }
  .cd-pill { border-right: none !important; border-bottom: 1px solid rgba(249,211,196,.25); padding: 18px 4px; }
  .cd-pill:last-child { border-bottom: none; }
  .cd-stat-card { flex: 1 1 100%; }
  .cd-eligibility-list li { padding: 12px 14px; font-size: .88rem; gap: 12px; }
  .cd-eligibility-icon { width: 34px; height: 34px; }
  .cd-alumni-item { margin-right: 14px; padding: 10px 18px 10px 12px; }
  .cd-alumni-item span { font-size: .9rem; }
  .cd-role-back-desc { font-size: .82rem; }
  .cd-placement-badge { right: 12px; bottom: -20px; padding: 10px 14px; }
  .cd-placement-value { font-size: .95rem; }
  .cd-placement-label { font-size: .72rem; }
  .cd-curriculum-item { max-width: 220px; padding: 12px 14px; font-size: .9rem; }
  .cd-curriculum-detail { padding: 20px; }
  .cd-faq-list { gap: 10px; }
  .cd-faq-item { border-radius: 12px; }
  .cd-faq-question { padding: 14px; font-size: .93rem; gap: 10px; }
  .cd-faq-icon { width: 26px; height: 26px; }
  .cd-faq-answer { padding: 0 14px 15px; font-size: .88rem; }
  .cd-faq-media-wrap { height: 420px; }
  .cd-faq-callback-btn { width: 100%; justify-content: center; }
}

/* very small phones */
@media (max-width: 360px) {
  .cd-hero { padding-left: 1rem; padding-right: 1rem; }
  .cd-hero h1 { font-size: 1.7rem; }
  .cd-placement-label { white-space: normal; }
  .cd-role-pay { font-size: .74rem; padding: 7px 12px; }
  .cd-faq-media-wrap { height: 400px; }
  .cd-faq-media-overlay h3 { font-size: 1.15rem; }
  .cd-faq-media-overlay p { font-size: .86rem; margin-bottom: 16px; }
}

@media (prefers-reduced-motion: reduce) {
  .cd *, .cd *::before, .cd *::after { transition: none !important; }
}

/* ---------- premium bubbles ---------- */
.cd-bubbles { position: absolute; inset: 0; z-index: -1; overflow: hidden; pointer-events: none; }
.cd-bubbles i { position: absolute; display: block; aspect-ratio: 1; border-radius: 50%; will-change: transform; animation: cd-float 10s ease-in-out infinite; }
@keyframes cd-float {
  0%, 100% { transform: translate3d(0, 0, 0); }
  50% { transform: translate3d(10px, -24px, 0); }
}

/* 1. big glossy sphere, top left */
.cd-bubbles i:nth-child(1) {
  width: clamp(190px, 24vw, 340px); left: -5%; top: 10%; opacity: .9; animation-duration: 12s;
  background:
    radial-gradient(circle at 30% 24%, rgba(255,255,255,.55) 0, rgba(255,255,255,0) 20%),
    radial-gradient(circle at 35% 30%, #b39dff 0%, #6b3fe6 38%, #2b1190 76%, #1a0b52 100%);
  box-shadow: inset -20px -28px 50px rgba(15,4,60,.7), inset 10px 14px 30px rgba(255,255,255,.18), 0 40px 80px -30px rgba(10,2,40,.85), 0 0 100px rgba(124,77,255,.35);
}
/* 2. frosted glass bubble, top centre */
.cd-bubbles i:nth-child(2) {
  width: clamp(90px, 10vw, 150px); left: 40%; top: 4%; animation-duration: 9s; animation-delay: -3s;
  background:
    radial-gradient(circle at 30% 24%, rgba(255,255,255,.6) 0, rgba(255,255,255,0) 26%),
    radial-gradient(circle at 50% 50%, rgba(255,255,255,.02) 55%, rgba(185,164,255,.38) 100%);
  border: 1px solid rgba(255,255,255,.3);
  box-shadow: inset 0 0 30px rgba(185,164,255,.4), 0 0 44px rgba(124,77,255,.35);
  backdrop-filter: blur(2px);
}
/* 3. small lime orb */
.cd-bubbles i:nth-child(3) {
  width: clamp(30px, 3.4vw, 54px); left: 3%; bottom: 26%; animation-duration: 7s; animation-delay: -2s;
  background: radial-gradient(circle at 32% 28%, #fbffd0 0%, #e3ff4d 45%, #a8cf00 100%);
  box-shadow: inset -4px -6px 10px rgba(80,110,0,.5), 0 0 28px rgba(227,255,77,.6), 0 0 70px rgba(227,255,77,.3);
}
/* 4. medium sphere, bottom left */
.cd-bubbles i:nth-child(4) {
  width: clamp(130px, 15vw, 230px); left: -3%; bottom: 4%; opacity: .85; animation-duration: 13s; animation-delay: -5s;
  background:
    radial-gradient(circle at 32% 26%, rgba(255,255,255,.4) 0, rgba(255,255,255,0) 22%),
    radial-gradient(circle at 36% 30%, #9a7dff 0%, #5b2fc0 42%, #230f70 85%);
  box-shadow: inset -14px -18px 36px rgba(15,4,60,.65), 0 30px 60px -24px rgba(10,2,40,.8), 0 0 70px rgba(124,77,255,.28);
}
/* 5. large glass bubble, behind the form */
.cd-bubbles i:nth-child(5) {
  width: clamp(170px, 19vw, 280px); right: -4%; top: 6%; animation-duration: 14s; animation-delay: -4s;
  background:
    radial-gradient(circle at 30% 24%, rgba(255,255,255,.5) 0, rgba(255,255,255,0) 24%),
    radial-gradient(circle at 50% 50%, rgba(255,255,255,.02) 55%, rgba(167,139,250,.35) 100%);
  border: 1px solid rgba(255,255,255,.22);
  box-shadow: inset 0 0 50px rgba(167,139,250,.35), 0 0 80px rgba(124,77,255,.3);
}
/* 6. small sphere, bottom right */
.cd-bubbles i:nth-child(6) {
  width: clamp(70px, 8vw, 120px); right: 6%; bottom: 18%; opacity: .9; animation-duration: 8s; animation-delay: -1s;
  background:
    radial-gradient(circle at 32% 26%, rgba(255,255,255,.5) 0, rgba(255,255,255,0) 22%),
    radial-gradient(circle at 36% 30%, #a98bff 0%, #5b2fc0 50%, #240f72 100%);
  box-shadow: inset -8px -10px 20px rgba(15,4,60,.6), 0 0 50px rgba(124,77,255,.35);
}
/* 7. tiny glass bubble, mid left */
.cd-bubbles i:nth-child(7) {
  width: clamp(26px, 3vw, 44px); left: 47%; top: 46%; animation-duration: 6s; animation-delay: -2.5s;
  background: radial-gradient(circle at 30% 26%, rgba(255,255,255,.65) 0, rgba(255,255,255,0) 35%), rgba(185,164,255,.14);
  border: 1px solid rgba(255,255,255,.3);
}

/* lighten the dark vignette behind the text so the bubbles show */
.cd-hero-copy::before { background: radial-gradient(ellipse at center, rgba(20,6,50,.32), transparent 72%); }

@media (max-width: 640px) {
  .cd-bubbles i:nth-child(n+5) { display: none; }
  .cd-bubbles i:nth-child(1) { left: -22%; top: 4%; }
  .cd-bubbles i:nth-child(4) { left: -14%; }
  .cd-bubbles i:nth-child(2) { left: auto; right: 6%; }
}
@media (prefers-reduced-motion: reduce) {
  .cd-bubbles i { animation: none; }
}

/* ---------- soft 3D blob cluster + ribbons ---------- */
.cd-ribbon { position: absolute; display: block; border-radius: 999px; pointer-events: none; }
.cd-ribbon-1 { width: 90vw; height: 170px; left: -22%; top: 0; transform: rotate(-24deg); background: linear-gradient(90deg, rgba(214,120,200,.38), rgba(167,139,250,.14) 60%, transparent); filter: blur(2px); }
.cd-ribbon-2 { width: 120vw; height: 230px; left: -10%; top: 40%; transform: rotate(-14deg); background: linear-gradient(90deg, transparent, rgba(255,255,255,.06) 35%, rgba(255,255,255,.12) 70%, transparent); }
.cd-ribbon-3 { width: 100vw; height: 190px; right: -22%; bottom: 14%; transform: rotate(-18deg); background: linear-gradient(90deg, transparent, rgba(185,164,255,.16), rgba(255,255,255,.08)); }

.cd-blobs { position: absolute; left: max(-40px, calc(50% - 700px)); top: 9%; width: clamp(280px, 36vw, 540px); aspect-ratio: 1 / 1.02; animation: cd-float 14s ease-in-out infinite; will-change: transform; }
.cd-blob { position: absolute; display: block; }

/* large main blob */
.cd-blob-main {
  left: 26%; top: 2%; width: 50%; height: 58%; z-index: 3;
  border-radius: 52% 48% 46% 54% / 56% 52% 48% 44%;
  background: radial-gradient(circle at 34% 24%, #cdbcff 0%, #9a78f0 32%, #6f45d8 62%, #4f28b4 100%);
  box-shadow: inset -16px -24px 44px rgba(38,10,110,.5), inset 12px 16px 30px rgba(255,255,255,.22), 0 36px 70px -24px rgba(10,2,40,.75), 0 0 90px rgba(150,110,255,.3);
}
.cd-blob-main::after {
  content: ""; position: absolute; left: 16%; top: 10%; width: 36%; height: 22%; border-radius: 50%;
  background: radial-gradient(ellipse, rgba(255,255,255,.38), transparent 70%); filter: blur(6px); transform: rotate(-30deg);
}

/* small tilted ellipse behind, on the left */
.cd-blob-back {
  left: 0; top: 22%; width: 32%; height: 30%; z-index: 1; border-radius: 50%; transform: rotate(-24deg);
  background: radial-gradient(circle at 36% 28%, #b9a3f5, #7a52e0 55%, #4a22a6 100%);
  box-shadow: inset -10px -14px 26px rgba(38,10,110,.45), inset 6px 8px 18px rgba(255,255,255,.2), 0 24px 40px -18px rgba(10,2,40,.7);
}

/* bean / crescent at the bottom right */
.cd-blob-bean {
  left: 24%; top: 50%; width: 66%; height: 40%; z-index: 2; transform: rotate(-30deg);
  border-radius: 62% 38% 54% 46% / 52% 66% 34% 48%;
  background: linear-gradient(145deg, #8e68ea 0%, #5a31c4 45%, #2c1388 100%);
  box-shadow: inset -14px -18px 40px rgba(14,4,60,.55), inset 8px 10px 26px rgba(255,255,255,.14), inset 0 -3px 12px rgba(227,255,77,.18), 0 40px 60px -26px rgba(10,2,40,.8);
}

@media (max-width: 900px) {
  .cd-blobs { left: auto; right: -12%; top: 3%; width: 70vw; opacity: .55; }
}
@media (prefers-reduced-motion: reduce) {
  .cd-blobs { animation: none; }
}

/* ---------- premium wave ---------- */
.cd-hero::after {
  height: 200px; opacity: 1;
  background: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 600' preserveAspectRatio='none'><defs><linearGradient id='l' x1='0' x2='1' y1='0' y2='0'><stop offset='0' stop-color='%23a78bfa' stop-opacity='0'/><stop offset='.25' stop-color='%23b9a4ff'/><stop offset='.6' stop-color='%23e3ff4d'/><stop offset='1' stop-color='%23e3ff4d' stop-opacity='.25'/></linearGradient><linearGradient id='f' x1='0' x2='0' y1='0' y2='1'><stop offset='0' stop-color='%237c4dff' stop-opacity='.5'/><stop offset='1' stop-color='%232e1480' stop-opacity='0'/></linearGradient><filter id='g' x='-5%25' y='-80%25' width='110%25' height='260%25'><feGaussianBlur stdDeviation='9'/></filter></defs><path d='M0 300 C220 280 330 440 560 400 C760 365 840 200 1030 215 C1200 228 1320 290 1440 190 L1440 600 L0 600 Z' fill='url(%23f)'/><path d='M0 360 C240 350 360 470 580 440 C780 410 860 300 1040 310 C1210 320 1330 370 1440 300 L1440 600 L0 600 Z' fill='%23a78bfa' fill-opacity='.1'/><path d='M0 300 C220 280 330 440 560 400 C760 365 840 200 1030 215 C1200 228 1320 290 1440 190' fill='none' stroke='url(%23l)' stroke-width='9' opacity='.75' filter='url(%23g)' vector-effect='non-scaling-stroke'/><path d='M0 300 C220 280 330 440 560 400 C760 365 840 200 1030 215 C1200 228 1320 290 1440 190' fill='none' stroke='url(%23l)' stroke-width='2.5' vector-effect='non-scaling-stroke'/><path d='M0 345 C230 330 350 455 570 420 C770 388 850 260 1040 270 C1210 280 1330 335 1440 250' fill='none' stroke='%23ffffff' stroke-opacity='.3' stroke-width='1.2' vector-effect='non-scaling-stroke'/></svg>") center / 100% 100% no-repeat;
}
.cd-hero::before { height: 150px; opacity: .8; }
@media (max-width: 640px) {
  .cd-hero::after { height: 130px; }
  .cd-hero::before { height: 110px; }
}

/* ---------- premium hero overrides ---------- */
.cd-hero h1 { margin: 14px 0 0; font-size: clamp(2.1rem, 5.6vw, 3.7rem); font-weight: 800; line-height: 1.1; letter-spacing: -.03em; overflow-wrap: break-word; background: linear-gradient(180deg,#f7ffb0 0%,#e3ff4d 55%,#bfe81a 100%); -webkit-background-clip: text; background-clip: text; color: transparent; text-shadow: none; filter: drop-shadow(0 4px 20px rgba(20,6,50,.5)); }
.cd-eyebrow { align-self: flex-start; width: fit-content; display: inline-flex; align-items: center; gap: 8px; padding: 7px 14px; border-radius: 999px; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.18); backdrop-filter: blur(8px); font-size: .74rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: #f3eeff; }
.cd-eyebrow i { width: 8px; height: 8px; border-radius: 50%; background: var(--lime); box-shadow: 0 0 0 0 rgba(227,255,77,.7); animation: cd-pulse 1.8s infinite; }
@keyframes cd-pulse { 70% { box-shadow: 0 0 0 9px rgba(227,255,77,0); } 100% { box-shadow: 0 0 0 0 rgba(227,255,77,0); } }

.cd-points { margin: 26px 0 0; gap: 18px; }
.cd-points li { align-items: center; padding: 0; border-radius: 0; background: none; border: 0; font-size: clamp(.95rem, 1.5vw, 1.05rem); line-height: 1.4; text-shadow: none; transition: transform .2s, border-color .2s; }

.cd-points li::before { margin-top: 0; }
.cd-points strong { text-shadow: none; }

.cd-hero-actions { gap: 14px; margin-top: 32px; }
.cd-btn-primary { background: linear-gradient(135deg,#f2ff85,#e3ff4d 50%,#c6f01f); color: var(--deep); box-shadow: 0 14px 30px -10px rgba(227,255,77,.6); }
.cd-btn-secondary { background: rgba(255,255,255,.08); border-color: rgba(255,255,255,.4); color: #fff; backdrop-filter: blur(8px); }

@media (max-width: 480px) {
  .cd-hero-actions { margin-top: 26px; gap: 12px; }
}
@media (max-width: 360px) {
  .cd-hero h1 { font-size: 1.8rem; }
}
`;