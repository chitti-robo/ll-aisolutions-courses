import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { ENROLL_OPTIONS } from "../courses";

// Enrol popup. Same palette as the Hero (inspired by beetogreen.com).
const C = {
  forest: "#0c2219",
  forestMid: "#12372a",
  forestSoft: "#173f30",
  lime: "#e3ff4d",
  pink: "#ff8fd0",
  tint: "#f4f8e6",
  line: "#dfe8c6",
  white: "#ffffff",
  muted: "#4d5d54",
  soft: "#b9cbbf",
};
const FONT = "Inter, system-ui, sans-serif";

// Same endpoint and payload shape as the Hero form, so every lead lands in the same sheet
const GAS_URL =
  "https://script.google.com/macros/s/AKfycbys96Egrv_cUfBV-Of37l1yrCIes1YFQeN6dG0sTXtMyPpzadHYA3pL_1vLvurhAlQd/exec";


const COURSE_OPTIONS = ENROLL_OPTIONS;
const EMPTY = { name: "", email: "", phone: "", location: "", course: "Forward Deployed Engineer" };
const SEEN_KEY = "ll-offer-popup-seen";
export const POPUP_IMAGE = "https://res.cloudinary.com/dsg6jkvon/image/upload/v1792052938/promtion_kdcwuq.png";

// Any button on the site can open this popup with:
//   window.dispatchEvent(new Event("open-enroll-popup"))
export const openEnrollPopup = () => window.dispatchEvent(new Event("open-enroll-popup"));

