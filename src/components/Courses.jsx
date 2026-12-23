import { useEffect, useState, Fragment } from "react";
import { Link } from "react-router-dom";
import { COURSES } from "../courses";
import BrochurePopup from "./BrochurePopup.jsx";

// Palette taken from the "Impact" reference image (mint + deep green)
const C = {
  green: "#00543A",     // titles, buttons, active tab
  greenDeep: "#003D2A", // hover state
  greenMid: "#0A6B48",  // secondary green
  bg: "#D5F5E1",        // section background (pale mint)
  shape: "#B5DBC8",     // decorative ribbons
  mint: "#B9EBCF",      // image backdrop, hover highlights
  card: "#ffffff",      // card background
  cardLine: "#B5DBC8",  // card border
  white: "#ffffff",
  muted: "#3F7D63",     // body text on cards
};
const FONT = "Poppins, Inter, system-ui, sans-serif";

// Hover and focus styles that inline styles can't express
const COURSES_CSS = `
.c-tab[data-active="false"]:hover {
  background: rgba(0, 84, 58, 0.1) !important;
}
.c-tab:focus-visible,
.c-btn:focus-visible {
  outline: 3px solid ${C.green};
  outline-offset: 2px;
}
`;

// Your course "tag" values grouped into a few filter tabs
const GROUPS = {
  "AI & Data": ["AI", "Data", "AI Infrastructure", "Emerging Tech"],
  "Development & Security": ["Programming", "Development", "Security"],
  Healthcare: ["Healthcare AI", "Clinical", "Healthcare"],
  Career: ["Career", "Career Track"],
};
const FILTERS = ["All Programs", ...Object.keys(GROUPS)];
// Display order. Each entry is matched against the course title (lowercase), so small
// differences in naming still work. Any course not listed goes to the end.
const ORDER = [
  ["forward deployed"],            // FDE
  ["data science"],
  ["gen ai", "genai"],
  ["health care", "healthcare"],   // AI in Health Care Industry
  ["ai and ml", "ai & ml"],
  ["data analytics"],
  ["data engineering"],
  ["full stack"],
  ["quantum"],
];

function sortCourses(courses) {
  const rank = (c) => {
    const t = c.title.toLowerCase();
    const i = ORDER.findIndex((keys) => keys.some((k) => t.includes(k)));
    return i === -1 ? 999 : i;
  };
  return [...courses].sort((a, b) => rank(a) - rank(b));
}

// laptop/tablet: <= 960   phone: <= 520   tiny: <= 380
function useScreen() {
  const [w, setW] = useState(window.innerWidth);
  useEffect(() => {
    const onResize = () => setW(window.innerWidth);
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, []);
  return { tablet: w <= 960, phone: w <= 520, tiny: w <= 380 };
}

const btnBase = {
  flex: "1 1 auto",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  boxSizing: "border-box",
  borderRadius: 12,
  padding: "13px 16px",
  fontFamily: FONT,
  fontSize: 15,
  fontWeight: 700,
  lineHeight: 1.2,
  whiteSpace: "nowrap",
  textDecoration: "none",
  cursor: "pointer",
  transition: "background .15s, color .15s, border-color .15s",
};

// Soft green ribbon, scaled for each screen size (flip rotates it for the opposite corner)
function Ribbon({ size, thick, style, flip }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 300"
      style={{
        position: "absolute",
        zIndex: 0,
        width: size,
        height: size * 0.75,
        pointerEvents: "none",
        transform: flip ? "rotate(180deg)" : "none",
        ...style,
      }}
    >
      <path
        d="M -20 150 C 60 60, 190 20, 250 70 C 310 120, 240 200, 170 170 C 110 145, 150 80, 230 90"
        fill="none"
        stroke={C.shape}
        strokeWidth={thick}
        strokeLinecap="round"
      />
    </svg>
  );
}

