import useScreen from "./Usescreen.js";
import { C, FONT } from "./Theme.js";

export default function Section({ id, alt, children }) {
  const { tablet, phone } = useScreen();
  return (
    <section id={id} style={{ background: alt ? C.tint : C.white, padding: tablet ? "60px 0" : "84px 0", fontFamily: FONT, color: C.navy }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: phone ? "0 16px" : "0 28px", boxSizing: "border-box" }}>
        {children}
      </div>
    </section>
  );
}