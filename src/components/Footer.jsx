import { useEffect, useState } from "react";
import { Logo } from "./Navbar.jsx";

// Self-contained footer: all styles are inline.
// Same palette as the Hero (inspired by beetogreen.com), on a white background
const C = {
  forest: "#0c2219", // text
  lime: "#e3ff4d",   // highlighter on hover and on the company name
  pink: "#ff8fd0",   // small accent
  white: "#ffffff",  // background
  line: "#dfe8c6",   // dividers
};
const FONT = "Inter, system-ui, sans-serif";

const PRIVACY_URL = "https://ll-aisolutions.com/privacy-policy";
const REFUND_URL = "https://ll-aisolutions.com/refund-policy";

// Keyboard focus ring so tabbing through the links stays visible
const FOOTER_CSS = `
.footer-a:focus-visible {
  outline: 3px solid ${C.forest};
  outline-offset: 2px;
}
`;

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

// Lime highlighter pill on hover (padding is constant so nothing shifts)
function FooterLink({ href, children }) {
  const [hover, setHover] = useState(false);
  return (
    <a
      className="footer-a"
      href={href}
      target="_blank"
      rel="noreferrer"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        color: C.forest,
        background: hover ? C.lime : "transparent",
        borderRadius: 10,
        padding: "8px 12px",
        textDecoration: "none",
        fontSize: 16,
        fontWeight: 700,
        transition: "background .15s",
      }}
    >
      {children}
    </a>
  );
}

export default function Footer() {
  const { phone } = useScreen();

  return (
    <footer style={{ background: C.white, color: C.forest, fontFamily: FONT, borderTop: `1px solid ${C.line}` }}>
      <style>{FOOTER_CSS}</style>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: phone ? "0 16px" : "0 28px", boxSizing: "border-box" }}>
        {/* Logo + tagline (centered) */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 20,
            padding: phone ? "40px 0 28px" : "56px 0 36px",
          }}
        >
          <Logo />
          <p style={{ margin: 0, fontSize: phone ? 17 : 20, lineHeight: 1.5, maxWidth: 640 }}>
            Curious about learning with L&amp;L AI Solutions? We&apos;ve got your answers.
          </p>
        </div>

        {/* Bottom bar: copyright left, policies right.
            Side padding keeps text clear of the floating buttons. */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: phone ? "center" : "space-between",
            textAlign: phone ? "center" : "left",
            gap: "10px 28px",
            padding: phone ? "20px 0 96px" : "24px 100px 32px",
            borderTop: `1px solid ${C.line}`,
            fontSize: phone ? 15 : 16,
          }}
        >
          <span>
            © 2026{" "}
            {/* lime highlighter strip behind the company name, like the Hero form title */}
            <strong style={{ background: `linear-gradient(transparent 62%, ${C.lime} 62%)`, padding: "0 4px" }}>
              L&amp;L AI Solutions
            </strong>
            . All rights reserved.
          </span>
          <span style={{ display: "flex", flexWrap: "wrap", gap: "4px 20px", justifyContent: "center" }}>
            <FooterLink href={REFUND_URL}>Refund Policy</FooterLink>
            <FooterLink href={PRIVACY_URL}>Privacy Policy</FooterLink>
          </span>
        </div>
      </div>
    </footer>
  );
}