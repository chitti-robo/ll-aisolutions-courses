import { useEffect, useState } from "react";
import { FEATURES, HERO_IMG } from "../data.js";

// Palette: pale blue panel, deep navy, soft blue-gray swirl (matched by eye from the reference)
const C = {
  navy: "#033a6b", // headings, icon badges, button
  panel: "#e8f4ff", // section background
  swirl: "#c8d8e8", // big ribbon, photo ring, highlight
  swirlDeep: "#b4c9de", // hover state
  photoBg: "#d5e6f7", // image placeholder
  muted: "#2f5478", // body text
  white: "#ffffff",
};
const FONT = "Inter, system-ui, sans-serif";

// Keyboard focus ring for the call-to-action
const FEATURES_CSS = `
.f-cta:focus-visible {
  outline: 3px solid ${C.navy};
  outline-offset: 3px;
}
`;

// One icon per feature, in the same order as FEATURES in data.js
// (placement, trainers, learning hub, live projects, mentorship)
const ICONS = [
  <>
    <rect x="2" y="7" width="20" height="14" rx="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </>,
  <>
    <path d="M22 10 12 5 2 10l10 5 10-5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </>,
  <>
    <path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z" />
    <path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z" />
  </>,
  <>
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </>,
  <>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </>,
];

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

// Pale icon inside a navy circle
function Icon({ index, size }) {
  return (
    <span
      aria-hidden="true"
      style={{
        flexShrink: 0,
        width: size,
        height: size,
        borderRadius: "50%",
        background: C.navy,
        display: "grid",
        placeItems: "center",
      }}
    >
      <svg
        width={size * 0.5}
        height={size * 0.5}
        viewBox="0 0 24 24"
        fill="none"
        stroke={C.panel}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {ICONS[index % ICONS.length]}
      </svg>
    </span>
  );
}

// Big soft ribbon behind the content, like the swirl in the reference design
function Swirl({ size, style }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 300"
      width={size}
      height={size * 0.75}
      fill="none"
      style={{ position: "absolute", zIndex: 0, pointerEvents: "none", ...style }}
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

export default function Features() {
  const { tablet, phone, tiny } = useScreen();
  const [hover, setHover] = useState(false);

  // Swirls now span the full-width section, so they are larger than before
  const swirl = tiny ? 280 : phone ? 360 : tablet ? 560 : 820;

  return (
    <section
      id="features"
      style={{
        position: "relative",
        overflow: "hidden", // keeps swirls from causing sideways scrolling
        isolation: "isolate",
        background: C.panel, // full-width background, same approach as the Journey section
        padding: phone ? "56px 20px" : tablet ? "72px 32px" : "88px 32px",
        fontFamily: FONT,
        color: C.navy,
      }}
    >
      <style>{FEATURES_CSS}</style>

      <Swirl size={swirl} style={{ left: -swirl * 0.28, top: -swirl * 0.1 }} />
      <Swirl size={swirl * 0.85} style={{ right: -swirl * 0.3, bottom: -swirl * 0.18, transform: "rotate(180deg)" }} />

      {/* Content stays centered and constrained while the background spans the full width */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 1200,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: tablet ? "minmax(0, 1fr)" : "minmax(0, 1fr) minmax(0, 1.15fr)",
          gap: tablet ? 40 : 64,
          alignItems: "start",
        }}
      >
        {/* Left: heading + circular photo with soft ring */}
        <div style={{ textAlign: tablet ? "center" : "left", minWidth: 0 }}>
          <h2
            style={{
              margin: 0,
              color: C.navy,
              fontSize: "clamp(28px, 4.2vw, 48px)",
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              overflowWrap: "break-word",
            }}
          >
            What Sets L&amp;L AI Solutions Apart
          </h2>

          <div
            style={{
              width: "min(100%, 440px)",
              margin: tablet ? "36px auto 0" : "56px auto 0",
              padding: phone ? 8 : 10,
              background: C.white,
              borderRadius: "50%",
              boxSizing: "border-box",
              boxShadow: "0 16px 36px rgba(3, 58, 107, 0.18)",
            }}
          >
            <img
              src={HERO_IMG}
              alt="Students learning with their mentor"
              loading="lazy"
              style={{
                width: "100%",
                aspectRatio: "1 / 1",
                objectFit: "cover",
                borderRadius: "50%",
                display: "block",
                background: C.photoBg,
              }}
            />
          </div>
        </div>

        {/* Right: feature list + call to action */}
        <div style={{ minWidth: 0 }}>
          <div style={{ display: "grid", gap: phone ? 24 : 30 }}>
            {FEATURES.map(([title, desc], i) => (
              <div key={title} style={{ display: "flex", gap: phone ? 14 : 20, alignItems: "flex-start" }}>
                <Icon index={i} size={phone ? 44 : 52} />
                <div style={{ minWidth: 0 }}>
                  <h3 style={{ margin: "0 0 6px", color: C.navy, fontSize: phone ? 19 : 22, fontWeight: 800, lineHeight: 1.25 }}>
                    {title}
                  </h3>
                  <p style={{ margin: 0, color: C.muted, fontSize: phone ? 15 : 16, lineHeight: 1.65 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Solid navy button, flips to soft blue-gray on hover */}
          <a
            className="f-cta"
            href="#contact"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            style={{
              display: "block",
              boxSizing: "border-box",
              marginTop: 36,
              textAlign: "center",
              textDecoration: "none",
              border: `2px solid ${C.navy}`,
              borderRadius: 14,
              padding: phone ? "16px 14px" : "20px 24px",
              fontSize: phone ? 17 : 21,
              fontWeight: 800,
              background: hover ? C.swirlDeep : C.navy,
              color: hover ? C.navy : C.white,
              transition: "background .15s, color .15s",
            }}
          >
            Book Your Demo Class Today →
          </a>
        </div>
      </div>
    </section>
  );
}