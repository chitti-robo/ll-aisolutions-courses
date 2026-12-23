import { useEffect, useRef, useState } from "react";

// Palette taken from the "Impact" reference image (mint + deep green)
const C = {
  navy: "#00543A",   // names, heading
  blue: "#00543A",   // course label, badge text
  indigo: "#0A6B48", // active dot, underline
  sky: "#2E8F69",    // gradient end
  ink: "#00543A",    // quote text
  muted: "#3F7D63",
  star: "#fbbf24",
  white: "#ffffff",
  line: "#B5DBC8",   // card borders, arrows
  bg: "#D5F5E1",     // pale mint background
  shape: "#B5DBC8",  // decorative ribbons
};
const FONT = "Poppins, Inter, system-ui, sans-serif";
const GRAD = `linear-gradient(135deg, ${C.blue}, ${C.sky})`;
const GAP = 24;

// Put each student's real photo in /public/students/ (with their permission).
// If a photo is missing, the card shows a clean initials avatar instead.
export const TESTIMONIALS = [
  {
    name: "Karthik Reddy",
    course: "Data Science",
    photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTageIc-SSS6gX52ERD0fD56EyYr7bx_q_7_Niy7PhrLUBHF7BlXvXFJeU&s=10",
    quote:
      "The instructors explain complex topics in a simple and practical way. The hands-on projects really helped me build confidence.",
  },
  {
    name: "Ariyan Kapoor",
    course: "Quantum Computing",
    photo: "https://fadcdn.s3.ap-south-1.amazonaws.com/media/1498/Lead_image_83685.jpg",
    quote:
      "The qubit and circuit fundamentals were explained in a way that finally made the math click. Loved the lab sessions.",
  },
  {
    name: "Meghana Rao",
    course: "Machine Learning",
    photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcJVMFEY84D1fNZyNII_MvhKD8Z1vCxCsraXh3CjuVRw&s",
    quote:
      "Amazing learning experience! The mentors are very supportive and the placement guidance is genuinely helpful.",
  },
  {
    name: "Vamsi Krishna",
    course: "Gen AI & Agentic AI",
    photo: "https://media.licdn.com/dms/image/v2/D5603AQEtQrorxuLB4w/profile-displayphoto-shrink_200_200/B56ZaXZZLLGkAY-/0/1746296739698?e=2147483647&v=beta&t=4oBOUJkDfaVfOk1IuAd3aMxiBd6fE1Fons2O1QMp4bM",
    quote:
      "I built a working AI agent by the end of the course. The mentors reviewed my code every week and pushed me to ship something real.",
  },
  {
    name: "Harini Chowdary",
    course: "Full Stack Web Development",
    photo: "https://bsmedia.business-standard.com/_media/bs/img/article/2025-07/28/full/1753680191-8789.jpg",
    quote:
      "I started with zero coding experience. The step-by-step projects and doubt-clearing sessions got me to a deployed portfolio site.",
  },
  {
    name: "Arjun Menon",
    course: "Data Analytics",
    photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5fon1GdGAGGXOVGCYZ_y4atCRePD3n5eqMtr6PwkI5Q&s",
    quote:
      "The dashboards and case studies felt like real work, not homework. The placement team helped me prepare for interviews with confidence.",
  },
];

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

