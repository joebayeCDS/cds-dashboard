import { C } from "../../constants/colors";

export default function ChartCard({ title, subtitle, children, height = 200 }) {
  return (
    <div
      style={{
        background: C.white,
        borderRadius: 10,
        padding: "14px 16px",
        border: `1px solid ${C.gray200}`,
        display: "flex",
        flexDirection: "column",
        gap: 8,
      }}
    >
      <div>
        <div
          style={{ fontSize: 12.5, fontWeight: 600, color: C.gray700 }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{ fontSize: 10.5, color: C.gray400, marginTop: 1 }}
          >
            {subtitle}
          </div>
        )}
      </div>
      <div style={{ height }}>{children}</div>
    </div>
  );
}
