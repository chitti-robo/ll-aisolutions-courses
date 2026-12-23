import { useEffect, useRef, useState } from "react";
import { ENROLL_OPTIONS } from "../courses";
import { PHONE } from "../data.js";

// Self-contained contact section: all styles are inline.
// Palette taken from the purple + peach "La plus grande marketplace" reference image
const C = {
  navy: "#2A0F55",   // dark text on light surfaces
  blue: "#4B1A96",   // deep purple: links, focus, gradient start
  soft: "#7A4CC8",   // light purple: rings, dots, gradient end
  tint: "#FFF1EA",   // soft peach: fields, stage backdrop
  line: "#F3D7CB",   // peach borders
  white: "#ffffff",
  muted: "#5D4D7D",  // body text on light surfaces
  peach: "#FBCDBD",  // headings and text on the purple section
  shape: "#5C2AA8",  // decorative ribbons on the purple section
  purple: "#4B1A96", // section background
};
const FONT = "Poppins, Inter, system-ui, sans-serif";
const FIELD_LINE = "#F3D7CB";

const IMG = "https://res.cloudinary.com/dsg6jkvon/image/upload/v1791872555/cta_zglhnq.png";

// Same Google Apps Script endpoint as the Hero form, so every lead lands in the same sheet.
const GAS_URL =
  "https://script.google.com/macros/s/AKfycbys96Egrv_cUfBV-Of37l1yrCIes1YFQeN6dG0sTXtMyPpzadHYA3pL_1vLvurhAlQd/exec";

const COURSE_OPTIONS = ENROLL_OPTIONS;
const EMPTY_FORM = { name: "", email: "", phone: "", location: "", course: "" };

const ADDRESS = "5th Floor, Draper Startup House Building, Rajiv Gandhi Nagar, Gachibowli, Hyderabad, Telangana 500032";

