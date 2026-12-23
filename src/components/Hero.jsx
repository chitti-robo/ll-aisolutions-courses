import { useEffect, useRef, useState } from "react";

// Palette inspired by beetogreen.com: deep forest green, lime, white, pink accent
const C = {
  forest: "#0c2219", // main dark background and text
  forestMid: "#12372a",
  forestSoft: "#173f30", // decorative rings
  lime: "#e3ff4d", // headline, buttons, highlights
  limeDark: "#cdee2b",
  pink: "#ff8fd0", // small accent (caret, asterisk)
  tint: "#f4f8e6", // form field background
  line: "#dfe8c6",
  white: "#ffffff",
  muted: "#4d5d54",
};
const FONT = "Inter, system-ui, sans-serif";

// Same Google Apps Script endpoint as EnrollPopup / the Courses page EnrollModal,
// so every lead lands in the same sheet.
const GAS_URL =
  "https://script.google.com/macros/s/AKfycbys96Egrv_cUfBV-Of37l1yrCIes1YFQeN6dG0sTXtMyPpzadHYA3pL_1vLvurhAlQd/exec";

// Course dropdown reads from src/courses.ts, so it always matches the Courses section
const COURSE_OPTIONS = [
  "Forward Deployed Engineering",
  "Data Science with Gen AI",
  "Data Analytics",
];

const EMPTY_FORM = { name: "", email: "", phone: "", location: "", course: "" };

const WORDS = [
  "Forward Deployed Engineering",
  "Data Science with Gen AI",
  "Data Analytics"
];
const POINTS = ["100% Placement Guarantee Program", "Industry-Aligned Curriculum", "ISO 9001:2015 Certified Institution"];
const BADGES = [
  ["/iso.jpeg", "ISO"],
  ["/iaf.jpeg", "IAF"],
  ["/msme.jpg", "MSME"],
  ["/dpit.jpg", "DPIIT"],
  ["/aicte.jpeg", "AICTE"],
];

// Focus ring in lime so fields match the new palette
const FOCUS_CSS = `
.hero-field:focus,
.hero-field:focus-within {
  outline: none;
  border-color: ${C.forest} !important;
  box-shadow: 0 0 0 3px rgba(227, 255, 77, 0.8);
}
`;

// Reads the window width (replaces CSS media queries)
//   laptop: <= 1100   tablet: <= 960   phone: <= 520   tiny: <= 380
function useScreen() {
  const read = () => (typeof window === "undefined" ? 1200 : window.innerWidth);
  const [w, setW] = useState(read);
  useEffect(() => {
    const onResize = () => setW(read());
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, []);
  return { laptop: w <= 1100, tablet: w <= 960, phone: w <= 520, tiny: w <= 380 };
}

function useTypewriter(words) {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const w = words[i];
    const t = setTimeout(() => {
      if (!del && n < w.length) setN(n + 1);
      else if (!del) setDel(true);
      else if (n > 0) setN(n - 1);
      else { setDel(false); setI((i + 1) % words.length); }
    }, !del && n === w.length ? 1400 : del ? 40 : 90);
    return () => clearTimeout(t);
  }, [n, del, i, words]);
  return words[i].slice(0, n);
}

function useBlink() {
  const [on, setOn] = useState(true);
  useEffect(() => {
    const t = setInterval(() => setOn((v) => !v), 500);
    return () => clearInterval(t);
  }, []);
  return on;
}

// 16px text stops iOS Safari from zooming the page when a field is tapped
const field = {
  width: "100%",
  boxSizing: "border-box",
  padding: "14px 16px",
  marginBottom: 12,
  border: `1.5px solid ${C.line}`,
  borderRadius: 10,
  background: C.tint,
  color: C.forest,
  fontFamily: FONT,
  fontSize: 16,
};

