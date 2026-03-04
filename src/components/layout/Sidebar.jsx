import { Car } from "lucide-react";
import { C } from "../../constants/colors";
import { sidebarItems, sidebarBottom } from "../../constants/navigation";

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <div
      style={{
        width: 64,
        background: "#1e2a3a",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: 12,
        flexShrink: 0,
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 4,
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background: C.primary,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 12,
          }}
        >
          <Car size={20} color="white" />
        </div>
        {sidebarItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            style={{
              width: 52,
              padding: "10px 0",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 3,
              border: "none",
              borderRadius: 8,
              cursor: "pointer",
              background:
                activePage === item.id
                  ? "rgba(59,130,246,0.2)"
                  : "transparent",
              color:
                activePage === item.id ? "#60a5fa" : "rgba(255,255,255,0.55)",
            }}
          >
            <item.icon size={20} />
            <span style={{ fontSize: 9.5, fontWeight: 500 }}>
              {item.label}
            </span>
          </button>
        ))}
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 4,
          paddingBottom: 12,
        }}
      >
        {sidebarBottom.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            style={{
              width: 52,
              padding: "10px 0",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 3,
              border: "none",
              borderRadius: 8,
              cursor: "pointer",
              background:
                activePage === item.id
                  ? "rgba(59,130,246,0.2)"
                  : "transparent",
              color:
                activePage === item.id ? "#60a5fa" : "rgba(255,255,255,0.55)",
            }}
          >
            <item.icon size={20} />
            <span style={{ fontSize: 9.5, fontWeight: 500 }}>
              {item.label}
            </span>
          </button>
        ))}
        <div
          style={{
            fontSize: 9,
            color: "rgba(255,255,255,0.3)",
            marginTop: 4,
          }}
        >
          v1.0
        </div>
      </div>
    </div>
  );
}
