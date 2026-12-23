// Palette sampled from ll-aisolutions.com
export const C = {
  navy: "#14213d",
  blue: "#365cb1",
  tint: "#eef2fb",
  line: "#eef0f3",
  white: "#ffffff",
  muted: "#5b6475",
};

export const FONT = "Inter, system-ui, sans-serif";

// Shared inline style objects
export const card = { background: C.white, border: `1px solid ${C.line}`, borderRadius: 18, padding: 24, boxSizing: "border-box" };
export const grid = { display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 260px), 1fr))" };
export const h3 = { fontSize: 18, fontWeight: 700, lineHeight: 1.25, margin: "0 0 8px", color: C.navy };
export const muted = { color: C.muted, margin: 0 };