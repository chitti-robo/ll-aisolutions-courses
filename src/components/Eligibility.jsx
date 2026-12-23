import { useEffect, useState } from "react";

// Palette taken from the "Impact" reference image
const C = {
  navy: "#00543A",     // headings, active tab, summary card
  navyDark: "#003D2A", // hover
  lime: "#B9EBCF",     // accent: icon tiles, CTA, highlights (light mint)
  cream: "#D5F5E1",    // section background (pale mint)
  shape: "#B5DBC8",    // decorative ribbon
  white: "#ffffff",
  ink: "#00543A",
  muted: "#3F7D63",
  line: "#B5DBC8",
};
const FONT = "Poppins, Inter, system-ui, sans-serif";

export const ELIG = {
  "Quantum Computing": {
    summary: "For learners ready to work with the maths and physics behind quantum systems.",
    min: "Bachelor's or Master's in Physics, Maths, Computer Science, Electronics or a related field. Final-year students can apply.",
    items: [
      ["cap", "Education", "B.Tech, B.Sc, M.Sc or equivalent in a science or engineering stream."],
      ["book", "Prior knowledge", "Basic linear algebra and probability. Python basics are preferred."],
      ["users", "Who can join", "Students, researchers and working professionals curious about quantum."],
      ["laptop", "What you need", "A laptop, a stable internet connection and comfort with mathematical thinking."],
    ],
  },
  "Forward Deployed Engineer": {
    summary: "For engineers who want client-facing technical roles that ship real solutions.",
    min: "Bachelor's degree in Engineering, Computer Science, IT or an equivalent technical field.",
    items: [
      ["cap", "Education", "B.Tech, BCA, B.Sc (CS/IT), MCA or equivalent."],
      ["book", "Prior knowledge", "Programming basics, plus a working idea of APIs and databases."],
      ["users", "Who can join", "Fresh graduates and early-career developers aiming for customer-facing engineering."],
      ["laptop", "What you need", "Clear communication, a problem-solving mindset and a laptop."],
    ],
  },
  "Gen AI & Agentic AI": {
    summary: "For builders who want to create LLM apps and autonomous AI agents.",
    min: "Any graduate with a technical background. Working professionals are welcome.",
    items: [
      ["cap", "Education", "Graduate in Engineering, CS, IT, Maths, Stats or a related field."],
      ["book", "Prior knowledge", "Python basics and comfort calling APIs."],
      ["users", "Who can join", "Developers, analysts, data professionals and tech-curious managers."],
      ["laptop", "What you need", "A laptop, internet access and willingness to build hands-on projects."],
    ],
  },
  "AI and ML": {
    summary: "For learners who want a strong foundation in machine learning and applied AI.",
    min: "Bachelor's degree in CS, IT, Engineering, Maths or Statistics. Final-year students can apply.",
    items: [
      ["cap", "Education", "B.Tech, B.Sc, BCA, M.Sc, MCA or equivalent."],
      ["book", "Prior knowledge", "Python basics and school-level maths and statistics."],
      ["users", "Who can join", "Students and professionals moving into AI and ML roles."],
      ["laptop", "What you need", "A laptop and a steady weekly study routine."],
    ],
  },
  "Data Science": {
    summary: "For analytical minds who want to turn data into models and decisions.",
    min: "Any graduate, preferably from Maths, Statistics, Engineering or Science.",
    items: [
      ["cap", "Education", "Bachelor's degree in any discipline. A quantitative background helps."],
      ["book", "Prior knowledge", "Basic statistics and Excel. Coding is taught from the start."],
      ["users", "Who can join", "Graduates, career switchers and working professionals."],
      ["laptop", "What you need", "A laptop, curiosity about data and consistent practice."],
    ],
  },
  "Data Analytics": {
    summary: "For learners who want to find insights and tell clear stories with data.",
    min: "Any graduate. No coding experience required.",
    items: [
      ["cap", "Education", "Bachelor's degree in any stream, or final-year students."],
      ["book", "Prior knowledge", "Basic Excel and comfort with numbers."],
      ["users", "Who can join", "Fresh graduates, business professionals and career switchers."],
      ["laptop", "What you need", "A laptop and an interest in solving business problems with data."],
    ],
  },
  "Data Engineering": {
    summary: "For learners who want to build the data pipelines and platforms that power analytics and AI.",
    min: "Bachelor's degree in CS, IT, Engineering, Maths or a related field. Final-year students and working professionals can apply.",
    items: [
      ["cap", "Education", "B.Tech, BCA, B.Sc (CS/IT), MCA or equivalent."],
      ["book", "Prior knowledge", "Basic programming (Python preferred) and SQL fundamentals."],
      ["users", "Who can join", "Fresh graduates, data analysts, developers and DBAs moving into data engineering."],
      ["laptop", "What you need", "A laptop, stable internet and comfort with the command line and cloud tools."],
    ],
  },
  "Full Stack Web Development": {
    summary: "For beginners and switchers who want to build complete web applications.",
    min: "Any graduate or final-year student. No prior coding experience required.",
    items: [
      ["cap", "Education", "Bachelor's degree in any stream, or diploma holders with a technical interest."],
      ["book", "Prior knowledge", "Basic computer skills and logical thinking."],
      ["users", "Who can join", "Students, career switchers and self-taught coders who want structure."],
      ["laptop", "What you need", "A laptop, internet access and time for hands-on practice."],
    ],
  },
  "AI in Health Care Industry": {
    summary: "For health and tech learners who want to apply AI to patient and clinical data.",
    min: "Graduate in Life Sciences, Pharmacy, Nursing, Biotech, Medicine, Engineering or IT.",
    items: [
      ["cap", "Education", "B.Pharm, B.Sc, BDS, MBBS, B.Tech, BCA or equivalent."],
      ["book", "Prior knowledge", "Basic computer skills and interest in healthcare data. Coding is taught."],
      ["users", "Who can join", "Healthcare professionals, biotech graduates and tech graduates entering health."],
      ["laptop", "What you need", "A laptop and curiosity about how AI improves care."],
    ],
  },
};

