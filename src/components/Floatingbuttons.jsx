import { useEffect, useState } from "react";
import { PHONE } from "../data.js";

// Floating buttons. Self-contained, inline styles.
// Left side: WhatsApp + Call us. Right side: Scroll to top.
// Same palette as the Hero (inspired by beetogreen.com)
const C = {
  forest: "#0c2219", // icon colour, hover background
  lime: "#e3ff4d",   // Call and Scroll to top buttons
  white: "#ffffff",
  whatsapp: "#25d366", // WhatsApp keeps its brand green so people recognise it
};
const FONT = "Inter, system-ui, sans-serif";

// Keyboard focus ring so tabbing to the buttons stays visible.
// The class name is unique on purpose: a generic ".fab" clashes with other CSS in the project.
const FAB_CSS = `
.ll-float-btn:focus-visible {
  outline: 3px solid ${C.forest};
  outline-offset: 3px;
}
`;

const HANDSET =
  "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z";

// Official WhatsApp glyph (filled)
const WHATSAPP =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z";

// Stroke icon that takes its colour from the button (currentColor)
function Icon({ children, size = 26 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

function WhatsAppIcon({ size = 30 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="#ffffff">
      <path d={WHATSAPP} />
    </svg>
  );
}

// Lime buttons flip to forest green on hover (like the Hero and navbar buttons).
// `brand` buttons (WhatsApp) keep their own colour and just lift.
function RoundButton({ label, bg, brand, href, onClick, external, size, hidden, children }) {
  const [hover, setHover] = useState(false);
  const flip = !brand && hover;
  const style = {
    position: "relative",
    display: "grid",
    placeItems: "center",
    width: size,
    height: size,
    boxSizing: "border-box",
    borderRadius: "50%",
    border: brand ? 0 : `2px solid ${flip ? C.forest : C.lime}`,
    padding: 0,
    background: flip ? C.forest : bg,
    color: flip ? C.lime : C.forest,
    cursor: "pointer",
    textDecoration: "none",
    boxShadow: hover ? "0 14px 28px rgba(12, 34, 25, 0.34)" : "0 8px 20px rgba(12, 34, 25, 0.26)",
    transform: hidden ? "translateY(12px) scale(0.8)" : hover ? "translateY(-3px) scale(1.06)" : "none",
    opacity: hidden ? 0 : 1,
    pointerEvents: hidden ? "none" : "auto",
    transition: "transform .2s, box-shadow .2s, opacity .25s, background .15s, color .15s, border-color .15s",
  };
  const common = {
    className: "ll-float-btn",
    "aria-label": label,
    title: label,
    style,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
  };
  return href ? (
    <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} {...common}>
      {children}
    </a>
  ) : (
    <button type="button" onClick={onClick} tabIndex={hidden ? -1 : 0} {...common}>
      {children}
    </button>
  );
}

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);
  const [phone, setPhone] = useState(typeof window !== "undefined" && window.innerWidth <= 520);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    const onResize = () => setPhone(window.innerWidth <= 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const digits = PHONE.replace(/\D/g, "");
  const size = phone ? 50 : 56;
  const edge = phone ? 14 : 24;

  const stack = {
  position: "fixed",
  bottom: `calc(${edge}px + var(--ll-banner-h, 0px))`, // was: bottom: edge,
  transition: "bottom .35s ease",                      // add this line
  zIndex: 1000,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 12,
  fontFamily: FONT,
};

  return (
    <>
      <style>{FAB_CSS}</style>

      {/* Left: WhatsApp + Call */}
      <div style={{ ...stack, left: edge }}>
        <RoundButton brand external label="Chat on WhatsApp" bg={C.whatsapp} size={size} href={`https://wa.me/${digits}`}>
          <WhatsAppIcon size={phone ? 28 : 32} />
        </RoundButton>

        <RoundButton label="Call us" bg={C.lime} size={size} href={`tel:+${digits}`}>
          <Icon>
            <path d={HANDSET} />
          </Icon>
        </RoundButton>
      </div>

      {/* Right: Scroll to top */}
      <div style={{ ...stack, right: edge }}>
        <RoundButton
          label="Scroll to top"
          bg={C.lime}
          size={size}
          hidden={!showTop}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <Icon>
            <polyline points="6 15 12 9 18 15" />
          </Icon>
        </RoundButton>
      </div>
    </>
  );
}