// Reads the window width (replaces CSS media queries)
function useScreen() {
  const [w, setW] = useState(typeof window === "undefined" ? 1200 : window.innerWidth);
  useEffect(() => {
    const onResize = () => setW(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return { tablet: w <= 960, phone: w <= 520 };
}

const gradientText = {
  background: `linear-gradient(90deg, ${C.blue} 0%, ${C.soft} 100%)`,
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
  color: "transparent",
};

// Same gradient idea for the heading on the dark purple section
const gradientOnDark = {
  background: `linear-gradient(90deg, ${C.peach} 0%, #ffffff 100%)`,
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
  color: "transparent",
};

// 16px text stops iOS Safari from zooming the page when a field is tapped
const field = {
  width: "100%",
  boxSizing: "border-box",
  padding: "15px 16px",
  marginBottom: 14,
  border: `1.5px solid ${FIELD_LINE}`,
  borderRadius: 14,
  background: C.tint,
  color: C.navy,
  fontFamily: FONT,
  fontSize: 16,
  outline: "none",
  transition: "border-color .15s, box-shadow .15s",
};

// Blue focus ring for every field
const ring = {
  onFocus: (e) => {
    e.currentTarget.style.borderColor = C.blue;
    e.currentTarget.style.boxShadow = "0 0 0 4px rgba(42, 15, 85, 0.12)";
  },
  onBlur: (e) => {
    e.currentTarget.style.borderColor = FIELD_LINE;
    e.currentTarget.style.boxShadow = "none";
  },
};

// Soft ribbon, scaled for each screen size (flip rotates it for the opposite corner)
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

// ---------------------------------------------------------------------------
// Stage behind the student image (stat chips + speech bubble float, stars blink)
// ---------------------------------------------------------------------------
const STAGE_CSS = `
@keyframes llFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
@keyframes llTwinkle { 0%,100% { opacity: .2; transform: scale(.65) rotate(0deg); } 50% { opacity: 1; transform: scale(1.2) rotate(25deg); } }
.ll-float { animation: llFloat 5s ease-in-out infinite; }
.ll-twinkle { animation: llTwinkle 3s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ll-float, .ll-twinkle { animation: none; } }
`;

const Sparkle = ({ size = 22, color = C.blue, style, delay = 0, duration = 3 }) => (
  <svg
    className="ll-twinkle"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    aria-hidden="true"
    style={{ position: "absolute", animationDelay: `${delay}s`, animationDuration: `${duration}s`, ...style }}
  >
    <path d="M12 0 C12.8 7 17 11.2 24 12 C17 12.8 12.8 17 12 24 C11.2 17 7 12.8 0 12 C7 11.2 11.2 7 12 0Z" fill={color} />
  </svg>
);

// Floating glass stat chip
const Chip = ({ children, style, delay = 0, duration = 5, small = false }) => (
  <div
    className="ll-float"
    style={{
      position: "absolute",
      display: "flex",
      alignItems: "center",
      gap: small ? 8 : 10,
      padding: small ? "7px 11px" : "10px 16px",
      borderRadius: small ? 12 : 16,
      background: "rgba(255,255,255,0.8)",
      backdropFilter: "blur(10px)",
      WebkitBackdropFilter: "blur(10px)",
      border: `1px solid ${C.line}`,
      boxShadow: "0 14px 30px rgba(0,56,106,0.14)",
      fontFamily: FONT,
      color: C.navy,
      zIndex: 4,
      animationDelay: `${delay}s`,
      animationDuration: `${duration}s`,
      ...style,
    }}
  >
    {children}
  </div>
);

function StudentStage({ phone, tablet }) {
  const s = phone ? 0.75 : 1;
  const statSize = phone ? 16 : tablet ? 20 : 22;
  const labelSize = phone ? 10 : 12;

  return (
    <div
      style={{
        position: "relative",
        flex: 1,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        borderRadius: phone ? 24 : 32,
        border: `1px solid ${C.line}`,
        boxShadow: "0 24px 60px rgba(42, 15, 85, 0.14)",
        overflow: "hidden",
        minHeight: phone ? 360 : 440,
        background: `linear-gradient(160deg, #ffffff 0%, ${C.tint} 45%, ${C.line} 100%)`,
      }}
    >
      <style>{STAGE_CSS}</style>

      {/* dotted texture */}
      <div
        style={{
          position: "absolute", inset: 0, zIndex: 0, opacity: 0.55,
          backgroundImage: `radial-gradient(${C.soft}33 1.2px, transparent 1.2px)`,
          backgroundSize: "22px 22px",
          WebkitMaskImage: "radial-gradient(circle at 50% 55%, #000 0%, transparent 72%)",
          maskImage: "radial-gradient(circle at 50% 55%, #000 0%, transparent 72%)",
        }}
      />

      {/* soft colour blobs */}
      <div style={{ position: "absolute", top: "-8%", left: "-10%", width: "55%", aspectRatio: "1", borderRadius: "50%", background: `radial-gradient(circle, ${C.soft}66 0%, transparent 70%)`, filter: "blur(30px)", zIndex: 0 }} />
      <div style={{ position: "absolute", bottom: "-12%", right: "-12%", width: "65%", aspectRatio: "1", borderRadius: "50%", background: `radial-gradient(circle, ${C.blue}55 0%, transparent 70%)`, filter: "blur(36px)", zIndex: 0 }} />

      {/* spotlight halo behind her */}
      <div style={{ position: "absolute", left: "50%", bottom: "6%", width: "78%", aspectRatio: "1", transform: "translateX(-50%)", borderRadius: "50%", background: `radial-gradient(circle, #ffffffcc 0%, ${C.tint}00 68%)`, zIndex: 1 }} />

      {/* rings: the SVG scales to fit the stage, so every ring is always fully visible */}
      <svg
        viewBox="-60 0 520 400"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 1 }}
      >
        <defs>
          <linearGradient id="llOrbit" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={C.blue} stopOpacity="0.15" />
            <stop offset="50%" stopColor={C.soft} stopOpacity="0.9" />
            <stop offset="100%" stopColor={C.navy} stopOpacity="0.35" />
          </linearGradient>
        </defs>
        {/* inner solid ring */}
        <circle cx="200" cy="200" r="120" fill="none" stroke={C.soft} strokeOpacity="0.4" strokeWidth="1.5" />
        {/* outer dashed ring */}
        <circle cx="200" cy="200" r="168" fill="none" stroke={C.soft} strokeOpacity="0.55" strokeWidth="1.6" strokeDasharray="4 10" strokeLinecap="round" />
        <circle cx="200" cy="32" r="5" fill={C.navy} />
        {/* tilted orbit with glow dot */}
        <g transform="rotate(-22 200 200)">
          <ellipse cx="200" cy="200" rx="240" ry="85" fill="none" stroke="url(#llOrbit)" strokeWidth="2.4" />
          <circle cx="-40" cy="200" r="7" fill={C.blue} />
          <circle cx="-40" cy="200" r="14" fill={C.soft} opacity="0.3" />
        </g>
      </svg>

      {/* crown doodle + sparkles */}
      <svg width={54 * s} height={46 * s} viewBox="0 0 54 46" fill="none" stroke={C.blue} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", top: phone ? "7%" : "9%", left: phone ? "14%" : "30%", zIndex: 2 }}>
        <path d="M6 38 L10 12 L22 26 L27 6 L32 26 L44 12 L48 38 Z" />
      </svg>
      <Sparkle size={26 * s} color={C.blue} duration={2.8} style={{ top: "47%", right: "5%", zIndex: 2 }} />
      <Sparkle size={16 * s} color={C.soft} delay={0.7} duration={3.4} style={{ top: "42%", left: "9%", zIndex: 2 }} />
      <Sparkle size={20 * s} color={C.navy} delay={1.3} duration={3.1} style={{ bottom: "36%", left: "20%", zIndex: 2 }} />
      <Sparkle size={12 * s} color={C.blue} delay={0.3} duration={2.6} style={{ top: "12%", left: "10%", zIndex: 2 }} />

      {/* the girl */}
      <img
        src={IMG}
        alt="Smiling student holding notebooks"
        loading="lazy"
        onError={(e) => { e.currentTarget.style.display = "none"; }}
        style={{
          position: "relative", zIndex: 3, display: "block", width: "100%", height: "auto",
          maxHeight: phone ? 340 : 480, objectFit: "contain", objectPosition: "bottom center",
          filter: "drop-shadow(0 20px 28px rgba(0,56,106,0.22))",
        }}
      />

      {/* speech bubble: floats in the free space right of her head, tail points at her */}
      <div
        className="ll-float"
        style={{
          animationDuration: "6.5s", animationDelay: "0.6s",
          position: "absolute", top: phone ? "5%" : "13%", right: phone ? "3%" : "3.5%", zIndex: 5,
          width: phone ? 112 : tablet ? 140 : 156, boxSizing: "border-box",
          background: C.white, border: `1.5px solid ${C.navy}`, borderRadius: 16,
          padding: phone ? "8px 10px" : "11px 14px", fontFamily: FONT, fontSize: phone ? 11 : 13, fontWeight: 700,
          lineHeight: 1.35, color: C.navy, boxShadow: "0 10px 24px rgba(0,56,106,0.16)",
        }}
      >
        Learn. Grow.<br />
        <span style={gradientText}>Build your future with AI</span>
        <span
          aria-hidden="true"
          style={{ position: "absolute", left: -8, bottom: 14, width: 14, height: 14, background: C.white, borderLeft: `1.5px solid ${C.navy}`, borderBottom: `1.5px solid ${C.navy}`, transform: "rotate(45deg)" }}
        />
      </div>

      {/* floating stat chips, set at different heights so they read as floating */}
      <Chip small={phone} duration={5} style={{ left: phone ? "4%" : "4%", bottom: phone ? "22%" : "24%" }}>
        <span style={{ fontSize: statSize, fontWeight: 800, ...gradientText }}>4.9/5</span>
        <span style={{ fontSize: labelSize, color: C.muted, lineHeight: 1.2 }}>Student<br />rating</span>
      </Chip>
      <Chip small={phone} delay={1.4} duration={6} style={{ right: "4%", bottom: phone ? "7%" : "8%" }}>
        <span style={{ fontSize: statSize, fontWeight: 800, ...gradientText }}>90%</span>
        <span style={{ fontSize: labelSize, color: C.muted, lineHeight: 1.2 }}>Placement<br />support</span>
      </Chip>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Lead form (same backend as the Hero form: Google Apps Script + city lookup)
// ---------------------------------------------------------------------------
export function LeadForm({ title = "Book your demo class", btn = "Book Demo Class", phone = false }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [agreed, setAgreed] = useState(false);
  const [done, setDone] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [hover, setHover] = useState(false);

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
      // Fail silently, the field still works as free text.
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
    } catch {
      setErrorMsg("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Last two words of the title get the gradient
  const words = title.split(" ");
  const lead = words.slice(0, -2).join(" ");
  const accent = words.slice(-2).join(" ");

  return (
    <form
      onSubmit={submit}
      style={{
        background: C.white,
        border: `1px solid ${C.line}`,
        borderRadius: phone ? 24 : 32,
        padding: phone ? "28px 18px 24px" : "40px 36px 34px",
        boxSizing: "border-box",
        boxShadow: "0 24px 60px rgba(42, 15, 85, 0.12)",
        fontFamily: FONT,
        color: C.navy,
      }}
    >
      <h3 style={{ margin: 0, fontSize: phone ? 26 : 32, fontWeight: 800, lineHeight: 1.15, letterSpacing: "-0.02em" }}>
        {lead} <span style={gradientText}>{accent}</span>
      </h3>
      <p style={{ margin: "10px 0 26px", color: C.muted, fontSize: phone ? 15 : 16, lineHeight: 1.6 }}>
        Fill in your details and our team will get in touch with you.
      </p>

      {done ? (
        <div style={{ textAlign: "center", padding: "6px 0" }}>
          <p style={{ background: C.tint, color: C.navy, borderRadius: 14, padding: 22, fontWeight: 600, margin: "0 0 14px" }}>
            Thank you! Our advisor will call you shortly.
          </p>
          <button
            type="button"
            onClick={() => setDone(false)}
            style={{ background: "none", border: 0, color: C.blue, fontFamily: FONT, fontWeight: 600, fontSize: 14, cursor: "pointer", textDecoration: "underline" }}
          >
            Submit another response
          </button>
        </div>
      ) : (
        <>
          {errorMsg && (
            <div style={{ background: "#fef2f2", border: "1px solid #fecaca", color: "#b91c1c", borderRadius: 10, padding: "10px 12px", fontSize: 14, marginBottom: 14 }}>
              {errorMsg}
            </div>
          )}

          <input name="name" value={form.name} onChange={handleChange} required placeholder="Full name" style={field} {...ring} />
          <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="Email" style={field} {...ring} />

          {/* Phone with +91 prefix */}
          <div style={{ ...field, display: "flex", alignItems: "center", gap: 10, padding: "0 16px" }} {...ring}>
            <span style={{ flexShrink: 0, fontSize: 16, color: C.navy, fontWeight: 600 }}>+91</span>
            <input
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              required
              pattern="[0-9]{10}"
              title="Enter a 10 digit mobile number"
              placeholder="10-digit number"
              style={{ flex: 1, minWidth: 0, border: 0, outline: "none", background: "transparent", padding: "15px 0", fontFamily: FONT, fontSize: 16, color: C.navy }}
            />
          </div>

          {/* Location with autocomplete */}
          <div style={{ position: "relative" }}>
            <input
              name="location"
              value={form.location}
              onChange={handleLocationInput}
              onFocus={(e) => {
                ring.onFocus(e);
                if (suggestions.length > 0) setShowSuggestions(true);
              }}
              onBlur={(e) => {
                ring.onBlur(e);
                setTimeout(() => setShowSuggestions(false), 200);
              }}
              autoComplete="off"
              required
              placeholder="Your city"
              style={field}
            />
            {showSuggestions && suggestions.length > 0 && (
              <div style={{ position: "absolute", top: "calc(100% - 10px)", left: 0, right: 0, zIndex: 60, maxHeight: 200, overflowY: "auto", background: C.white, border: `1px solid ${C.line}`, borderRadius: 12, boxShadow: "0 8px 24px rgba(42, 15, 85, 0.18)" }}>
                {suggestions.map((s, i) => (
                  <div
                    key={i}
                    onMouseDown={() => {
                      setForm((prev) => ({ ...prev, location: s }));
                      setShowSuggestions(false);
                    }}
                    onMouseEnter={() => setHoverIdx(i)}
                    onMouseLeave={() => setHoverIdx(-1)}
                    style={{ padding: "10px 12px", fontSize: 14, color: C.navy, cursor: "pointer", background: hoverIdx === i ? C.tint : C.white, borderBottom: i < suggestions.length - 1 ? `1px solid ${C.line}` : "none" }}
                  >
                    {s}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Program select */}
          <div style={{ position: "relative" }}>
            <select
              name="course"
              value={form.course}
              onChange={handleChange}
              required
              style={{ ...field, appearance: "none", WebkitAppearance: "none", paddingRight: 44, cursor: "pointer", color: form.course ? C.navy : C.muted }}
              {...ring}
            >
              <option value="" disabled>Preferred program</option>
              {COURSE_OPTIONS.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.navy} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", right: 16, top: 17, pointerEvents: "none" }}>
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>

          <label style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 13, color: C.muted, lineHeight: 1.5, margin: "2px 0 20px", cursor: "pointer" }}>
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} style={{ marginTop: 3, accentColor: C.blue, flexShrink: 0 }} />
            <span>
              By providing your contact details, you agree to our{" "}
              <a href="https://ll-aisolutions.com/privacy-policy" target="_blank" rel="noopener noreferrer" style={{ color: C.blue, fontWeight: 600 }}>
                Privacy Policy
              </a>
            </span>
          </label>

          <button
            type="submit"
            disabled={isSubmitting}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            style={{
              width: "100%",
              padding: "17px 24px",
              border: 0,
              borderRadius: 16,
              background: `linear-gradient(90deg, ${C.blue} 0%, ${C.navy} 100%)`,
              color: C.white,
              fontFamily: FONT,
              fontSize: 18,
              fontWeight: 700,
              cursor: isSubmitting ? "not-allowed" : "pointer",
              opacity: isSubmitting ? 0.65 : 1,
              boxShadow: hover && !isSubmitting ? "0 16px 30px rgba(42, 15, 85, 0.4)" : "0 10px 22px rgba(42, 15, 85, 0.28)",
              transform: hover && !isSubmitting ? "translateY(-2px)" : "none",
              transition: "all .18s",
            }}
          >
            {isSubmitting ? "Sending…" : `${btn}  →`}
          </button>
        </>
      )}
    </form>
  );
}

// ---------------------------------------------------------------------------
// Contact section
// ---------------------------------------------------------------------------
export function Contact() {
  const { tablet, phone } = useScreen();
  const digits = PHONE.replace(/\D/g, "");

  // Ribbons scale with the screen
  const ribbon = phone ? 300 : tablet ? 440 : 600;
  const thick = phone ? 52 : 70;

  return (
    <section
      id="contact"
      style={{
        position: "relative",
        overflow: "hidden",
        isolation: "isolate",
        fontFamily: FONT,
        color: C.peach,
        padding: tablet ? "56px 0 64px" : "96px 0",
        background: C.purple,
      }}
    >
      {/* Decorative ribbons (behind the content, never block taps) */}
      <Ribbon size={ribbon} thick={thick} style={{ top: -ribbon * 0.12, left: -ribbon * 0.22 }} />
      <Ribbon size={ribbon} thick={thick} flip style={{ bottom: -ribbon * 0.12, right: -ribbon * 0.22 }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 1240, margin: "0 auto", padding: phone ? "0 16px" : "0 28px", boxSizing: "border-box" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: tablet ? "minmax(0, 1fr)" : "minmax(0, 1.05fr) minmax(0, 0.95fr)",
            gridTemplateRows: tablet ? "auto" : "auto 1fr",
            columnGap: tablet ? 0 : 64,
            rowGap: tablet ? 32 : 36,
            alignItems: "start",
          }}
        >
          {/* Text */}
          <div style={tablet ? { textAlign: "center", maxWidth: 640, margin: "0 auto" } : { gridColumn: 1, gridRow: 1 }}>
            <span style={{ display: "block", color: C.peach, fontWeight: 700, fontSize: 13, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 14 }}>
              Free demo class
            </span>
            <h2 style={{ margin: 0, fontSize: phone ? 34 : "clamp(36px, 4.2vw, 54px)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.03em" }}>
              Ready to level up <span style={gradientOnDark}>your learning?</span>
            </h2>
            <p style={{ margin: "18px 0 0", fontSize: phone ? 16 : 19, lineHeight: 1.65, color: C.peach, opacity: 0.92, maxWidth: 520, marginLeft: tablet ? "auto" : 0, marginRight: tablet ? "auto" : 0 }}>
              Get access to live classes, mentor feedback, and 100% Placement Guarantee Program tailored to your path.
            </p>
          </div>

          {/* Image stage + contact details */}
          <div style={tablet ? { maxWidth: 520, width: "100%", margin: "0 auto" } : { gridColumn: 1, gridRow: 2, display: "flex", flexDirection: "column", gap: 20, height: "100%" }}>
            <StudentStage phone={phone} tablet={tablet} />

            {/* paddingLeft keeps the address clear of the floating WhatsApp button */}
            <p style={{ margin: tablet ? "20px 0 0" : 0, paddingLeft: tablet ? 0 : 56, textAlign: tablet ? "center" : "left", fontSize: 15, lineHeight: 1.65, color: C.peach }}>
              {ADDRESS}
              <br />
              Prefer to talk? Call{" "}
              <a href={`tel:+${digits}`} style={{ color: C.white, fontWeight: 700, textDecoration: "none" }}>
                {PHONE}
              </a>
            </p>
          </div>

          {/* Form */}
          <div style={tablet ? { maxWidth: 640, width: "100%", margin: "0 auto", minWidth: 0 } : { gridColumn: 2, gridRow: "1 / span 2", minWidth: 0, alignSelf: "center" }}>
            <LeadForm phone={phone} />
          </div>
        </div>
      </div>
    </section>
  );
}