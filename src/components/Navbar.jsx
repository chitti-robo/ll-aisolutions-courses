import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { NAV, LMS } from "../data.js";

// Same palette as the Hero (inspired by beetogreen.com)
const C = {
  forest: "#0c2219", // text, hover state of the button
  lime: "#e3ff4d", // button and link highlight
  white: "#ffffff",
  line: "#dfe8c6",
};
const FONT = "Inter, system-ui, sans-serif";

// "#features" -> "/#features" so the link works from any page.
// Real paths like "/courses" are left unchanged.
const toHome = (href) => (href.startsWith("#") ? "/" + href : href);

// Global bits that inline styles can't express:
//  - keyboard focus rings
//  - scroll-padding, so clicking a menu link never hides the section heading under the sticky bar
//  - smooth scrolling (only when the visitor hasn't asked for reduced motion)
//  - a menu height cap that uses 100dvh where supported (mobile browser bars), 100vh otherwise
const navCss = (height) => `
html { scroll-padding-top: ${height + 8}px; }
@media (prefers-reduced-motion: no-preference) {
  html { scroll-behavior: smooth; }
}
.nav-a:focus-visible,
.nav-btn:focus-visible,
.nav-burger:focus-visible {
  outline: 3px solid ${C.forest};
  outline-offset: 2px;
}
.nav-menu {
  max-height: calc(100vh - var(--nav-h));
  max-height: calc(100dvh - var(--nav-h));
}
`;

// Reads the window width (replaces CSS media queries)
//   burger: <= 1180 (7 links + button no longer fit on one row)   phone: <= 520   tiny: <= 380
function useScreen() {
  const read = () => (typeof window === "undefined" ? 1280 : window.innerWidth);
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
  return { burger: w <= 1180, phone: w <= 520, tiny: w <= 380 };
}

// Logo image + brand name (also used in the footer with light={true})
export function Logo({ light }) {
  const { phone, tiny } = useScreen();
  const size = tiny ? 32 : phone ? 38 : 48;
  return (
    <Link
      to="/#top"
      aria-label="L&L AI Solutions home"
      style={{
        display: "flex",
        alignItems: "center",
        gap: tiny ? 8 : 10,
        minWidth: 0, // lets the name shrink instead of pushing the burger off-screen
        textDecoration: "none",
        fontWeight: 800,
        fontSize: tiny ? 16 : phone ? 18 : 24,
        whiteSpace: "nowrap",
        color: light ? C.white : C.forest,
      }}
    >
      <img
        src="/logo.jpeg"
        alt=""
        width={size}
        height={size}
        style={{
          width: size,
          height: size,
          objectFit: "contain",
          flexShrink: 0,
          ...(light ? { background: C.white, borderRadius: "50%", padding: 2, boxSizing: "border-box" } : {}),
        }}
      />
      <span style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" }}>L&amp;L AI Solutions</span>
    </Link>
  );
}

// Nav link: lime highlighter pill on hover (padding is constant so nothing shifts)
function NavLink({ href, onClick, burger, children }) {
  const [hover, setHover] = useState(false);
  return (
    <Link
      className="nav-a"
      to={toHome(href)}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        textDecoration: "none",
        color: C.forest,
        background: hover ? C.lime : "transparent",
        borderRadius: 10,
        fontWeight: 600,
        fontSize: burger ? 17 : "clamp(14px, 1.25vw, 16px)",
        padding: burger ? "13px 14px" : "8px 12px", // 13px keeps each mobile row a comfortable tap target
        whiteSpace: "nowrap",
        transition: "background .15s",
      }}
    >
      {children}
    </Link>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [btnHover, setBtnHover] = useState(false);
  const { burger, phone, tiny } = useScreen();
  const { pathname, hash } = useLocation();

  // After navigating to "/#section", scroll to that section
  useEffect(() => {
    if (!hash) return;
    const t = setTimeout(() => {
      const el = document.getElementById(hash.slice(1));
      if (el) el.scrollIntoView();
      else if (hash === "#top") window.scrollTo(0, 0);
    }, 50);
    return () => clearTimeout(t);
  }, [pathname, hash]);

  const height = phone ? 64 : burger ? 72 : 84;
  const close = () => setOpen(false);
  const menuOpen = burger && open;

  // Escape closes the mobile menu
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // If the window grows past the burger breakpoint, reset the menu
  useEffect(() => {
    if (!burger) setOpen(false);
  }, [burger]);

  // Stop the page scrolling behind the open mobile menu
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  const linksStyle = {
    display: burger ? (open ? "flex" : "none") : "flex",
    flexDirection: burger ? "column" : "row",
    alignItems: burger ? "stretch" : "center",
    gap: burger ? 4 : "clamp(2px, 0.8vw, 12px)",
    ...(burger
      ? {
          "--nav-h": `${height}px`,
          position: "absolute",
          zIndex: 1,
          top: height,
          left: 0,
          right: 0,
          background: C.white,
          padding: phone ? "12px 16px 24px" : "12px 28px 24px",
          borderBottom: `1px solid ${C.line}`,
          boxShadow: "0 16px 32px rgba(12, 34, 25, 0.12)",
          overflowY: "auto", // menu scrolls on short screens (e.g. phone in landscape)
          overscrollBehavior: "contain",
        }
      : {}),
  };

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 20,
        background: C.white,
        borderBottom: `1px solid ${C.line}`,
        fontFamily: FONT,
      }}
    >
      <style>{navCss(height)}</style>

      {/* Dim backdrop under the open mobile menu: tap anywhere outside to close */}
      {menuOpen && (
        <div
          aria-hidden="true"
          onClick={close}
          style={{ position: "fixed", zIndex: 0, top: height, left: 0, right: 0, bottom: 0, background: "rgba(12, 34, 25, 0.35)" }}
        />
      )}

      <div
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          padding: tiny ? "0 12px" : phone ? "0 16px" : "0 28px",
          boxSizing: "border-box",
          height,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <Logo />

        <nav id="site-menu" aria-label="Main" className="nav-menu" style={linksStyle}>
          {NAV.map(([label, href]) => (
            <NavLink key={label} href={href} onClick={close} burger={burger}>
              {label}
            </NavLink>
          ))}
          {/* Lime button, flips to forest green on hover */}
          <a
            className="nav-btn"
            href={LMS}
            onClick={close}
            onMouseEnter={() => setBtnHover(true)}
            onMouseLeave={() => setBtnHover(false)}
            style={{
              display: "inline-block",
              boxSizing: "border-box",
              textAlign: "center",
              textDecoration: "none",
              whiteSpace: "nowrap",
              marginTop: burger ? 8 : 0,
              marginLeft: burger ? 0 : 6,
              padding: burger ? "14px 24px" : "10px clamp(14px, 1.6vw, 24px)",
              borderRadius: 12,
              border: `2px solid ${btnHover ? C.forest : C.lime}`,
              background: btnHover ? C.forest : C.lime,
              color: btnHover ? C.lime : C.forest,
              fontWeight: 800,
              fontSize: 15,
              boxShadow: "0 6px 16px rgba(12, 34, 25, 0.15)",
              transition: "all .15s",
            }}
          >
            LMS Login
          </a>
        </nav>

        {burger && (
          <button
            className="nav-burger"
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-menu"
            style={{
              background: open ? C.lime : "none",
              border: 0,
              borderRadius: 10,
              width: 44,
              height: 44,
              fontSize: 24,
              color: C.forest,
              cursor: "pointer",
              flexShrink: 0,
              transition: "background .15s",
            }}
          >
            {open ? "\u2715" : "\u2630"}
          </button>
        )}
      </div>
    </header>
  );
}