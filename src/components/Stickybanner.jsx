import { useEffect, useRef, useState } from "react";

// Sticky "Book your demo" bar. Same palette as the Hero (inspired by beetogreen.com).
const C = {
  forest: "#0c2219",
  forestMid: "#12372a",
  forestSoft: "#173f30",
  lime: "#e3ff4d",
  limeDark: "#cdee2b",
  pink: "#ff8fd0",
  white: "#ffffff",
  muted: "#b9cbbf",
};
const FONT = "Inter, system-ui, sans-serif";

const CSS = `
.ll-banner-btn:focus-visible,
.ll-banner-close:focus-visible { outline: 3px solid ${C.lime}; outline-offset: 3px; }
.ll-banner-btn:hover { background: ${C.white}; }
@media (prefers-reduced-motion: reduce) { .ll-banner { transition: none !important; } }
`;

// Where the button takes people: the contact/enquiry section, or the hero form
const goToForm = () => {
  const el = document.getElementById("contact") || document.getElementById("top");
  if (el) el.scrollIntoView({ behavior: "smooth" });
  else window.scrollTo({ top: 0, behavior: "smooth" });
};

export default function StickyBanner({
  title = "Book your free demo class today",
  sub = "100% Placement Guarantee Program · Industry-aligned curriculum",
  cta = "Book Now",
  showAfter = 500, // px scrolled before the bar appears
}) {
  const [pastHero, setPastHero] = useState(false);
  const [formInView, setFormInView] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [w, setW] = useState(typeof window === "undefined" ? 1200 : window.innerWidth);
  const ref = useRef(null);

  const phone = w <= 640;
  const tiny = w <= 380;
  const visible = pastHero && !formInView && !dismissed;

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > showAfter);
    const onResize = () => setW(window.innerWidth);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [showAfter]);

  // Hide the bar while the contact form is on screen (it would just repeat it)
  useEffect(() => {
    const el = document.getElementById("contact");
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setFormInView(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // On phones the bar sits at the screen edge, so tell FloatingButtons how far to lift (--ll-banner-h)
  useEffect(() => {
    const root = document.documentElement;
    if (visible && phone && ref.current) root.style.setProperty("--ll-banner-h", `${ref.current.offsetHeight}px`);
    else root.style.setProperty("--ll-banner-h", "0px");
    return () => root.style.setProperty("--ll-banner-h", "0px");
  }, [visible, phone, w]);

  return (
    <>
      <style>{CSS}</style>
      <div
        ref={ref}
        className="ll-banner"
        role="region"
        aria-label="Book a demo class"
        aria-hidden={!visible}
        style={{
          position: "fixed",
          zIndex: 999, // just under the floating buttons (1000)
          left: "50%",
          bottom: phone ? 0 : 16,
          width: phone ? "100%" : "min(860px, calc(100% - 208px))", // leaves room for the round buttons on both sides
          boxSizing: "border-box",
          display: "flex",
          alignItems: "center",
          gap: phone ? 10 : 20,
          padding: phone ? `10px 12px calc(10px + env(safe-area-inset-bottom, 0px))` : "12px 14px 12px 24px",
          background: `linear-gradient(160deg, ${C.forestMid} 0%, ${C.forest} 70%)`,
          border: phone ? 0 : `1px solid ${C.forestSoft}`,
          borderTop: phone ? `2px solid ${C.lime}` : undefined,
          borderRadius: phone ? "18px 18px 0 0" : 999,
          boxShadow: "0 18px 40px rgba(12, 34, 25, 0.4)",
          color: C.white,
          fontFamily: FONT,
          transform: `translateX(-50%) translateY(${visible ? 0 : 140}%)`,
          opacity: visible ? 1 : 0,
          pointerEvents: visible ? "auto" : "none",
          transition: "transform .35s ease, opacity .25s ease",
        }}
      >
        <span aria-hidden="true" style={{ color: C.pink, fontSize: phone ? 20 : 26, fontWeight: 800, lineHeight: 1, flexShrink: 0 }}>
          ✱
        </span>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              color: C.lime,
              fontWeight: 800,
              fontSize: tiny ? 14 : phone ? 15 : 18,
              lineHeight: 1.25,
              letterSpacing: "-0.01em",
              overflowWrap: "break-word",
            }}
          >
            {title}
          </div>
          {!tiny && (
            <div
              style={{
                color: C.muted,
                fontSize: phone ? 12 : 14,
                marginTop: 2,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {sub}
            </div>
          )}
        </div>

        <button
          type="button"
          className="ll-banner-btn"
          onClick={goToForm}
          tabIndex={visible ? 0 : -1}
          style={{
            flexShrink: 0,
            border: 0,
            borderRadius: 999,
            background: C.lime,
            color: C.forest,
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: phone ? 14 : 16,
            padding: phone ? "11px 18px" : "13px 28px",
            cursor: "pointer",
            boxShadow: "0 6px 16px rgba(0, 0, 0, 0.25)",
            transition: "background .15s",
            whiteSpace: "nowrap",
          }}
        >
          {cta}
        </button>

        <button
          type="button"
          className="ll-banner-close"
          aria-label="Close banner"
          onClick={() => setDismissed(true)}
          tabIndex={visible ? 0 : -1}
          style={{
            flexShrink: 0,
            width: 32,
            height: 32,
            display: "grid",
            placeItems: "center",
            border: 0,
            borderRadius: "50%",
            background: "rgba(255, 255, 255, 0.1)",
            color: C.white,
            cursor: "pointer",
            padding: 0,
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </>
  );
}