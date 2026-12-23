import { useEffect, useRef, useState } from "react";
import { COURSES, ENROLL_OPTIONS } from "../courses";

// Palette sampled from ll-aisolutions.com
const C = {
  navy: "#14213d",
  blue: "#365cb1",
  tint: "#eef2fb",
  line: "#eef0f3",
  white: "#ffffff",
  muted: "#5b6475",
};
const FONT = "Inter, system-ui, sans-serif";

// Same Google Apps Script endpoint as your EnrollPopup, so leads land in the same sheet
const GAS_URL =
  "https://script.google.com/macros/s/AKfycbys96Egrv_cUfBV-Of37l1yrCIes1YFQeN6dG0sTXtMyPpzadHYA3pL_1vLvurhAlQd/exec";

function useViewport() {
  const [v, setV] = useState({ w: window.innerWidth, h: window.innerHeight });
  useEffect(() => {
    const onResize = () => setV({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, []);
  return v;
}

function startDownload(url) {
  const a = document.createElement("a");
  a.href = url;
  a.download = url.split("/").pop() || "brochure.pdf";
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

const field = {
  width: "100%",
  boxSizing: "border-box",
  padding: "13px 14px",
  border: `1.5px solid ${C.line}`,
  borderRadius: 10,
  background: C.tint,
  color: C.navy,
  fontFamily: FONT,
  fontSize: 16, // 16px stops iOS Safari from zooming on focus
};
const labelStyle = { display: "block", fontSize: 13, fontWeight: 600, color: C.muted, marginBottom: 6 };

export default function BrochurePopup({ course, onClose }) {
  const { w, h } = useViewport();
  const phone = w <= 640;

  const [form, setForm] = useState({ name: "", email: "", phone: "", location: "", course: course.title });
  const [agreed, setAgreed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [result, setResult] = useState(null); // null | "downloaded" | "pending"
  const [btnHover, setBtnHover] = useState(false);

  // Location autocomplete (same OpenStreetMap Nominatim lookup as EnrollPopup)
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [hoverIdx, setHoverIdx] = useState(-1);
  const lastReq = useRef(0);

  const dialogRef = useRef(null);

  // Lock body scroll, focus first field, Escape to close, restore focus on close
  useEffect(() => {
    const prevActive = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector("input")?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      prevActive?.focus?.();
    };
  }, [onClose]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const handleLocationInput = async (e) => {
    const value = e.target.value;
    setForm((p) => ({ ...p, location: value }));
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
      fd.append("message", `Brochure download request: ${course.title}`);

      // no-cors: response is opaque, a resolved fetch counts as success (same as EnrollPopup)
      await fetch(GAS_URL, { method: "POST", mode: "no-cors", body: fd });

      // Lead is saved, now download the brochure
      startDownload(course.brochureUrl);
      setResult("downloaded");
    } catch {
      setErrorMsg("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const cardHeight = Math.round(h * (phone ? 0.92 : 0.88));

  return (
    <div
      onClick={onClose}
      role="presentation"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1200,
        background: "rgba(20, 33, 61, 0.6)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: phone ? "flex-end" : "center",
        justifyContent: "center",
        padding: phone ? 0 : 20,
        boxSizing: "border-box",
        fontFamily: FONT,
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`Download brochure: ${course.title}`}
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: 860,
          height: Math.min(cardHeight, 720),
          background: C.white,
          borderRadius: phone ? "20px 20px 0 0" : 22,
          boxShadow: "0 40px 80px rgba(20, 33, 61, 0.35)",
          display: "grid",
          gridTemplateColumns: phone ? "1fr" : "1fr 1.15fr",
          overflow: "hidden",
        }}
      >
        {/* Left: course image (hidden on phones) */}
        {!phone && (
          <div style={{ position: "relative", background: C.tint }}>
            <img src={course.image} alt="" aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                padding: "28px 24px",
                background: "linear-gradient(180deg, rgba(20,33,61,0) 30%, rgba(20,33,61,0.88) 100%)",
                color: C.white,
              }}
            >
              <span style={{ alignSelf: "flex-start", fontSize: 12, fontWeight: 700, background: "rgba(255,255,255,0.16)", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 999, padding: "5px 12px", marginBottom: 10 }}>
                {course.tag}
              </span>
              <h2 style={{ margin: "0 0 6px", fontSize: 24, fontWeight: 800, lineHeight: 1.25 }}>{course.title}</h2>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5, color: "#dbe3f7" }}>{course.desc}</p>
            </div>
          </div>
        )}

        {/* Right: header + scrollable body */}
        <div style={{ display: "flex", flexDirection: "column", minWidth: 0, minHeight: 0, overflow: "hidden" }}>
          <div style={{ flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, background: C.blue, padding: phone ? "14px 14px 14px 18px" : "16px 18px 16px 22px" }}>
            <h3 style={{ margin: 0, color: C.white, fontSize: phone ? 16 : 18, fontWeight: 700, lineHeight: 1.3 }}>
              {result ? "Brochure" : `Download brochure: ${course.title}`}
            </h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              style={{ width: 36, height: 36, borderRadius: 8, border: 0, background: "transparent", color: C.white, fontSize: 20, cursor: "pointer", flexShrink: 0 }}
            >
              ✕
            </button>
          </div>

          <div style={{ flex: 1, minHeight: 0, overflowY: "auto", overscrollBehavior: "contain", padding: phone ? "20px 20px calc(26px + env(safe-area-inset-bottom, 0px))" : "26px 32px 32px" }}>
            {result ? (
              /* ---------- success view ---------- */
              <div style={{ textAlign: "center", padding: "20px 0" }}>
                <div style={{ width: 64, height: 64, borderRadius: "50%", background: C.tint, color: C.blue, display: "grid", placeItems: "center", fontSize: 30, fontWeight: 800, margin: "0 auto 18px" }}>
                  ✓
                </div>
                <h4 style={{ margin: "0 0 8px", color: C.navy, fontSize: 22, fontWeight: 800 }}>Thank you!</h4>
                <p style={{ margin: "0 0 22px", color: C.muted, lineHeight: 1.6 }}>
                  {result === "downloaded"
                    ? `Your ${course.title} brochure is downloading. Our advisor will also reach out shortly.`
                    : `We've received your details. Our advisor will share the ${course.title} brochure with you shortly.`}
                </p>
                <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                  {result === "downloaded" && (
                    <a
                      href={course.brochureUrl}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ background: C.blue, color: C.white, textDecoration: "none", borderRadius: 12, padding: "13px 24px", fontWeight: 700, fontSize: 15 }}
                    >
                      Download again
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={onClose}
                    style={{ background: C.white, color: C.navy, border: `2px solid ${C.line}`, borderRadius: 12, padding: "11px 24px", fontFamily: FONT, fontWeight: 700, fontSize: 15, cursor: "pointer" }}
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              /* ---------- form ---------- */
              <form onSubmit={submit} style={{ display: "grid", gap: 16 }}>
                {errorMsg && (
                  <div style={{ background: "#fef2f2", border: "1px solid #fecaca", color: "#b91c1c", borderRadius: 10, padding: "10px 12px", fontSize: 14 }}>
                    {errorMsg}
                  </div>
                )}

                <div>
                  <label style={labelStyle} htmlFor="bp-name">Full name *</label>
                  <input id="bp-name" name="name" value={form.name} onChange={handleChange} required style={field} />
                </div>

                <div>
                  <label style={labelStyle} htmlFor="bp-email">Email *</label>
                  <input id="bp-email" name="email" type="email" value={form.email} onChange={handleChange} required style={field} />
                </div>

                <div>
                  <label style={labelStyle} htmlFor="bp-phone">Phone *</label>
                  <div style={{ ...field, display: "flex", alignItems: "center", gap: 10, padding: "0 14px" }}>
                    <span style={{ flexShrink: 0 }}>
                      <span aria-hidden="true">🇮🇳</span> +91
                    </span>
                    <input
                      id="bp-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      pattern="[0-9]{10}"
                      title="Enter a 10 digit mobile number"
                      placeholder="10-digit number"
                      style={{ flex: 1, minWidth: 0, border: 0, outline: "none", background: "transparent", padding: "13px 0", fontFamily: FONT, fontSize: 16, color: C.navy }}
                    />
                  </div>
                </div>

                <div style={{ position: "relative" }}>
                  <label style={labelStyle} htmlFor="bp-location">Location *</label>
                  <input
                    id="bp-location"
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
                    <div style={{ position: "absolute", top: "100%", left: 0, right: 0, zIndex: 60, marginTop: 4, maxHeight: 190, overflowY: "auto", background: C.white, border: `1px solid ${C.line}`, borderRadius: 10, boxShadow: "0 8px 24px rgba(20, 33, 61, 0.18)" }}>
                      {suggestions.map((s, i) => (
                        <div
                          key={i}
                          onMouseDown={() => {
                            setForm((p) => ({ ...p, location: s }));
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

                <div>
                  <label style={labelStyle} htmlFor="bp-course">Course *</label>
                  <select id="bp-course" name="course" value={form.course} onChange={handleChange} required style={field}>
                    {COURSES.map((c) => <option key={c.slug} value={c.title}>{c.title}</option>)}
                  </select>
                </div>

                <label style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 13, color: C.muted, lineHeight: 1.5, cursor: "pointer" }}>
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
                  onMouseEnter={() => setBtnHover(true)}
                  onMouseLeave={() => setBtnHover(false)}
                  style={{
                    padding: "15px 24px",
                    border: 0,
                    borderRadius: 12,
                    background: btnHover && !isSubmitting ? C.navy : C.blue,
                    color: C.white,
                    fontFamily: FONT,
                    fontSize: 17,
                    fontWeight: 700,
                    cursor: isSubmitting ? "not-allowed" : "pointer",
                    opacity: isSubmitting ? 0.65 : 1,
                    transition: "background .15s",
                  }}
                >
                  {isSubmitting ? "Sending…" : "Get Brochure"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}