// Soft green ribbon, scaled for each screen size (flip rotates it for the opposite corner)
function Ribbon({ size, thick, style, flip }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 300"
      style={{
        position: "absolute",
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

// Multi-colour Google "G" mark
function GoogleG({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label="Google review" style={{ flex: "0 0 auto" }}>
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

function Stars({ size }) {
  return (
    <span role="img" aria-label="5 out of 5 stars" style={{ display: "inline-flex", gap: 3 }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill={C.star} aria-hidden="true">
          <path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2z" />
        </svg>
      ))}
    </span>
  );
}

function Avatar({ name, photo, size }) {
  const [failed, setFailed] = useState(false);
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);
  const ring = { width: size, height: size, borderRadius: "50%", flex: "0 0 auto", boxShadow: "0 0 0 3px #fff, 0 6px 16px rgba(0,84,58,0.18)" };
  if (!photo || failed) {
    return (
      <span
        aria-hidden="true"
        style={{
          ...ring,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          background: GRAD,
          color: C.white,
          fontWeight: 700,
          fontSize: size * 0.34,
        }}
      >
        {initials}
      </span>
    );
  }
  return (
    <img
      src={photo}
      alt={name}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{ ...ring, objectFit: "cover", background: C.bg }}
    />
  );
}

function Card({ t, width, phone, delay }) {
  return (
    <figure
      className="tm-card"
      style={{
        flex: `0 0 ${width}`,
        minWidth: 0,
        margin: 0,
        scrollSnapAlign: "start",
        boxSizing: "border-box",
        background: C.white,
        border: `1px solid ${C.line}`,
        borderRadius: phone ? 20 : 24,
        padding: phone ? "22px 20px 24px" : "28px 28px 30px",
        display: "flex",
        flexDirection: "column",
        gap: 18,
        boxShadow: "0 12px 32px rgba(0, 84, 58, 0.1)",
        animationDelay: `${delay}ms`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Avatar name={t.name} photo={t.photo} size={phone ? 50 : 56} />
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={{ display: "block", fontSize: 18, fontWeight: 700, color: C.navy, lineHeight: 1.3 }}>{t.name}</span>
          <span style={{ display: "block", fontSize: 15, color: C.muted, fontWeight: 500, marginTop: 2 }}>{t.course}</span>
        </span>
        <GoogleG size={phone ? 26 : 30} />
      </div>
      <Stars size={22} />
      <blockquote style={{ margin: 0, flex: 1, fontSize: phone ? 16 : 17, lineHeight: 1.7, color: C.ink }}>
        &ldquo;{t.quote}&rdquo;
      </blockquote>
    </figure>
  );
}

function Arrow({ dir, onClick, style }) {
  return (
    <button
      onClick={onClick}
      className="tm-arrow"
      aria-label={dir === "prev" ? "Previous testimonials" : "Next testimonials"}
      style={{
        width: 48,
        height: 48,
        borderRadius: "50%",
        border: `1px solid ${C.line}`,
        cursor: "pointer",
        background: C.white,
        color: C.navy,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 8px 22px rgba(0, 84, 58, 0.16)",
        flex: "0 0 auto",
        ...style,
      }}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={dir === "prev" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
      </svg>
    </button>
  );
}

export default function Testimonial() {
  const { tablet, phone } = useScreen();
  const n = TESTIMONIALS.length;
  const perView = phone ? 1 : tablet ? 2 : 3;
  const pages = n - perView + 1;
  const cardWidth = `calc((100% - ${GAP * (perView - 1)}px) / ${perView})`;

  const trackRef = useRef(null);
  const idxRef = useRef(0);
  const resumeRef = useRef(null);
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const reduced = () => typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const step = () => {
    const el = trackRef.current;
    if (!el || !el.children[1]) return el ? el.clientWidth : 0;
    return el.children[1].offsetLeft - el.children[0].offsetLeft;
  };

  // Smoothly scroll to a page, wrapping around at both ends
  const goTo = (k) => {
    const el = trackRef.current;
    if (!el) return;
    const target = ((k % pages) + pages) % pages;
    el.scrollTo({ left: target * step(), behavior: reduced() ? "auto" : "smooth" });
  };

  // Keep the dots in sync with native scrolling (swipe, trackpad, arrows)
  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const s = step();
    if (!s) return;
    const k = Math.min(pages - 1, Math.max(0, Math.round(el.scrollLeft / s)));
    if (k !== idxRef.current) {
      idxRef.current = k;
      setIdx(k);
    }
  };

  // Start from the first card when the layout changes
  useEffect(() => {
    const el = trackRef.current;
    if (el) el.scrollTo({ left: 0, behavior: "auto" });
    idxRef.current = 0;
    setIdx(0);
  }, [perView]);

  // Auto-advance, unless hovering, touching or the visitor prefers reduced motion
  useEffect(() => {
    if (paused || reduced()) return;
    const id = setInterval(() => goTo(idxRef.current + 1), 5000);
    return () => clearInterval(id);
  }, [paused, pages]);

  useEffect(() => () => clearTimeout(resumeRef.current), []);

  const onTouchStart = () => {
    clearTimeout(resumeRef.current);
    setPaused(true);
  };
  const onTouchEnd = () => {
    resumeRef.current = setTimeout(() => setPaused(false), 3000);
  };

  // Ribbons scale with the screen
  const ribbon = phone ? 300 : tablet ? 440 : 600;
  const thick = phone ? 52 : 70;

  const dots = (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      {Array.from({ length: pages }).map((_, k) => (
        <button
          key={k}
          onClick={() => goTo(k)}
          aria-label={`Go to testimonials page ${k + 1}`}
          aria-current={k === idx}
          style={{
            height: 12,
            width: k === idx ? 36 : 12,
            borderRadius: 999,
            border: "none",
            padding: 0,
            cursor: "pointer",
            background: k === idx ? C.indigo : C.line,
            transition: "width .3s ease, background .3s ease",
          }}
        />
      ))}
    </div>
  );

  return (
    <section
      id="testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      style={{
        position: "relative",
        overflow: "hidden",
        fontFamily: FONT,
        background: C.bg,
      }}
    >
      <style>{`
        @keyframes tmFade { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
        .tm-card { animation: tmFade .6s ease both; transition: transform .3s ease, box-shadow .3s ease; }
        .tm-card:hover { transform: translateY(-6px); box-shadow: 0 22px 44px rgba(0, 84, 58, 0.2); }
        .tm-arrow { transition: transform .2s ease, background .2s ease, color .2s ease; }
        .tm-arrow:hover { background: #00543A !important; color: #fff !important; transform: scale(1.06); }
        .tm-track::-webkit-scrollbar { display: none; }
        @media (prefers-reduced-motion: reduce) {
          .tm-card { animation: none; }
          .tm-card, .tm-arrow { transition: none; }
          .tm-track { scroll-behavior: auto !important; }
        }
      `}</style>

      {/* Decorative ribbons (behind the content, never block taps) */}
      <Ribbon size={ribbon} thick={thick} style={{ top: -ribbon * 0.12, left: -ribbon * 0.22 }} />
      <Ribbon size={ribbon} thick={thick} flip style={{ bottom: -ribbon * 0.12, right: -ribbon * 0.22 }} />

      <div
        style={{
          position: "relative",
          maxWidth: 1240,
          margin: "0 auto",
          padding: phone ? "56px 16px 48px" : tablet ? "72px 28px 64px" : "96px 28px 88px",
          boxSizing: "border-box",
        }}
      >
        {/* Heading */}
        <div style={{ textAlign: "center" }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 22px",
              borderRadius: 999,
              background: "rgba(0, 84, 58, 0.1)",
              color: C.blue,
              fontWeight: 600,
              fontSize: phone ? 15 : 16,
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill={C.blue} aria-hidden="true">
              <path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-6l-5 4v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm4 5v2h8V8H8Zm0 4v2h5v-2H8Z" />
            </svg>
            Student Testimonials
          </span>
          <h2
            style={{
              margin: phone ? "18px 0 0" : "22px 0 0",
              fontSize: phone ? 34 : tablet ? 48 : 60,
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              color: C.navy,
            }}
          >
            Love from our{" "}
            <span style={{ position: "relative", display: "inline-block" }}>
              <span style={{ background: GRAD, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", WebkitTextFillColor: "transparent" }}>
                students
              </span>
              <svg
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                aria-hidden="true"
                style={{ position: "absolute", left: 0, right: 0, bottom: -10, width: "100%", height: phone ? 8 : 12 }}
              >
                <path d="M2 8 C 50 2, 120 2, 198 6" fill="none" stroke={C.indigo} strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </h2>
          <p style={{ margin: phone ? "22px 0 0" : "28px 0 0", fontSize: phone ? 16 : 18, color: C.muted, lineHeight: 1.6 }}>
            Real feedback from learners across our course catalog.
          </p>
        </div>

        {/* Smooth scrolling track */}
        <div style={{ position: "relative", marginTop: phone ? 28 : 44 }}>
          <div
            ref={trackRef}
            className="tm-track"
            role="region"
            aria-label="Student testimonials"
            tabIndex={0}
            onScroll={onScroll}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            style={{
              display: "flex",
              gap: GAP,
              overflowX: "auto",
              scrollSnapType: "x mandatory",
              scrollBehavior: "smooth",
              scrollPaddingLeft: 8,
              WebkitOverflowScrolling: "touch",
              scrollbarWidth: "none",
              padding: "16px 8px 36px",
              margin: "-16px 0 -36px",
              outline: "none",
            }}
          >
            {TESTIMONIALS.map((t, k) => (
              <Card key={t.name} t={t} width={cardWidth} phone={phone} delay={k * 90} />
            ))}
          </div>

          {!phone && (
            <>
              <Arrow dir="prev" onClick={() => goTo(idx - 1)} style={{ position: "absolute", left: -20, top: "50%", transform: "translateY(-50%)" }} />
              <Arrow dir="next" onClick={() => goTo(idx + 1)} style={{ position: "absolute", right: -20, top: "50%", transform: "translateY(-50%)" }} />
            </>
          )}
        </div>

        {/* Controls */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 20, marginTop: phone ? 40 : 48 }}>
          {phone && <Arrow dir="prev" onClick={() => goTo(idx - 1)} style={{ width: 44, height: 44 }} />}
          {dots}
          {phone && <Arrow dir="next" onClick={() => goTo(idx + 1)} style={{ width: 44, height: 44 }} />}
        </div>
      </div>
    </section>
  );
}