const ORDER = ["Forward Deployed Engineer", "Data Science", "Data Analytics"];

const ICONS = {
  cap: (
    <>
      <path d="M22 10 12 5 2 10l10 5 10-5Z" />
      <path d="M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />
    </>
  ),
  book: (
    <>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z" />
      <path d="M8 7h8M8 11h6" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <path d="M16 5.2a3.2 3.2 0 0 1 0 5.6M18 14.4c1.8.8 3 2.5 3 4.6" />
    </>
  ),
  laptop: (
    <>
      <rect x="4" y="5" width="16" height="11" rx="1.5" />
      <path d="M2 20h20" />
    </>
  ),
};

function Icon({ name }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke={C.navy}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}

// Reads the window width (replaces CSS media queries)
function useScreen() {
  const [w, setW] = useState(typeof window === "undefined" ? 1200 : window.innerWidth);
  useEffect(() => {
    const onResize = () => setW(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return { tablet: w <= 960, phone: w <= 600 };
}

// Soft green ribbon behind the content. One at the top-left, one (rotated) at the bottom-right,
// sized for the full-width section and clipped by it so they never cause sideways scrolling.
function Ribbon({ phone, tablet, flip }) {
  const width = phone ? 320 : tablet ? 460 : 640;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 300"
      style={{
        position: "absolute",
        zIndex: 0,
        pointerEvents: "none",
        width,
        height: width * 0.75,
        ...(flip
          ? { right: -width * 0.28, bottom: -width * 0.2, transform: "rotate(180deg)" }
          : { left: -width * 0.2, top: -width * 0.12 }),
      }}
    >
      <path
        d="M -20 150 C 60 60, 190 20, 250 70 C 310 120, 240 200, 170 170 C 110 145, 150 80, 230 90"
        fill="none"
        stroke={C.shape}
        strokeWidth={phone ? 52 : 70}
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Eligibility() {
  const { tablet, phone } = useScreen();
  const keys = ORDER.filter((name) => ELIG[name]);
  const [k, setK] = useState(keys[0]);
  const course = ELIG[k];

  // Horizontal section padding, reused so the swipeable tab row can bleed to the screen edge
  const sidePad = phone ? 20 : tablet ? 32 : 32;

  return (
    <section
      id="eligibility"
      style={{
        position: "relative",
        overflow: "hidden", // clips the ribbons
        isolation: "isolate",
        background: C.cream, // full-width mint background, same approach as the Journey section
        fontFamily: FONT,
        color: C.ink,
        padding: phone ? `56px ${sidePad}px` : tablet ? `72px ${sidePad}px` : `88px ${sidePad}px`,
      }}
    >
      <Ribbon phone={phone} tablet={tablet} />
      <Ribbon phone={phone} tablet={tablet} flip />

      {/* Content stays centered and constrained while the background spans the full width */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: 1200, margin: "0 auto" }}>
        {/* Heading */}
        <div style={{ textAlign: "center", maxWidth: 680, margin: "0 auto" }}>
          <h2
            style={{
              margin: 0,
              fontSize: phone ? 30 : tablet ? 40 : 52,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              color: C.navy,
            }}
          >
            Eligibility for our programs
          </h2>
          <p style={{ margin: "14px 0 0", fontSize: phone ? 16 : 18, lineHeight: 1.6, color: C.muted }}>
            Find the right fit before you apply.
          </p>
        </div>

        {/* Course tabs: wrap on desktop, swipe sideways on small screens */}
        <div
          role="tablist"
          aria-label="Courses"
          style={{
            display: "flex",
            flexWrap: tablet ? "nowrap" : "wrap",
            justifyContent: tablet ? "flex-start" : "center",
            gap: 10,
            margin: tablet ? `${phone ? 28 : 36}px -${sidePad}px 0` : "40px 0 0",
            padding: tablet ? `4px ${sidePad}px 12px` : 0,
            overflowX: tablet ? "auto" : "visible",
            WebkitOverflowScrolling: "touch",
            scrollbarWidth: "none",
          }}
        >
          {keys.map((key) => {
            const on = key === k;
            return (
              <button
                key={key}
                role="tab"
                aria-selected={on}
                onClick={() => setK(key)}
                style={{
                  flex: "0 0 auto",
                  cursor: "pointer",
                  fontFamily: FONT,
                  fontSize: phone ? 14 : 15,
                  fontWeight: 600,
                  padding: phone ? "10px 16px" : "11px 20px",
                  borderRadius: 999,
                  border: `1px solid ${on ? C.navy : C.line}`,
                  background: on ? C.navy : C.white,
                  color: on ? C.white : C.navy,
                  boxShadow: on ? "0 8px 20px rgba(0, 84, 58, 0.25)" : "none",
                  whiteSpace: "nowrap",
                  transition: "background .2s, color .2s, box-shadow .2s, border-color .2s",
                }}
              >
                {key === "Data Science" ? "Data Science with Gen AI" : key}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div
          key={k}
          role="tabpanel"
          style={{
            display: "grid",
            gridTemplateColumns: tablet ? "1fr" : "minmax(0, 0.85fr) minmax(0, 1.5fr)",
            gap: phone ? 16 : 24,
            marginTop: phone ? 32 : 48,
          }}
        >
          {/* Summary panel */}
          <div
            style={{
              background: C.navy,
              color: C.white,
              borderRadius: phone ? 20 : 28,
              padding: phone ? "28px 22px" : "40px 36px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 28,
              boxShadow: "0 24px 48px rgba(0, 84, 58, 0.22)",
            }}
          >
            <div>
              <h3 style={{ margin: 0, fontSize: phone ? 24 : 30, fontWeight: 700, lineHeight: 1.2, letterSpacing: "-0.01em" }}>
                {k === "Data Science" ? "Data Science with Gen AI" : k}
              </h3>
              <p style={{ margin: "12px 0 0", fontSize: 16, lineHeight: 1.65, color: "rgba(255,255,255,0.82)" }}>
                {course.summary}
              </p>
              <div
                style={{
                  marginTop: 24,
                  paddingTop: 22,
                  borderTop: "1px solid rgba(255,255,255,0.22)",
                }}
              >
                <div style={{ fontSize: 15, fontWeight: 600, color: C.lime }}>Minimum qualification</div>
                <p style={{ margin: "8px 0 0", fontSize: phone ? 16 : 17, fontWeight: 600, lineHeight: 1.55 }}>{course.min}</p>
              </div>
            </div>
            <a
              href="#contact"
              onMouseEnter={(e) => (e.currentTarget.style.background = C.white)}
              onMouseLeave={(e) => (e.currentTarget.style.background = C.lime)}
              style={{
                alignSelf: phone ? "stretch" : "flex-start",
                background: C.lime,
                color: C.navy,
                fontWeight: 700,
                fontSize: 16,
                textDecoration: "none",
                padding: "13px 24px",
                borderRadius: 12,
                boxSizing: "border-box",
                textAlign: "center",
                transition: "background .15s",
              }}
            >
              Check with a counsellor
            </a>
          </div>

          {/* Criteria cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: phone ? "1fr" : "repeat(2, minmax(0, 1fr))",
              gap: phone ? 14 : 20,
            }}
          >
            {course.items.map(([icon, title, desc]) => (
              <div
                key={title}
                style={{
                  background: C.white,
                  border: `1px solid ${C.line}`,
                  borderRadius: phone ? 18 : 24,
                  padding: phone ? "22px 20px" : "30px 28px",
                  boxShadow: "0 10px 30px rgba(0, 84, 58, 0.06)",
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: C.lime,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon name={icon} />
                </div>
                <h4 style={{ margin: "18px 0 8px", fontSize: phone ? 18 : 19, fontWeight: 700, color: C.navy }}>{title}</h4>
                <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: C.muted }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}