/*
  Layout rules
  - No picture: a single centred form card (max 480px) on desktop, a bottom sheet on phones.
  - With a picture: two columns on desktop (picture | form), picture becomes a header on phones.
  - Phone in landscape (short screen): picture is hidden, form fills the screen.
*/
const CSS = `
.ll-pop-backdrop { position: fixed; inset: 0; z-index: 2000; display: flex; align-items: center; justify-content: center; padding: 16px; background: rgba(6, 18, 12, 0.72); backdrop-filter: blur(3px); font-family: ${FONT}; animation: ll-pop-fade .2s ease; overscroll-behavior: contain; }
.ll-pop { position: relative; width: 100%; max-width: 480px; max-height: calc(100vh - 32px); max-height: calc(100dvh - 32px); display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr); background: ${C.white}; border-radius: 28px; overflow: hidden; box-shadow: 0 30px 80px rgba(0, 0, 0, 0.5); animation: ll-pop-rise .3s ease; }
.ll-pop.has-promo { max-width: 880px; grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr); }

/* picture / promo panel (only rendered when an image is set) */
.ll-pop-promo { position: relative; overflow: hidden; isolation: isolate; min-height: 480px; display: flex; flex-direction: column; justify-content: flex-end; color: ${C.white}; background: linear-gradient(160deg, ${C.forestMid} 0%, ${C.forest} 60%); }
.ll-pop-img { position: absolute; inset: 0; z-index: 0; display: block; width: 100%; height: 100%; }
.ll-pop-caption { position: relative; z-index: 1; display: flex; flex-direction: column; gap: 14px; padding: 90px 28px 28px; background: linear-gradient(180deg, transparent, rgba(12, 34, 25, 0.92) 55%); }
.ll-pop-title { margin: 0; color: ${C.lime}; font-size: clamp(1.5rem, 3vw, 2.1rem); font-weight: 800; line-height: 1.15; letter-spacing: -0.02em; }
.ll-pop-sub { margin: 0; color: ${C.soft}; font-size: 1rem; line-height: 1.55; }
.ll-pop-points { list-style: none; margin: 4px 0 0; padding: 0; display: grid; gap: 12px; }
.ll-pop-points li { display: flex; align-items: center; gap: 12px; font-size: 1rem; line-height: 1.35; }
.ll-pop-tick { flex-shrink: 0; width: 24px; height: 24px; border-radius: 50%; background: ${C.lime}; color: ${C.forest}; display: grid; place-items: center; font-size: 14px; font-weight: 800; }

/* form side */
.ll-pop-formside { padding: 40px 34px 30px; overflow-y: auto; overscroll-behavior: contain; min-width: 0; min-height: 0; -webkit-overflow-scrolling: touch; }
.ll-pop-heading { margin: 0 0 20px; padding-right: 44px; color: ${C.forest}; font-size: 1.5rem; font-weight: 800; letter-spacing: -0.02em; line-height: 1.25; }
.ll-pop-heading span { background: linear-gradient(transparent 62%, ${C.lime} 62%); padding: 0 4px; }
.ll-pop-field { width: 100%; box-sizing: border-box; margin-bottom: 12px; padding: 14px 16px; border: 1.5px solid ${C.line}; border-radius: 10px; background: ${C.tint}; color: ${C.forest}; font-family: ${FONT}; font-size: 16px; }
.ll-pop-field:focus, .ll-pop-phone:focus-within { outline: none; border-color: ${C.forest}; box-shadow: 0 0 0 3px rgba(227, 255, 77, 0.8); }
.ll-pop-phone { display: flex; align-items: center; gap: 10px; padding: 0 16px; }
.ll-pop-phone input { flex: 1; min-width: 0; border: 0; outline: none; background: transparent; padding: 14px 0; font-family: ${FONT}; font-size: 16px; color: ${C.forest}; }
.ll-pop-consent { display: flex; align-items: flex-start; gap: 10px; margin: 2px 0 14px; font-size: 13px; line-height: 1.5; color: ${C.muted}; cursor: pointer; }
.ll-pop-consent input { margin-top: 3px; accent-color: ${C.forest}; flex-shrink: 0; }
.ll-pop-consent a { color: ${C.forest}; font-weight: 700; text-decoration: underline; }
.ll-pop-submit { width: 100%; padding: 16px 24px; border: 0; border-radius: 12px; background: ${C.lime}; color: ${C.forest}; font-family: ${FONT}; font-size: 18px; font-weight: 800; cursor: pointer; box-shadow: 0 6px 16px rgba(12, 34, 25, 0.18); transition: background .15s, color .15s; }
.ll-pop-submit:hover:not(:disabled) { background: ${C.forest}; color: ${C.lime}; }
.ll-pop-submit:disabled { opacity: .65; cursor: not-allowed; }
.ll-pop-close { position: absolute; top: 12px; right: 12px; z-index: 3; width: 38px; height: 38px; display: grid; place-items: center; border: 0; border-radius: 50%; background: ${C.forest}; color: ${C.lime}; cursor: pointer; padding: 0; }
.ll-pop-close:hover { background: ${C.lime}; color: ${C.forest}; }
.ll-pop-close:focus-visible, .ll-pop-submit:focus-visible { outline: 3px solid ${C.pink}; outline-offset: 2px; }
.ll-pop-error { background: #fef2f2; border: 1px solid #fecaca; color: #b91c1c; border-radius: 10px; padding: 10px 12px; font-size: 14px; margin-bottom: 12px; }
.ll-pop-done { text-align: center; padding: 20px 0; }
.ll-pop-done p { background: ${C.tint}; color: ${C.forest}; border-radius: 12px; padding: 20px; font-weight: 600; margin: 0 0 16px; line-height: 1.5; }
@keyframes ll-pop-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes ll-pop-rise { from { opacity: 0; transform: translateY(18px) scale(.98); } to { opacity: 1; transform: none; } }
@keyframes ll-pop-sheet { from { transform: translateY(100%); } to { transform: none; } }

/* small laptops and tablets */
@media (min-width: 761px) and (max-width: 900px) {
  .ll-pop-formside { padding: 36px 24px 26px; }
  .ll-pop-caption { padding: 80px 22px 24px; }
}

/* phones and small tablets: bottom sheet, picture becomes a header above the form */
@media (max-width: 760px) {
  .ll-pop-backdrop { align-items: flex-end; padding: 0; }
  .ll-pop { max-width: 560px; max-height: 94vh; max-height: 94dvh; border-radius: 24px 24px 0 0; animation-name: ll-pop-sheet; animation-duration: .28s; }
  .ll-pop.has-promo { max-width: 560px; grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr); }
  .ll-pop-promo { min-height: 0; display: block; }
  .ll-pop-img { position: static; max-height: 34vh; max-height: 34dvh; object-position: center top; }
  .ll-pop-caption { display: none; }
  .ll-pop-formside { padding: 20px 18px calc(22px + env(safe-area-inset-bottom, 0px)); }
  .ll-pop-heading { font-size: 1.2rem; margin-bottom: 14px; }
  .ll-pop-field { padding: 13px 14px; }
  .ll-pop-phone { padding: 0 14px; }
  .ll-pop-submit { padding: 15px 20px; font-size: 17px; }
}

/* very narrow phones */
@media (max-width: 360px) {
  .ll-pop-formside { padding-left: 14px; padding-right: 14px; }
  .ll-pop-heading { font-size: 1.1rem; }
}

/* phone turned sideways: not enough height for a picture, show the form only */
@media (max-height: 520px) and (max-width: 900px) {
  .ll-pop-promo { display: none; }
  .ll-pop, .ll-pop.has-promo { grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr); max-width: 640px; max-height: 100vh; max-height: 100dvh; border-radius: 0; }
  .ll-pop-backdrop { align-items: center; }
  .ll-pop-formside { padding: 18px 20px 18px; }
}

@media (prefers-reduced-motion: reduce) { .ll-pop-backdrop, .ll-pop { animation: none; } }
`;

