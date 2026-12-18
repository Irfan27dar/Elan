import { TICKER } from "@/lib/content";
export default function Ticker() {
  const row = [...TICKER, ...TICKER];
  return (
    <div style={{ background: "var(--oak)", color: "var(--cream)", overflow: "hidden", padding: "18px 0" }}>
      <div style={{ display: "flex", width: "max-content", animation: "ticker 48s linear infinite" }}>
        {[0, 1].map(k => <div key={k} style={{ display: "flex" }}>{row.map((t, i) =>
          <span key={i} className="serif" style={{ fontSize: 22, fontStyle: "italic", padding: "0 28px", whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 56 }}>
            {t}<i style={{ width: 5, height: 5, borderRadius: 9, background: "var(--sand)", display: "inline-block" }} /></span>)}</div>)}
      </div>
    </div>
  );
}