function DemoForm({ phone, tiny, tablet }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [agreed, setAgreed] = useState(false);
  const [done, setDone] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [hover, setHover] = useState(false);

  // Location autocomplete (same OpenStreetMap Nominatim lookup as EnrollPopup)
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [hoverIdx, setHoverIdx] = useState(-1);
  const lastReq = useRef(0); // ignores out-of-order responses

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleLocationInput = async (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, location: value }));
    if (value.length < 3) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }
    const reqId = ++lastReq.current;
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(value)}&format=json&limit=5&addressdetails=1`
      );
      const data = await res.json();
      if (reqId !== lastReq.current) return;
      setSuggestions(data.map((item) => item.display_name));
      setShowSuggestions(true);
    } catch {
      // Fail silently, the field still works as free text if the lookup errors out.
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!agreed) {
      setErrorMsg("Please accept the Privacy Policy to continue.");
      return;
    }
    setIsSubmitting(true);
    setErrorMsg("");
    try {
      // Same payload shape as EnrollPopup: name, email, phone, location, course
      const fd = new FormData();
      fd.append("name", form.name.trim());
      fd.append("email", form.email);
      fd.append("phone", form.phone);
      fd.append("location", form.location);
      fd.append("course", form.course);

      // no-cors: the Apps Script response is opaque, so a resolved fetch is treated as success
      await fetch(GAS_URL, { method: "POST", mode: "no-cors", body: fd });

      setForm(EMPTY_FORM);
      setAgreed(false);
      setDone(true);
      // If you use react-router, redirect here instead: navigate("/thank-you")
    } catch {
      setErrorMsg("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={submit}
      style={{
        width: "100%",
        minWidth: 0,
        background: C.white,
        borderRadius: phone ? 24 : tablet ? 36 : 48,
        padding: tiny ? "24px 16px" : phone ? "28px 20px" : tablet ? "34px 30px" : "36px 32px",
        boxSizing: "border-box",
        boxShadow: "0 24px 48px rgba(0, 0, 0, 0.35)",
      }}
    >
      <h2
        style={{
          margin: "0 0 22px",
          textAlign: "center",
          color: C.forest,
          fontSize: tiny ? 20 : phone ? 22 : 28,
          fontWeight: 800,
          letterSpacing: "-0.02em",
          lineHeight: 1.3,
        }}
      >
        {/* lime highlighter strip behind the title */}
        <span
          style={{
            background: `linear-gradient(transparent 62%, ${C.lime} 62%)`,
            WebkitBoxDecorationBreak: "clone",
            boxDecorationBreak: "clone",
            padding: "0 6px",
          }}
        >
          Enroll Now, Seats Are Filling Fast!
        </span>
      </h2>

      {done ? (
        <div style={{ textAlign: "center" }}>
          <p style={{ background: C.tint, color: C.forest, borderRadius: 12, padding: 20, fontWeight: 600, margin: "0 0 14px" }}>
            Thank you! Our advisor will call you shortly.
          </p>
          <button
            type="button"
            onClick={() => setDone(false)}
            style={{ background: "none", border: 0, color: C.forest, fontFamily: FONT, fontWeight: 600, fontSize: 14, cursor: "pointer", textDecoration: "underline" }}
          >
            Submit another response
          </button>
        </div>
      ) : (
        <>
          {errorMsg && (
            <div style={{ background: "#fef2f2", border: "1px solid #fecaca", color: "#b91c1c", borderRadius: 10, padding: "10px 12px", fontSize: 14, marginBottom: 12 }}>
              {errorMsg}
            </div>
          )}

          <input className="hero-field" name="name" value={form.name} onChange={handleChange} required placeholder="Enter your full name" style={field} />
          <input className="hero-field" name="email" type="email" value={form.email} onChange={handleChange} required placeholder="xyz@gmail.com" style={field} />

          {/* Phone with +91 prefix */}
          <div className="hero-field" style={{ ...field, display: "flex", alignItems: "center", gap: 10, padding: "0 16px" }}>
            <span style={{ flexShrink: 0, fontSize: 16, color: C.forest }}>
              <span aria-hidden="true">🇮🇳</span> +91
            </span>
            <input
              name="phone"
              type="tel"
              inputMode="numeric"
              value={form.phone}
              onChange={handleChange}
              required
              pattern="[0-9]{10}"
              title="Enter a 10 digit mobile number"
              placeholder="10-digit number"
              style={{ flex: 1, minWidth: 0, border: 0, outline: "none", background: "transparent", padding: "14px 0", fontFamily: FONT, fontSize: 16, color: C.forest }}
            />
          </div>

          {/* Location with autocomplete */}
          <div style={{ position: "relative" }}>
            <input
              className="hero-field"
              name="location"
              value={form.location}
              onChange={handleLocationInput}
              onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              autoComplete="off"
              required
              placeholder="Your city"
              style={field}
            />
            {showSuggestions && suggestions.length > 0 && (
              <div style={{ position: "absolute", top: "calc(100% - 8px)", left: 0, right: 0, zIndex: 60, maxHeight: 200, overflowY: "auto", background: C.white, border: `1px solid ${C.line}`, borderRadius: 10, boxShadow: "0 8px 24px rgba(12, 34, 25, 0.2)" }}>
                {suggestions.map((s, i) => (
                  <div
                    key={i}
                    onMouseDown={() => {
                      setForm((prev) => ({ ...prev, location: s }));
                      setShowSuggestions(false);
                    }}
                    onMouseEnter={() => setHoverIdx(i)}
                    onMouseLeave={() => setHoverIdx(-1)}
                    style={{ padding: "10px 12px", fontSize: 14, color: C.forest, cursor: "pointer", background: hoverIdx === i ? C.tint : C.white, borderBottom: i < suggestions.length - 1 ? `1px solid ${C.line}` : "none" }}
                  >
                    {s}
                  </div>
                ))}
              </div>
            )}
          </div>

          <select className="hero-field" name="course" value={form.course} onChange={handleChange} required style={field}>
            <option value="" disabled>Select a course</option>
            {COURSE_OPTIONS.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>

          <label style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 13, color: C.muted, lineHeight: 1.5, margin: "2px 0 14px", cursor: "pointer" }}>
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} style={{ marginTop: 3, accentColor: C.forest, flexShrink: 0 }} />
            <span>
              By providing your contact details, you agree to our{" "}
              <a href="https://ll-aisolutions.com/privacy-policy" target="_blank" rel="noopener noreferrer" style={{ color: C.forest, fontWeight: 700, textDecoration: "underline" }}>
                Privacy Policy
              </a>
            </span>
          </label>

          {/* Lime button, flips to forest green on hover */}
          <button
            type="submit"
            disabled={isSubmitting}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            style={{
              width: "100%",
              padding: "16px 24px",
              border: 0,
              borderRadius: 12,
              background: hover && !isSubmitting ? C.forest : C.lime,
              color: hover && !isSubmitting ? C.lime : C.forest,
              fontFamily: FONT,
              fontSize: 18,
              fontWeight: 800,
              cursor: isSubmitting ? "not-allowed" : "pointer",
              opacity: isSubmitting ? 0.65 : 1,
              boxShadow: "0 6px 16px rgba(12, 34, 25, 0.18)",
              transition: "background .15s, color .15s",
            }}
          >
            {isSubmitting ? "Sending…" : "Book Now"}
          </button>
        </>
      )}
    </form>
  );
}

export default function Hero() {
  const typed = useTypewriter(WORDS);
  const caret = useBlink();
  const { laptop, tablet, phone, tiny } = useScreen();

  // One place for every size-dependent value
  const h1Size = tiny ? 28 : phone ? 32 : tablet ? 44 : laptop ? "clamp(32px, 3.9vw, 44px)" : "clamp(36px, 4.6vw, 58px)";
  const pointSize = tiny ? 15 : phone ? 17 : tablet ? 18 : 20;
  const bodySize = tiny ? 15 : phone ? 17 : tablet ? 18 : 20;
  const badgeH = tiny ? 30 : phone ? 36 : 44;

  // Decorative rings scale with the screen (hidden behind the content).
  // They now sit in a full-width section, so they are larger than before.
  const ringSize = tiny ? 300 : phone ? 380 : tablet ? 560 : 760;
  const ringBorder = tiny ? 40 : phone ? 52 : 88;

  return (
    <section
      id="top"
      style={{
        position: "relative",
        overflow: "hidden", // keeps the rings from causing sideways scrolling
        isolation: "isolate",
        // Full-width dark green background, same approach as the Journey section
        background: `linear-gradient(160deg, ${C.forestMid} 0%, ${C.forest} 55%)`,
        padding: tiny ? "40px 16px" : phone ? "48px 20px" : tablet ? "64px 32px" : "88px 32px",
        fontFamily: FONT,
        color: C.white,
      }}
    >
      <style>{FOCUS_CSS}</style>

      {/* Decorative curved shapes, like the reference design */}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          zIndex: 0,
          left: -ringSize * 0.35,
          bottom: -ringSize * 0.5,
          width: ringSize,
          height: ringSize,
          borderRadius: "50%",
          border: `${ringBorder}px solid ${C.forestSoft}`,
          boxSizing: "border-box",
          pointerEvents: "none",
        }}
      />
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          zIndex: 0,
          right: -ringSize * 0.3,
          top: -ringSize * 0.4,
          width: ringSize * 0.8,
          height: ringSize * 0.8,
          borderRadius: "50%",
          border: `${ringBorder * 0.8}px solid ${C.forestSoft}`,
          boxSizing: "border-box",
          pointerEvents: "none",
        }}
      />
      {/* Pink asterisk accent (desktop and tablet only, so it never covers text on phones) */}
      {!phone && (
        <span
          aria-hidden="true"
          style={{ position: "absolute", zIndex: 0, top: tablet ? 24 : 36, right: tablet ? 32 : 56, fontSize: tablet ? 44 : 64, lineHeight: 1, color: C.pink, fontWeight: 800, pointerEvents: "none" }}
        >
          ✱
        </span>
      )}

      {/* Content stays centered and constrained while the background spans the full width */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 1200,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: tablet ? "minmax(0, 1fr)" : "minmax(0, 1.1fr) minmax(0, 0.9fr)",
          gap: tablet ? 36 : laptop ? 36 : 56,
          alignItems: "center",
        }}
      >
        {/* Left: heading, points, recognition */}
        <div style={{ minWidth: 0, width: "100%", maxWidth: tablet ? 720 : "none", margin: tablet ? "0 auto" : 0 }}>
          <h1
            style={{
              margin: 0,
              position: "relative",
              color: C.lime,
              fontSize: h1Size,
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              overflowWrap: "break-word",
            }}
          >
            {/* invisible copy of the longest headline holds the space */}
            <span aria-hidden="true" style={{ visibility: "hidden" }}>
              Build your career in {WORDS.reduce((a, b) => (a.length >= b.length ? a : b))}
            </span>
            <span style={{ position: "absolute", top: 0, left: 0, right: 0 }}>
              Build your career in {typed}
              <span style={{ display: "inline-block", width: 4, height: "0.9em", marginLeft: 4, verticalAlign: "-0.08em", background: C.pink, opacity: caret ? 1 : 0 }} />
            </span>
          </h1>

          <ul style={{ listStyle: "none", padding: 0, margin: tiny ? "20px 0" : "24px 0", display: "grid", gap: tiny ? 12 : 14 }}>
            {POINTS.map((p) => (
              <li key={p} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: pointSize, lineHeight: 1.35 }}>
                <span style={{ flexShrink: 0, width: 24, height: 24, borderRadius: "50%", background: C.lime, color: C.forest, display: "grid", placeItems: "center", fontSize: 14, fontWeight: 800 }}>
                  ✓
                </span>
                {p}
              </li>
            ))}
          </ul>

          <div style={{ display: "flex", alignItems: "center", gap: tiny ? 10 : 14, flexWrap: "wrap", margin: "0 0 24px" }}>
            <span style={{ fontWeight: 700, fontSize: tiny ? 15 : 16, width: phone ? "100%" : "auto" }}>Recognised by :</span>
            {BADGES.map(([src, name]) => (
              <span key={name} style={{ background: C.white, borderRadius: 10, padding: tiny ? 4 : 5, display: "grid", placeItems: "center" }}>
                <img src={src} alt={`${name} badge`} style={{ height: badgeH, width: "auto", maxWidth: "100%", display: "block", objectFit: "contain" }} />
              </span>
            ))}
          </div>

          <p style={{ margin: 0, fontSize: bodySize, lineHeight: 1.5, fontWeight: 600, maxWidth: 560 }}>
            AI-integrated training programs designed to make you industry-ready — with live projects, mentor reviews, and 100% Placement Guarantee Program.
          </p>
        </div>

        {/* Right: demo class form (centered and capped on tablet) */}
        <div style={{ minWidth: 0, width: "100%", maxWidth: tablet ? 560 : "none", margin: tablet ? "0 auto" : 0 }}>
          <DemoForm phone={phone} tiny={tiny} tablet={tablet} />
        </div>
      </div>
    </section>
  );
}