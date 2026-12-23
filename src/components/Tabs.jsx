import { C, FONT } from "./Theme";

export default function Tabs({ items, active, onChange }) {
  return (
    <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginBottom: 30 }}>
      {items.map((x) => (
        <button
          key={x}
          type="button"
          onClick={() => onChange(x)}
          style={{
            cursor: "pointer",
            fontFamily: FONT,
            fontWeight: 600,
            fontSize: 15,
            padding: "10px 22px",
            borderRadius: 999,
            border: `1px solid ${x === active ? C.blue : C.line}`,
            background: x === active ? C.blue : C.white,
            color: x === active ? C.white : C.navy,
          }}
        >
          {x}
        </button>
      ))}
    </div>
  );
}