function CourseCard({ course, onDownload, phone, tiny }) {
  const [hover, setHover] = useState(false);
  const [enrollHover, setEnrollHover] = useState(false);
  const [btnHover, setBtnHover] = useState(false);
  const detailHref = `/courses/${course.slug}`; // opens the CourseDetail page

  // Smaller buttons on very narrow screens so they never overflow the card
  const btn = tiny ? { ...btnBase, padding: "12px 12px", fontSize: 14 } : btnBase;

  return (
    <article
      className="c-card"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width: "100%",
        background: C.card,
        borderRadius: phone ? 20 : 24,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        border: `1px solid ${C.cardLine}`,
        boxShadow: hover ? "0 20px 44px rgba(0, 84, 58, 0.22)" : "0 8px 24px rgba(0, 84, 58, 0.12)",
        transform: hover ? "translateY(-4px)" : "none",
        transition: "box-shadow .2s, transform .2s",
      }}
    >
      <div style={{ position: "relative", background: C.mint }}>
        <Link to={detailHref} aria-label={`View ${course.title}`} style={{ display: "block" }}>
          <img
            src={course.image}
            alt={course.title}
            loading="lazy"
            style={{ width: "100%", aspectRatio: "16 / 10", objectFit: "cover", display: "block" }}
          />
        </Link>
        <span
          style={{
            position: "absolute",
            left: 14,
            bottom: 14,
            background: C.green,
            color: C.mint,
            fontSize: 12,
            fontWeight: 700,
            padding: "5px 12px",
            borderRadius: 999,
            pointerEvents: "none",
          }}
        >
          {course.tag}
        </span>
      </div>

      <div style={{ padding: phone ? "20px 18px 22px" : "24px 22px 26px", display: "flex", flexDirection: "column", flex: 1, textAlign: "center" }}>
        <h3 style={{ margin: "0 0 10px", color: C.green, fontSize: phone ? 20 : 22, fontWeight: 800, lineHeight: 1.25, letterSpacing: "-0.01em", overflowWrap: "break-word" }}>
          <Link to={detailHref} style={{ color: "inherit", textDecoration: "none" }}>
            {course.title}
          </Link>
        </h3>
        <p style={{ margin: "0 0 22px", color: C.muted, fontSize: phone ? 14.5 : 15, lineHeight: 1.6, flex: 1 }}>{course.desc}</p>

        {/* Enroll Now (opens the course details page) + Download Brochure; they stack on very narrow cards */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
          <Link
            className="c-btn"
            to={detailHref}
            onMouseEnter={() => setEnrollHover(true)}
            onMouseLeave={() => setEnrollHover(false)}
            style={{
              ...btn,
              background: enrollHover ? C.mint : "transparent",
              color: C.green,
              border: `2px solid ${C.green}`,
            }}
          >
            Enroll Now
          </Link>
          <button
            className="c-btn"
            type="button"
            onClick={() => onDownload(course)}
            onMouseEnter={() => setBtnHover(true)}
            onMouseLeave={() => setBtnHover(false)}
            style={{
              ...btn,
              background: btnHover ? C.greenDeep : C.green,
              color: C.white,
              border: `2px solid ${btnHover ? C.greenDeep : C.green}`,
            }}
          >
            Download Brochure
          </button>
        </div>
      </div>
    </article>
  );
}

const FDE_POINTS = [
  "Live projects built the way real client teams work",
  "Mentor reviews from industry practitioners",
  "Industry-aligned curriculum for the hybrid engineering and client-facing FDE role",
  "100% Placement Guarantee Program until you are job-ready",
];

const DA_POINTS = [
  "Hands-on projects using Excel, SQL, Power BI and Python",
  "Mentor reviews from industry practitioners",
  "Real business dashboards and reporting case studies",
  "100% Placement Guarantee Program until you are job-ready",
];

const DS_POINTS = [
  "Hands-on projects using Python, pandas, visualization libraries and Gen AI tools",
  "Mentor reviews from industry practitioners",
  "Case studies from business, finance and operations",
  "100% Placement Guarantee Program until you are job-ready",
];

