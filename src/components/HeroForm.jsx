import { useState } from "react";

// Same endpoint as BrochurePopup, so leads land in the same sheet
const GAS_URL =
  "https://script.google.com/macros/s/AKfycbys96Egrv_cUfBV-Of37l1yrCIes1YFQeN6dG0sTXtMyPpzadHYA3pL_1vLvurhAlQd/exec";

const P = { ink: "#f3eeff", purple: "#3a1c8c", deep: "#2e0f66", line: "rgba(255,255,255,.16)", tint: "rgba(255,255,255,.06)", muted: "#cbbff0" };
const ACCENT = "#e3ff4d";
const ACCENT_TEXT = "#2e0f66";
const ACCENT_GRADIENT = "linear-gradient(135deg,#f2ff85,#e3ff4d 50%,#c6f01f)";
const CARD_BG = "linear-gradient(160deg, rgba(48,20,128,.85) 0%, rgba(24,8,70,.94) 100%)";
const FONT = "Inter, system-ui, sans-serif";

const DEGREES = ["B.Tech / B.E.", "M.Tech / M.E.", "BCA", "MCA", "B.Sc", "M.Sc", "B.Com", "BBA", "MBA", "Other"];

const input = {
  width: "100%", boxSizing: "border-box", height: 46, padding: "0 14px", border: `1px solid ${P.line}`,
  borderRadius: 12, background: P.tint, color: P.ink, fontFamily: FONT, fontSize: 15, outline: "none",
  transition: "border-color .2s, box-shadow .2s, background .2s",
};
const label = { display: "block", fontSize: 11.5, fontWeight: 700, color: "#d9cffa", marginBottom: 7, letterSpacing: ".07em", textTransform: "uppercase" };

const css = `
.hf-row{display:grid;grid-template-columns:1fr 1fr;gap:18px}
@media (max-width:480px){.hf-row{grid-template-columns:1fr}}
.hf input:focus,.hf select:focus{border-color:${ACCENT} !important;box-shadow:0 0 0 3px rgba(227,255,77,.22)}
.hf input:hover,.hf select:hover{border-color:rgba(255,255,255,.32) !important}
.hf input::placeholder{color:#a99bd6}
.hf select{color-scheme:dark}
.hf select option{background:#2a1272;color:#f3eeff}
.hf input:-webkit-autofill,.hf input:-webkit-autofill:focus{-webkit-box-shadow:0 0 0 1000px #2f1680 inset;-webkit-text-fill-color:#f3eeff;caret-color:#fff;transition:background-color 9999s}
.hf strong{color:#e3ff4d}
.hf-submit{transition:transform .15s, filter .15s}
.hf-submit:hover:not(:disabled){transform:translateY(-2px);filter:brightness(1.05)}
`;

