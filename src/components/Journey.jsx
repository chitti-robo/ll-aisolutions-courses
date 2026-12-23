import useScreen from "./Usescreen.js";
import { FONT } from "./Theme.js";

// Palette taken from the "Impact" reference image
const G = {
  bg: "#D5F5E1",     // pale mint background
  shape: "#B5DBC8",  // decorative ribbon
  dark: "#00543A",   // text, banners, button
  mid: "#0A6B48",    // gradient end / hover
  white: "#FFFFFF",
};

const STEPS = [
  {
    title: "Industry-Ready Training",
    text: "Build the skills employers look for with an industry-aligned curriculum and hands-on projects.",
    img: "https://res.cloudinary.com/dsg6jkvon/image/upload/v1791869809/pexels-himanuuu-37368295_dwy6hg.jpg",
    alt: "Students learning hands-on with laptops in a training session",
  },
  {
    title: "Certified Programs",
    text: "Earn certifications through hybrid programs that validate your expertise in AI, data and cloud.",
    img: "https://res.cloudinary.com/dsg6jkvon/image/upload/v1791870272/j2_tdydcw.png",
    alt: "Learner holding a course certificate",
  },
  {
    title: "Get Placed",
    text: "Tap into hiring drives, internships and partner companies to land your first or next role.",
    img: "https://res.cloudinary.com/dsg6jkvon/image/upload/v1791458952/interview_pbgrqv.jpg",
    alt: "Candidate shaking hands after a successful interview",
  },
];

const NOTCH = 26;
const OVERLAP = 20;

// Big looping ribbon behind the content, like the reference image
function Ribbon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 700"
      preserveAspectRatio="xMidYMid slice"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    >
      <path
        d="M 330 -40 C 140 60, 120 260, 300 300 C 470 335, 520 180, 380 150 C 250 125, 170 280, 220 430 C 270 580, 400 640, 470 760"
        fill="none"
        stroke={G.shape}
        strokeWidth="110"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Photo({ src, alt }) {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: "4 / 4.4",
        borderRadius: "20px 20px 0 0",
        overflow: "hidden",
        clipPath: "polygon(0 0, 100% 0, 100% 80%, 50% 100%, 0 80%)",
        background: `linear-gradient(135deg, ${G.mid} 0%, ${G.dark} 100%)`,
      }}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />
    </div>
  );
}

function Banner({ title, index, tablet }) {
  const first = index === 0;
  const gradient = `linear-gradient(90deg, ${G.dark} 0%, ${G.mid} 100%)`;
  return (
    <div
      style={
        tablet
          ? {
              marginTop: -18,
              position: "relative",
              borderRadius: 14,
              background: gradient,
              padding: "16px 20px",
              boxShadow: "0 10px 22px rgba(0, 84, 58, 0.25)",
            }
          : {
              marginTop: 28,
              marginLeft: first ? 0 : -OVERLAP,
              width: first ? "100%" : `calc(100% + ${OVERLAP}px)`,
              boxSizing: "border-box",
              background: gradient,
              padding: `20px ${NOTCH + 12}px`,
              clipPath: `polygon(0 0, calc(100% - ${NOTCH}px) 0, 100% 50%, calc(100% - ${NOTCH}px) 100%, 0 100%, ${NOTCH}px 50%)`,
            }
      }
    >
      <h3
        style={{
          margin: 0,
          textAlign: "center",
          color: G.white,
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: tablet ? 20 : "clamp(17px, 1.6vw, 22px)",
          lineHeight: 1.25,
        }}
      >
        {title}
      </h3>
    </div>
  );
}

export default function Journey() {
  const { tablet, phone } = useScreen();

  return (
    <section
      id="journey"
      style={{
        position: "relative",
        overflow: "hidden",
        background: G.bg,
        padding: phone ? "56px 20px" : "88px 32px",
      }}
    >
      <Ribbon />

      <div style={{ position: "relative", maxWidth: 1200, margin: "0 auto" }}>
        {/* Heading */}
        <div style={{ textAlign: "center", maxWidth: 760, margin: "0 auto 56px" }}>
          <h2
            style={{
              margin: 0,
              fontFamily: FONT,
              fontWeight: 800,
              color: G.dark,
              fontSize: phone ? 40 : "clamp(44px, 5vw, 64px)",
              lineHeight: 1.1,
            }}
          >
            A student's journey
          </h2>
          <p
            style={{
              margin: "18px 0 0",
              fontFamily: FONT,
              fontWeight: 700,
              color: G.dark,
              fontSize: phone ? 20 : "clamp(22px, 2.4vw, 30px)",
              lineHeight: 1.3,
            }}
          >
            From your first class to your first role, we walk with you at every step.
          </p>
        </div>

        <ol
          style={{
            listStyle: "none",
            padding: 0,
            margin: "0 auto",
            maxWidth: tablet ? 520 : "none",
            display: "grid",
            gridTemplateColumns: tablet ? "1fr" : "repeat(3, minmax(0, 1fr))",
            columnGap: tablet ? 0 : 28,
            rowGap: tablet ? 44 : 0,
          }}
        >
          {STEPS.map((s, i) => (
            <li key={s.title} style={{ minWidth: 0 }}>
              <Photo src={s.img} alt={s.alt} />
              <Banner title={s.title} index={i} tablet={tablet} />
              <p
                style={{
                  margin: "20px 0 0",
                  textAlign: "center",
                  color: G.dark,
                  fontFamily: FONT,
                  fontWeight: 500,
                  fontSize: phone ? 16 : 17,
                  lineHeight: 1.7,
                  padding: tablet ? "0 6px" : "0 10px",
                }}
              >
                {s.text}
              </p>
            </li>
          ))}
        </ol>

        <div style={{ textAlign: "center", marginTop: 48 }}>
          <a
            href="#contact"
            onMouseEnter={(e) => {
              e.currentTarget.style.background = G.mid;
              e.currentTarget.style.borderColor = G.mid;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = G.dark;
              e.currentTarget.style.borderColor = G.dark;
            }}
            style={{
              display: "inline-block",
              textDecoration: "none",
              fontFamily: FONT,
              fontWeight: 700,
              fontSize: phone ? 16 : 18,
              color: G.white,
              background: G.dark,
              border: `1px solid ${G.dark}`,
              borderRadius: 14,
              padding: phone ? "15px 24px" : "16px 34px",
              boxShadow: "0 8px 18px rgba(0, 84, 58, 0.25)",
              transition: "background .15s, border-color .15s",
            }}
          >
            Book Your Demo Class Today &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}