import { useState } from "react";
import { ACCREDITATION } from "../data.js";
import useScreen from "./Usescreen.js";

// Palette taken from the "Absentéisme" reference image (sky blue + deep navy)
const P = {
  bg: "#E9F4FE",     // section background
  shape: "#C8D8E8",  // decorative ribbon
  line: "#C8D8E8",   // card borders
  navy: "#00386A",   // titles, hover border
  muted: "#4F6E8F",  // notes
  white: "#ffffff",
};
const FONT = "Poppins, Inter, system-ui, sans-serif";

// Gold laurel wreath sits behind every logo (file lives in /public/bg.png)
const WREATH = "/bg.png";

// Soft ribbon behind the heading, scaled for each screen size
function Ribbon({ phone, tablet }) {
  const width = phone ? 300 : tablet ? 460 : 620;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 300"
      style={{
        position: "absolute",
        top: phone ? -40 : -60,
        left: "50%",
        transform: "translateX(-50%)",
        width,
        height: width * 0.75,
        pointerEvents: "none",
      }}
    >
      <path
        d="M -20 150 C 60 60, 190 20, 250 70 C 310 120, 240 200, 170 170 C 110 145, 150 80, 230 90"
        fill="none"
        stroke={P.shape}
        strokeWidth={phone ? 52 : 70}
        strokeLinecap="round"
      />
    </svg>
  );
}

function BadgeCard({ name, note, img, phone }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: P.white,
        border: `1px solid ${hover ? P.navy : P.line}`,
        borderRadius: phone ? 18 : 24,
        padding: phone ? "14px 8px 16px" : "18px 12px 18px",
        textAlign: "center",
        height: "100%",
        boxSizing: "border-box",
        boxShadow: hover ? "0 16px 34px rgba(0, 56, 106, 0.16)" : "0 6px 18px rgba(0, 56, 106, 0.06)",
        transform: hover ? "translateY(-4px)" : "none",
        transition: "transform .2s, box-shadow .2s, border-color .2s",
      }}
    >
      {/* Wreath + logo */}
      <div
        style={{
          width: "100%",
          maxWidth: phone ? 130 : 180,
          aspectRatio: "1 / 1",
          margin: "0 auto 8px",
          display: "grid",
          placeItems: "center",
          backgroundImage: `url(${WREATH})`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "contain",
        }}
      >
        {img && (
          <img
            src={img}
            alt={`${name} badge`}
            loading="lazy"
            style={{
              display: "block",
              width: "auto",
              height: "auto",
              maxWidth: "52%",
              maxHeight: "44%",
              objectFit: "contain",
            }}
          />
        )}
      </div>

      <strong style={{ display: "block", fontSize: phone ? 18 : 22, lineHeight: 1.2, color: P.navy }}>{name}</strong>
      <span style={{ display: "block", marginTop: 2, color: P.muted, fontSize: phone ? 12.5 : 14, lineHeight: 1.35 }}>{note}</span>
    </div>
  );
}

export default function Accreditation() {
  const { tablet, phone } = useScreen();
  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        background: P.bg,
        fontFamily: FONT,
        padding: phone ? "48px 16px" : tablet ? "64px 28px" : "88px 32px",
      }}
    >
      <Ribbon phone={phone} tablet={tablet} />

      <div style={{ position: "relative", maxWidth: 1200, margin: "0 auto" }}>
        {/* Heading */}
        <div style={{ textAlign: "center", maxWidth: 1100, margin: phone ? "0 auto 32px" : "0 auto 48px" }}>
          <h2
            style={{
              margin: 0,
              fontWeight: 800,
              color: P.navy,
              fontSize: "clamp(20px, 5.4vw, 52px)",
              whiteSpace: "nowrap",
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
            }}
          >
            Accreditation and recognition
          </h2>
          <p
            style={{
              margin: "16px auto 0",
              maxWidth: 760,
              fontWeight: 600,
              color: P.navy,
              fontSize: phone ? 17 : "clamp(18px, 2vw, 24px)",
              lineHeight: 1.35,
            }}
          >
            Our programs are recognised by respected standards and skill-development bodies.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gap: phone ? 12 : 20,
            gridTemplateColumns: phone ? "repeat(2, minmax(0, 1fr))" : tablet ? "repeat(3, minmax(0, 1fr))" : "repeat(5, minmax(0, 1fr))",
          }}
        >
          {ACCREDITATION.map(([name, note, img]) => (
            <BadgeCard key={name} name={name} note={note} img={img} phone={phone} />
          ))}
        </div>
      </div>
    </section>
  );
}