export default function HeroForm({ course = { title: "PGP in Forward Deployed Engineering" }, cohortDate = "31st January 2027", seats = 80 }) {
  const [f, setF] = useState({ name: "", email: "", degree: "", year: "", designation: "", phone: "", whatsapp: true });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));
  const valid =
    f.name.trim() && /^\S+@\S+\.\S+$/.test(f.email) && f.degree && /^(19|20)\d{2}$/.test(f.year) && f.designation.trim() && /^[0-9]{10}$/.test(f.phone);

  const submit = async (e) => {
    e.preventDefault();
    if (!valid) return;
    setBusy(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("name", f.name.trim());
      fd.append("email", f.email);
      fd.append("phone", "+91" + f.phone);
      fd.append("whatsapp", f.whatsapp ? "Yes" : "No");
      fd.append("degree", f.degree);
      fd.append("graduationYear", f.year);
      fd.append("designation", f.designation.trim());
      fd.append("course", course.title);
      await fetch(GAS_URL, { method: "POST", mode: "no-cors", body: fd });
      setDone(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="hf"
      style={{
        background: CARD_BG, borderRadius: 20, overflow: "hidden",
        border: "1px solid rgba(227,255,77,.30)",
        boxShadow: "0 30px 80px -10px rgba(10,2,40,.75), 0 0 70px rgba(124,77,255,.35), inset 0 1px 0 rgba(255,255,255,.12)",
        backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)",
        fontFamily: FONT, color: P.ink, minWidth: 0, display: "flex", flexDirection: "column",
      }}
    >
      <style>{css}</style>

      <div style={{ background: "linear-gradient(90deg,#e3ff4d,#c6f01f)", color: P.deep, textAlign: "center", padding: "12px 16px", fontSize: 12.5, fontWeight: 800, letterSpacing: ".06em", textTransform: "uppercase" }}>
        🔥 Cohort limited to {seats} selective seats
      </div>

      {done ? (
        <div style={{ textAlign: "center", padding: "48px 24px" }}>
          <div style={{ width: 60, height: 60, borderRadius: "50%", background: ACCENT, color: ACCENT_TEXT, display: "grid", placeItems: "center", fontSize: 28, fontWeight: 800, margin: "0 auto 14px" }}>✓</div>
          <h3 style={{ margin: "0 0 8px", fontSize: 20 }}>Thank you!</h3>
          <p style={{ margin: 0, color: P.muted, lineHeight: 1.6 }}>We've received your request. Our advisor will call you shortly.</p>
        </div>
      ) : (
        <form onSubmit={submit} style={{ padding: "20px 18px 18px", display: "grid", gap: 18, flex: 1, alignContent: "space-between" }}>
          <div style={{ justifySelf: "center", padding: "7px 18px", borderRadius: 999, background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.16)", fontSize: 13, color: P.muted }}>
            Next Cohort Start Date: <strong>{cohortDate}</strong>
          </div>

          {error && <div style={{ background: "rgba(239,68,68,.15)", color: "#fecaca", borderRadius: 4, padding: "8px 12px", fontSize: 13 }}>{error}</div>}

          <div className="hf-row">
            <div>
              <label style={label} htmlFor="hf-name">Full Name</label>
              <input id="hf-name" required placeholder="John Doe" value={f.name} onChange={set("name")} style={input} />
            </div>
            <div>
              <label style={label} htmlFor="hf-email">Email</label>
              <input id="hf-email" type="email" required placeholder="john@gmail.com" value={f.email} onChange={set("email")} style={input} />
            </div>
          </div>

          <div className="hf-row">
            <div>
              <label style={label} htmlFor="hf-degree">Degree</label>
              <select id="hf-degree" required value={f.degree} onChange={set("degree")} style={{ ...input, cursor: "pointer" }}>
                <option value="" disabled>Select one...</option>
                {DEGREES.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label style={label} htmlFor="hf-year">Graduation Year</label>
              <input id="hf-year" required inputMode="numeric" maxLength={4} placeholder="2019" value={f.year} onChange={(e) => setF((p) => ({ ...p, year: e.target.value.replace(/\D/g, "") }))} style={input} />
            </div>
          </div>

          <div>
            <label style={label} htmlFor="hf-desig">Designation</label>
            <input id="hf-desig" required placeholder="SDE-II" value={f.designation} onChange={set("designation")} style={input} />
          </div>

          <div>
            <label style={label} htmlFor="hf-phone">Phone Number</label>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: 14, top: 0, height: 46, display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 600, color: P.ink, pointerEvents: "none" }}>
                +91 <span style={{ width: 1, height: 18, background: P.line }} />
              </span>
              <input id="hf-phone" type="tel" required maxLength={10} placeholder="6789123450" value={f.phone} onChange={(e) => setF((p) => ({ ...p, phone: e.target.value.replace(/\D/g, "") }))} style={{ ...input, paddingLeft: 62 }} />
            </div>
            <label style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10, fontSize: 13, color: P.muted, cursor: "pointer" }}>
              <input type="checkbox" checked={f.whatsapp} onChange={(e) => setF((p) => ({ ...p, whatsapp: e.target.checked }))} style={{ width: 16, height: 16, accentColor: ACCENT }} />
              This number is also my WhatsApp number
            </label>
          </div>

          <button
            type="submit" disabled={!valid || busy} className="hf-submit"
            style={{
              height: 50, border: 0, borderRadius: 12, fontFamily: FONT, fontSize: 16, fontWeight: 700,
              background: valid ? ACCENT_GRADIENT : "rgba(255,255,255,.12)", color: valid ? ACCENT_TEXT : "#cbbff0",
              boxShadow: valid ? "0 12px 28px -8px rgba(227,255,77,.55)" : "none",
              cursor: valid && !busy ? "pointer" : "not-allowed", opacity: busy ? 0.7 : 1,
            }}
          >
            {busy ? "Sending…" : "Request a Callback →"}
          </button>

          <div style={{ textAlign: "center", fontSize: 12, color: P.muted }}>🔒 Your details are safe · Free career counselling · No spam</div>
        </form>
      )}
    </div>
  );
}