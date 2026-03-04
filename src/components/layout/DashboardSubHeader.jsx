import { ChevronDown } from "lucide-react";
import { C } from "../../constants/colors";

export default function DashboardSubHeader() {
  return (
    <div
      style={{
        background: C.white,
        borderBottom: `1px solid ${C.gray200}`,
        padding: "12px 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexShrink: 0,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <h1
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: C.gray800,
            margin: 0,
          }}
        >
          Dashboards
        </h1>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            background: C.gray100,
            borderRadius: 8,
            padding: 3,
          }}
        >
          <button
            style={{
              padding: "6px 16px",
              borderRadius: 6,
              fontSize: 12.5,
              fontWeight: 500,
              border: "none",
              cursor: "pointer",
              background: C.white,
              color: C.gray800,
              boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
            }}
          >
            Overview
          </button>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 4,
          padding: "6px 12px",
          borderRadius: 8,
          border: `1px solid ${C.gray200}`,
          fontSize: 12,
          color: C.gray500,
          cursor: "pointer",
        }}
      >
        <span>Sub-Organizations</span>
        <ChevronDown size={14} />
      </div>
    </div>
  );
}
