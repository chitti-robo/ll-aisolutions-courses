import { useState } from "react";

// Blue palette, same as the Features section
const C = {
  navy: "#033a6b", // headings, names
  accent: "#1b5fc4", // highlighted words in the heading
  panel: "#e8f4ff", // section background (pale blue)
  swirl: "#c8d8e8", // big ribbons behind the section
  photoBg: "#f5faff", // photo block background
  scribble: "#d3e4f6", // brush strokes inside the photo block
  muted: "#2f5478", // role text
  white: "#ffffff",
  linkedin: "#0A66C2",
};
const FONT = "Inter, system-ui, sans-serif";

// Each expert: name, role, company, photo, linkedin, and optionally:
//   domain - company website; its brand icon is loaded next to the company name
//   exp    - years of experience, e.g. 8 shows "8+ years exp". "" hides the badge
//   logo   - full company logo URL (transparent PNG or SVG); replaces icon + name

// ---- EDIT HERE -------------------------------------------------------------
export const FDE_EXPERTS = [
  {
    name: "Urooj Khan",
    role: "Forward Deployed Engineer, Generative AI",
    company: "Capgemini",
    domain: "capgemini.com",
    exp: "",
    logo: "",
    photo: "https://res.cloudinary.com/dsg6jkvon/image/upload/v1792044943/Urooj_Khan_dp2a5w.png",
    linkedin: "https://www.linkedin.com/in/uruj",
  },
  {
    name: "DSN Naveen Kumar",
    role: "Senior AI Engineer",
    company: "ThoughtFocus",
    domain: "thoughtfocus.com",
    exp: "",
    logo: "",
    photo: "https://res.cloudinary.com/dsg6jkvon/image/upload/v1792821640/dd-removebg-preview_dlyrgc.png",
    linkedin: "https://www.linkedin.com/in/naveen-kumar-dsn/",
  },
  {
    name: "Bhargav Patel",
    role: "AI Forward Deployed Engineer",
    company: "Google",
    domain: "google.com",
    exp: "",
    logo: "",
    photo: "https://res.cloudinary.com/dsg6jkvon/image/upload/v1792044948/Bhargav_Patel_fwdw1l.png",
    linkedin: "https://www.linkedin.com/in/bhargav-p-patel",
  },
];
// ----------------------------------------------------------------------------

const initials = (name) =>
  name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

// Big soft ribbon behind the section, same shape as the Features swirl
function Swirl({ className }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 300"
      fill="none"
      className={`ex-swirl ${className}`}
    >
      <path
        d="M-20 220 C 80 70, 300 50, 335 160 C 365 262, 160 292, 130 200 C 100 108, 270 118, 430 36"
        stroke={C.swirl}
        strokeWidth="52"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Soft brush strokes behind each photo
function Scribbles() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 420"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      className="ex-scribbles"
    >
      <g stroke={C.scribble} strokeWidth="34" strokeLinecap="round">
        <path d="M -20 330 C 90 250, 170 300, 280 220 S 380 150, 430 120" />
        <path d="M -20 235 C 70 175, 150 215, 235 150" />
        <path d="M 110 410 C 200 350, 280 390, 430 300" />
      </g>
    </svg>
  );
}

function LinkedInIcon({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect width="24" height="24" rx="5" fill={C.linkedin} />
      <circle cx="7.2" cy="7.4" r="1.7" fill="#fff" />
      <rect x="5.8" y="10.2" width="2.8" height="7.8" fill="#fff" />
      <path
        d="M10.8 10.2h2.7v1.2c.5-.9 1.5-1.4 2.7-1.4 2.3 0 3 1.5 3 3.6V18h-2.8v-4.1c0-1-.3-1.7-1.3-1.7s-1.5.7-1.5 1.7V18h-2.8z"
        fill="#fff"
      />
    </svg>
  );
}

