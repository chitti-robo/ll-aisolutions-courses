import { useEffect, useState } from "react";
import { PHONE } from "../data.js";

// Self-contained FAQ section for the ad landing page: data, styles and logic in one file.
// Palette and layout taken from the "Got questions?" reference images (white + deep green)
const C = {
  green: "#00543A",     // heading, questions, icons, primary button
  greenDeep: "#003D2A", // hover
  mint: "#D5F5E1",     // hover tint
  text: "#1f2a24",      // answer text
  line: "#E4E7E5",      // dividers
  white: "#ffffff",
};
const FONT = "Poppins, Inter, system-ui, sans-serif";

const FAQS = [
  ["Can I try a class before I enrol?", "Yes. Book a demo class and our team will get in touch to arrange it and answer all your questions, with no commitment."],
  ["Who can join the FDE program?", "Graduates in Engineering, Computer Science or IT (B.Tech, BCA, B.Sc CS/IT, MCA or equivalent) with programming basics and a working idea of APIs and databases. Our advisors will help you check if you are ready."],
  ["Do you provide placement assistance?", "Yes. You get job portal access, 1-on-1 career mentorship, mock interviews, resume and LinkedIn optimisation and career workshops. We also connect learners with hiring drives, internships and partner companies."],
  ["Will I work on real projects?", "Yes. The FDE program is hands-on, with real-world case studies, IEEE projects, hackathons, bootcamps and on-job training, so you finish with a portfolio you can show to employers."],
  ["Are the courses online or in-person?", "The FDE program is taught online through live instructor-led sessions, with in-person options at our training facilities for select components."],
  ["Will I get a certificate?", "Yes. You receive a certificate on completing the Forward Deployed Engineer program. L&L AI Solutions is ISO 9001:2015 certified and recognised by MSME, DPIIT (Startup India) and AICTE."],
  ["What support will I get while learning?", "Dedicated learning managers, 24/7 AI and data support, 1-to-1 mentorship, a Learning Hub with resources and recordings, and a community of peers."],
  ["What are the fees and payment options?", "Fees depend on the course and learning format. Book a demo class or contact our team and we will share current fee details and available payment options."],
];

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

// Thin plus that turns into a minus when the item is open
function PlusMinus({ open, size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke={C.green} strokeWidth="1.6" strokeLinecap="round" aria-hidden="true" style={{ flex: "0 0 auto" }}>
      <path d="M3 14h22" />
      <path
        d="M14 3v22"
        style={{ transformOrigin: "14px 14px", transform: open ? "scaleY(0)" : "scaleY(1)", transition: "transform .25s ease" }}
      />
    </svg>
  );
}

function Item({ q, a, i, open, onToggle, phone, last }) {
  const [hover, setHover] = useState(false);
  return (
    <div style={{ borderTop: `1px solid ${C.line}`, borderBottom: last ? `1px solid ${C.line}` : "none" }}>
      <button
        type="button"
        id={`faq-btn-${i}`}
        aria-expanded={open}
        aria-controls={`faq-panel-${i}`}
        onClick={onToggle}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 20,
          padding: phone ? "22px 0" : "32px 0",
          background: "none",
          border: 0,
          textAlign: "left",
          fontFamily: FONT,
          fontWeight: 600,
          fontSize: phone ? 18 : "clamp(20px, 2vw, 26px)",
          lineHeight: 1.3,
          color: hover ? C.greenDeep : C.green,
          cursor: "pointer",
        }}
      >
        <span style={{ minWidth: 0, overflowWrap: "break-word" }}>{q}</span>
        <PlusMinus open={open} size={phone ? 24 : 28} />
      </button>
      <div
        id={`faq-panel-${i}`}
        role="region"
        aria-labelledby={`faq-btn-${i}`}
        style={{ display: "grid", gridTemplateRows: open ? "1fr" : "0fr", transition: "grid-template-rows .3s ease" }}
      >
        <div style={{ overflow: "hidden", minHeight: 0 }}>
          <p
            style={{
              margin: 0,
              padding: phone ? "0 0 24px" : "0 48px 36px 0",
              maxWidth: 720,
              color: C.text,
              fontSize: phone ? 15 : 17,
              lineHeight: 1.75,
              opacity: open ? 1 : 0,
              transition: "opacity .3s",
            }}
          >
            {a}
          </p>
        </div>
      </div>
    </div>
  );
}

function Button({ href, children, primary, external, phone }) {
  const [hover, setHover] = useState(false);
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        textDecoration: "none",
        fontFamily: FONT,
        fontWeight: 700,
        fontSize: 16,
        padding: "15px 28px",
        borderRadius: 14,
        boxSizing: "border-box",
        width: phone ? "100%" : "auto",
        transition: "background .15s, border-color .15s",
        background: primary ? (hover ? C.greenDeep : C.green) : hover ? C.mint : C.white,
        color: primary ? C.white : C.green,
        border: `1.5px solid ${primary ? (hover ? C.greenDeep : C.green) : C.green}`,
      }}
    >
      {children}
    </a>
  );
}

export default function Faq() {
  const { tablet, phone } = useScreen();
  const [open, setOpen] = useState(0);
  const digits = PHONE.replace(/\D/g, "");

  return (
    <section
      id="faq"
      style={{
        fontFamily: FONT,
        color: C.green,
        background: C.white,
        padding: phone ? "56px 0" : tablet ? "72px 0" : "104px 0",
      }}
    >
      <div
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          padding: phone ? "0 20px" : "0 28px",
          boxSizing: "border-box",
          display: "grid",
          gridTemplateColumns: tablet ? "1fr" : "minmax(0, 0.8fr) minmax(0, 1.4fr)",
          columnGap: 64,
          rowGap: phone ? 28 : 40,
          alignItems: "start",
        }}
      >
        {/* Left: big heading (stays in view while you read on desktop) */}
        <div style={{ position: tablet ? "static" : "sticky", top: 96 }}>
          <h2
            style={{
              margin: 0,
              fontSize: phone ? 40 : tablet ? 54 : "clamp(48px, 5.4vw, 72px)",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: C.green,
            }}
          >
            Got questions?
          </h2>
          <p style={{ margin: "18px 0 0", maxWidth: 420, fontSize: phone ? 16 : 18, lineHeight: 1.6, color: C.text }}>
            Clear answers before you take the next step in your career.
          </p>
        </div>

        {/* Right: accordion with hairline dividers, then the call to action */}
        <div>
          <div>
            {FAQS.map(([q, a], i) => (
              <Item
                key={q}
                q={q}
                a={a}
                i={i}
                phone={phone}
                last={i === FAQS.length - 1}
                open={open === i}
                onToggle={() => setOpen(open === i ? -1 : i)}
              />
            ))}
          </div>

          <div style={{ marginTop: phone ? 36 : 48 }}>
            <p style={{ margin: "0 0 20px", fontSize: phone ? 18 : 22, fontWeight: 700, color: C.green }}>Ready to start? Try a demo class first.</p>
            <div style={{ display: "flex", gap: 12, flexDirection: phone ? "column" : "row", flexWrap: "wrap" }}>
              <Button primary phone={phone} href="#contact">
                Book Your Demo Class
              </Button>
              <Button external phone={phone} href={`https://wa.me/${digits}`}>
                Chat on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}