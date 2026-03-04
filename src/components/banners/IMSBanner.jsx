import { AlertTriangle } from "lucide-react";
import { C } from "../../constants/colors";

export default function IMSBanner({ hasIMS = false }) {
  if (hasIMS) return null;
  return (
    <div
      style={{
        padding: "12px 16px",
        background: C.white,
        borderRadius: 10,
        border: `1px solid ${C.orange}30`,
        display: "flex",
        alignItems: "center",
        gap: 12,
      }}
    >
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: 8,
          background: C.orange + "15",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <AlertTriangle size={18} color={C.orange} />
      </div>
      <div>
        <div style={{ fontSize: 12, fontWeight: 600, color: C.gray700 }}>
          No IMS Integration Connected
        </div>
        <div style={{ fontSize: 11, color: C.gray500, marginTop: 1 }}>
          Connect vAuto, MAX Inventory, Tekion (coming soon), or another
          inventory management system to unlock IMS coverage metrics, active vs
          inactive inventory tracking, and privacy compliance alerts.
        </div>
      </div>
    </div>
  );
}