// Company mark. Order of preference:
//  1. a full logo you supply (logo)
//  2. the company's real brand icon (loaded from its domain) next to its name
//  3. just the company name, if the image can't load
function CompanyMark({ company, domain, logo }) {
  const [failed, setFailed] = useState(false);
  const name = <span className="ex-company-name">{company}</span>;

  if (logo && !failed) {
    return (
      <img
        src={logo}
        alt={company}
        loading="lazy"
        onError={() => setFailed(true)}
        className="ex-company-logo"
      />
    );
  }

  if (domain && !failed) {
    return (
      <span className="ex-company-row">
        <img
          src={`https://www.google.com/s2/favicons?domain=${domain}&sz=128`}
          alt=""
          width={32}
          height={32}
          loading="lazy"
          onError={() => setFailed(true)}
          className="ex-company-icon"
        />
        {name}
      </span>
    );
  }

  return name;
}

function ExpertCard({ e }) {
  const [broken, setBroken] = useState(false); // photo missing -> show initials
  const hasExp = e.exp !== "" && e.exp != null;

  return (
    <article className="ex-card">
      {/* Photo block with brush strokes */}
      <div className="ex-photo">
        <Scribbles />

        {broken ? (
          <span aria-hidden="true" className="ex-initials">
            {initials(e.name)}
          </span>
        ) : (
          <img
            src={e.photo}
            alt={e.name}
            loading="lazy"
            onError={() => setBroken(true)}
            className="ex-photo-img"
          />
        )}

        {hasExp && <span className="ex-exp">{e.exp}+ years exp</span>}
      </div>

      {/* Details */}
      <div className="ex-details">
        <div className="ex-name-row">
          <h3 className="ex-name">{e.name}</h3>
          <a
            href={e.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${e.name} on LinkedIn`}
            className="ex-linkedin"
          >
            <LinkedInIcon />
          </a>
        </div>
        <p className="ex-role">{e.role}</p>
        <CompanyMark company={e.company} domain={e.domain} logo={e.logo} />
      </div>
    </article>
  );
}

export default function Experts({
  experts = FDE_EXPERTS,
  title = "Learn From",
  highlight = "The Real Forward Deployed Engineers And AI Experts",
  subtitle = "Guest lectures and mentorship from Forward Deployed Engineers working at leading companies.",
}) {
  return (
    <section id="experts" className="ex-section">
      <Swirl className="ex-swirl-a" />
      <Swirl className="ex-swirl-b" />

      <div className="ex-inner">
        <div className="ex-head">
          <h2 className="ex-title">
            {title} <span style={{ color: C.accent }}>{highlight}</span>
          </h2>
          <p className="ex-sub">{subtitle}</p>
        </div>

        {/* Centered wrap: 3 across on desktop, 2 on tablet, 1 on phone */}
        <div className="ex-grid">
          {experts.map((e) => (
            <div key={e.name} className="ex-item">
              <ExpertCard e={e} />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .ex-section {
          --gap: 40px;
          --cols: 3;
          position: relative;
          overflow: hidden;
          isolation: isolate;
          background: ${C.panel};
          padding: clamp(56px, 8vw, 88px) clamp(20px, 4vw, 32px);
          font-family: ${FONT};
          color: ${C.navy};
          box-sizing: border-box;
        }
        .ex-section *, .ex-section *::before, .ex-section *::after { box-sizing: border-box; }

        /* ---------- decorative swirls ---------- */
        .ex-swirl {
          position: absolute;
          z-index: 0;
          pointer-events: none;
          height: auto;
          width: clamp(160px, 30vw, 420px);
        }
        .ex-swirl-a { left: 0; top: 0; transform: translate(-28%, -10%); }
        .ex-swirl-b {
          right: 0;
          bottom: 0;
          width: clamp(136px, 25vw, 357px);
          transform: translate(30%, 18%) rotate(180deg);
        }

        .ex-inner { position: relative; z-index: 1; max-width: 1320px; margin: 0 auto; }

        /* ---------- heading ---------- */
        .ex-head { text-align: center; max-width: 900px; margin: 0 auto clamp(36px, 5vw, 52px); }
        .ex-title {
          margin: 0;
          color: ${C.navy};
          font-size: clamp(1.55rem, 3.6vw, 2.4rem);
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: -0.02em;
          overflow-wrap: break-word;
          text-wrap: balance;
        }
        .ex-sub {
          margin: 14px auto 0;
          max-width: 760px;
          color: ${C.muted};
          font-size: clamp(1rem, 1.6vw, 1.125rem);
          line-height: 1.6;
        }

        /* ---------- grid ---------- */
        .ex-grid {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: var(--gap);
        }
        .ex-item {
          display: flex;
          min-width: 0;
          flex: 0 0 calc((100% - var(--gap) * (var(--cols) - 1)) / var(--cols));
        }

        /* ---------- card ---------- */
        .ex-card { width: 100%; min-width: 0; }

        .ex-photo {
          position: relative;
          aspect-ratio: 4 / 4.2;
          overflow: hidden;
          background: ${C.photoBg};
          border-radius: 28px;
          box-shadow: 0 10px 26px rgba(3, 58, 107, 0.12);
          transition: box-shadow 0.2s, transform 0.2s;
          display: grid;
          place-items: center;
        }
        .ex-card:hover .ex-photo {
          box-shadow: 0 20px 40px rgba(3, 58, 107, 0.2);
          transform: translateY(-4px);
        }

        .ex-scribbles { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }

        .ex-photo-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
          display: block;
        }

        .ex-initials {
          position: relative;
          width: 42%;
          aspect-ratio: 1 / 1;
          border-radius: 50%;
          background: ${C.navy};
          color: ${C.white};
          display: grid;
          place-items: center;
          font-weight: 800;
          font-size: clamp(2.2rem, 5vw, 3rem);
          letter-spacing: 0.02em;
        }

        .ex-exp {
          position: absolute;
          top: 14px;
          right: 14px;
          background: ${C.white};
          color: ${C.navy};
          font-size: 0.8rem;
          font-weight: 700;
          padding: 6px 12px;
          border-radius: 10px;
          box-shadow: 0 4px 12px rgba(3, 58, 107, 0.12);
        }

        .ex-details { padding: 22px 6px 0; }
        .ex-name-row { display: flex; align-items: center; gap: 10px; }
        .ex-name {
          margin: 0;
          min-width: 0;
          color: ${C.navy};
          font-size: clamp(1.3rem, 2.2vw, 1.5rem);
          font-weight: 800;
          line-height: 1.25;
          overflow-wrap: break-word;
        }
        .ex-linkedin { display: none; }
        .ex-linkedin:focus-visible { outline: 2px solid ${C.accent}; outline-offset: 2px; }
        .ex-role { margin: 8px 0 14px; color: ${C.muted}; font-size: 1rem; line-height: 1.55; }

        .ex-company-row { display: inline-flex; align-items: center; gap: 10px; }
        .ex-company-name { color: ${C.navy}; font-weight: 800; font-size: 1.19rem; }
        .ex-company-icon { width: 32px; height: 32px; object-fit: contain; display: block; flex-shrink: 0; }
        .ex-company-logo { height: 28px; width: auto; max-width: 140px; object-fit: contain; display: block; }

        /* ================= RESPONSIVE ================= */

        /* Tablet: 2 across, the odd card is centered below */
        @media (max-width: 900px) {
          .ex-section { --gap: 32px; --cols: 2; }
        }

        /* Phone: single column, capped width and centered */
        @media (max-width: 600px) {
          .ex-section { --cols: 1; }
          .ex-item { max-width: 420px; }
          .ex-photo { border-radius: 22px; }
          .ex-details { padding: 18px 4px 0; }
          .ex-role { font-size: 0.94rem; }
          .ex-company-name { font-size: 1.06rem; }
          .ex-company-logo { height: 24px; }
          .ex-exp { font-size: 0.75rem; }
        }

        @media (prefers-reduced-motion: reduce) {
          .ex-photo { transition: none; }
          .ex-card:hover .ex-photo { transform: none; }
        }
      `}</style>
    </section>
  );
}