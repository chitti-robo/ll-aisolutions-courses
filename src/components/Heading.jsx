import { C } from "./Theme";

export default function Heading({ title, sub }) {
  return (
    <div style={{ textAlign: "center", maxWidth: 700, margin: "0 auto 40px" }}>
      <h2 style={{ margin: 0, color: C.navy, fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, lineHeight: 1.15, letterSpacing: "-0.02em" }}>
        {title}
      </h2>
      {sub && <p style={{ color: C.muted, margin: "14px 0 0" }}>{sub}</p>}
    </div>
  );
}