export default function OfferPopup({
  title = "Start your career in AI",
  sub = "Talk to an advisor and book a free demo class.",
  points = ["100% Placement Guarantee Program", "Industry-Aligned Curriculum", "ISO 9001:2015 Certified Institution"],
  openOnRoute = true, // open the popup every time the route changes
  routeDelay = 600, // ms to wait after the route changes
  openOnScroll = true, // first visit only: open shortly after the visitor starts scrolling
  scrollDelay = 1500, // ms to wait after the scroll starts
  scrollOffset = 80, // px the visitor must scroll before the countdown starts
  openAfter = 6000, // only used when openOnScroll is false: ms after page load (0 = never auto-open)
  image = "", // picture for the left side ("" = form only). Try POPUP_IMAGE.
  fit = "cover", // "cover" fills the panel, "contain" shows the whole picture
  focus = "center 20%", // which part stays visible when the picture is cropped
  showText = false, // true puts the title and points over the bottom of the picture (desktop)
  mobileImage = "", // optional wide banner (about 2.4:1) shown on phones instead of the poster
}) {
  const { pathname } = useLocation();
  const prevPath = useRef(pathname);

  const [imgOk, setImgOk] = useState(true);
  const hasImg = Boolean(image) && imgOk;
  const hasMobileImg = hasImg && Boolean(mobileImage);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [agreed, setAgreed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState("");
  const firstRef = useRef(null);

  const close = () => {
    setOpen(false);
    try { sessionStorage.setItem(SEEN_KEY, "1"); } catch { /* storage can be blocked */ }
  };

  // First visit: open after scrolling (or after a delay). Any button can also open it with openEnrollPopup().
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(SEEN_KEY) === "1"; } catch { /* ignore */ }

    const onOpen = () => { setDone(false); setOpen(true); };
    window.addEventListener("open-enroll-popup", onOpen);

    let timer = null;
    const onScroll = () => {
      if (timer || window.scrollY < scrollOffset) return;
      timer = setTimeout(() => setOpen(true), scrollDelay);
      window.removeEventListener("scroll", onScroll); // only needs to fire once
    };
    if (!seen) {
      if (openOnScroll) window.addEventListener("scroll", onScroll, { passive: true });
      else if (openAfter) timer = setTimeout(() => setOpen(true), openAfter);
    }

    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("open-enroll-popup", onOpen);
    };
  }, [openOnScroll, scrollDelay, scrollOffset, openAfter]);

  // Every route change: open again (ignores the "seen" flag on purpose)
  useEffect(() => {
    if (prevPath.current === pathname) return; // skips first render and StrictMode double-run
    prevPath.current = pathname;
    if (!openOnRoute) return;
    const t = setTimeout(() => {
      setDone(false);
      setOpen(true);
    }, routeDelay);
    return () => clearTimeout(t);
  }, [pathname, openOnRoute, routeDelay]);

  // Escape closes, page behind stops scrolling, focus moves to the first field
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // on touch screens, focusing straight away pops the keyboard over the form
    const canHover = window.matchMedia?.("(hover: hover)").matches;
    const t = canHover ? setTimeout(() => firstRef.current?.focus(), 50) : null;
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      if (t) clearTimeout(t);
    };
  }, [open]);

  if (!open) return null;

  const onChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!agreed) return setErr("Please accept the Privacy Policy to continue.");
    setBusy(true);
    setErr("");
    try {
      const fd = new FormData();
      Object.entries({ ...form, name: form.name.trim() }).forEach(([k, v]) => fd.append(k, v));
      await fetch(GAS_URL, { method: "POST", mode: "no-cors", body: fd });
      setForm(EMPTY);
      setAgreed(false);
      setDone(true);
      try { sessionStorage.setItem(SEEN_KEY, "1"); } catch { /* ignore */ }
    } catch {
      setErr("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="ll-pop-backdrop" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <style>{CSS}</style>
      <div className={`ll-pop${hasImg ? " has-promo" : ""}`} role="dialog" aria-modal="true" aria-labelledby="ll-pop-heading">
        <button type="button" className="ll-pop-close" aria-label="Close popup" onClick={close}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {/* Picture panel: only rendered when an image is set */}
        {hasImg && (
          <div className="ll-pop-promo">
            <picture>
              {hasMobileImg && <source media="(max-width: 760px)" srcSet={mobileImage} />}
              <img
                className="ll-pop-img"
                src={image}
                alt=""
                decoding="async"
                onError={() => setImgOk(false)}
                style={{ objectFit: fit, objectPosition: focus }}
              />
            </picture>
            {showText && (
              <div className="ll-pop-caption">
                <h2 className="ll-pop-title">{title}</h2>
                <p className="ll-pop-sub">{sub}</p>
                <ul className="ll-pop-points">
                  {points.map((p) => (
                    <li key={p}><span className="ll-pop-tick" aria-hidden="true">✓</span>{p}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Form */}
        <div className="ll-pop-formside">
          <h3 className="ll-pop-heading" id="ll-pop-heading"><span>Please confirm your details</span></h3>

          {done ? (
            <div className="ll-pop-done">
              <p>Thank you! Our advisor will call you shortly.</p>
              <button type="button" className="ll-pop-submit" onClick={close}>Close</button>
            </div>
          ) : (
            <form onSubmit={submit}>
              {err && <div className="ll-pop-error" role="alert">{err}</div>}

              <input ref={firstRef} className="ll-pop-field" name="name" value={form.name} onChange={onChange} required placeholder="Enter your full name" autoComplete="name" />
              <input className="ll-pop-field" name="email" type="email" value={form.email} onChange={onChange} required placeholder="xyz@gmail.com" autoComplete="email" />

              <div className="ll-pop-field ll-pop-phone">
                <span style={{ flexShrink: 0, fontSize: 16, color: C.forest }}><span aria-hidden="true">🇮🇳</span> +91</span>
                <input name="phone" type="tel" inputMode="numeric" value={form.phone} onChange={onChange} required pattern="[0-9]{10}" title="Enter a 10 digit mobile number" placeholder="10-digit number" autoComplete="tel-national" />
              </div>

              <input className="ll-pop-field" name="location" value={form.location} onChange={onChange} required placeholder="Your city" autoComplete="address-level2" />

              <select className="ll-pop-field" name="course" value={form.course} onChange={onChange} required>
                <option value="" disabled>Select a course</option>
                {COURSE_OPTIONS.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>

              <label className="ll-pop-consent">
                <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
                <span>
                  By providing your contact details, you agree to our{" "}
                  <a href="https://ll-aisolutions.com/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>
                </span>
              </label>

              <button type="submit" className="ll-pop-submit" disabled={busy}>
                {busy ? "Sending…" : "Enroll Now"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}