function Highlights({ title, points, phone, tiny }) {
  return (
    <div
      style={{
        minWidth: 0,
        background: "rgba(255, 255, 255, 0.55)",
        border: `1px solid ${C.cardLine}`,
        borderRadius: phone ? 20 : 24,
        padding: tiny ? "22px 16px" : phone ? "24px 18px" : "32px 30px",
        boxSizing: "border-box",
      }}
    >
      <h3 style={{ margin: "0 0 18px", color: C.green, fontSize: phone ? 20 : 26, fontWeight: 800, lineHeight: 1.25, letterSpacing: "-0.01em" }}>
        {title}
      </h3>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 14 }}>
        {points.map((p) => (
          <li key={p} style={{ display: "flex", alignItems: "flex-start", gap: 12, color: C.green, fontSize: phone ? 15 : 17, lineHeight: 1.5, fontWeight: 500 }}>
            <span style={{ flexShrink: 0, width: 24, height: 24, marginTop: 1, borderRadius: "50%", background: C.green, color: C.mint, display: "grid", placeItems: "center", fontSize: 14, fontWeight: 800 }}>
              ✓
            </span>
            {p}
          </li>
        ))}
      </ul>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 22 }}>
        {["AICTE", "ISO 9001:2015", "MSME", "DPIIT"].map((b) => (
          <span key={b} style={{ background: C.mint, color: C.green, fontSize: 13, fontWeight: 700, padding: "6px 14px", borderRadius: 999 }}>
            {b}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Courses() {
  const [active, setActive] = useState(null); // course whose popup is open
  const { tablet, phone, tiny } = useScreen();

  const gap = phone ? 20 : 28;

  const sorted = sortCourses(COURSES);
  const isFde = (c) => c.title.toLowerCase().includes("forward deployed");
  const fde = sorted.filter(isFde);
  const others = sorted.filter((c) => {
    const t = c.title.toLowerCase();
    return t.includes("data science") || t.includes("data analytics");
  });
  const isDA = (c) => c.title.toLowerCase().includes("data analytics");

  // Ribbons scale with the screen
  const ribbon = tiny ? 260 : phone ? 320 : tablet ? 440 : 600;
  const thick = phone ? 52 : 70;

  return (
    <section
      id="courses"
      style={{
        position: "relative",
        overflow: "hidden",
        isolation: "isolate",
        background: C.bg,
        padding: phone ? "48px 0" : tablet ? "60px 0" : "84px 0",
        fontFamily: FONT,
      }}
    >
      <style>{COURSES_CSS}</style>

      {/* Decorative ribbons (behind the content, never block taps) */}
      <Ribbon size={ribbon} thick={thick} style={{ top: -ribbon * 0.12, left: -ribbon * 0.22 }} />
      <Ribbon size={ribbon} thick={thick} flip style={{ bottom: -ribbon * 0.12, right: -ribbon * 0.22 }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 1240, margin: "0 auto", padding: phone ? "0 16px" : "0 28px", boxSizing: "border-box" }}>
        <div style={{ textAlign: "center", maxWidth: tablet ? 760 : 1100, margin: phone ? "0 auto 36px" : "0 auto 52px" }}>
          <h2 style={{ margin: 0, color: C.green, fontSize: "clamp(28px, 4.4vw, 48px)", fontWeight: 800, lineHeight: 1.15, letterSpacing: "-0.02em", overflowWrap: "break-word" }}>
            Our Programs
          </h2>
          <p style={{ margin: "14px 0 0", color: C.green, opacity: 0.9, fontSize: phone ? 16 : 18, lineHeight: 1.6 }}>
            Job-ready programs with live projects, mentor reviews and 100% Placement Guarantee Program.
          </p>
        </div>

        {/* Flex + centered, so a filter with 1 or 2 courses stays in the middle.
            3 columns on desktop, 2 on tablet, 1 on phone. */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: tablet ? "minmax(0, 1fr)" : "minmax(0, 480px) minmax(0, 1fr)",
            gap: tablet ? gap : 40,
            alignItems: "center",
            maxWidth: tablet ? 560 : 1100,
            margin: "0 auto",
          }}
        >
          {fde.map((c) => (
            <Fragment key={c.slug}>
              <CourseCard course={c} onDownload={setActive} phone={phone} tiny={tiny} />
              <Highlights title="Why choose the FDE program" points={FDE_POINTS} phone={phone} tiny={tiny} />
            </Fragment>
          ))}
        </div>

        {/* Data Science: card + highlights */}
        {others.length > 0 && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: tablet ? "minmax(0, 1fr)" : "minmax(0, 480px) minmax(0, 1fr)",
              gap: tablet ? gap : 40,
              alignItems: "center",
              maxWidth: tablet ? 560 : 1100,
              margin: `${phone ? 36 : 52}px auto 0`,
            }}
          >
            {others.map((c) => (
              <Fragment key={c.slug}>
                <CourseCard course={c} onDownload={setActive} phone={phone} tiny={tiny} />
                <Highlights
                  title={isDA(c) ? "Why choose the Data Analytics program" : "Why choose the Data Science with Gen AI program"}
                  points={isDA(c) ? DA_POINTS : DS_POINTS}
                  phone={phone}
                  tiny={tiny}
                />
              </Fragment>
            ))}
          </div>
        )}
      </div>
      {/* key = fresh form every time a different course is opened */}
      {active && <BrochurePopup key={active.slug} course={active} onClose={() => setActive(null)} />}
    </section>
  );
}