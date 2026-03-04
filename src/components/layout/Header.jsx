import { useState } from "react";
import { ChevronDown, Search, Bell, HelpCircle } from "lucide-react";
import { C } from "../../constants/colors";

export default function Header() {
  const [dealerOpen, setDealerOpen] = useState(false);

  return (
    <div
      style={{
        height: 52,
        background: C.white,
        borderBottom: `1px solid ${C.gray200}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          cursor: "pointer",
          position: "relative",
        }}
        onClick={() => setDealerOpen(!dealerOpen)}
      >
        <span
          style={{ fontSize: 15, fontWeight: 600, color: C.gray800 }}
        >
          Dennis Eakin Kia
        </span>
        <ChevronDown size={14} color={C.gray500} />
        {dealerOpen && (
          <div
            style={{
              position: "absolute",
              top: 32,
              left: 0,
              background: C.white,
              border: `1px solid ${C.gray200}`,
              borderRadius: 8,
              boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
              padding: 6,
              zIndex: 200,
              minWidth: 200,
            }}
          >
            {[
              "Dennis Eakin Kia",
              "Dennis Eakin Chevrolet",
              "Eakin Auto Group",
            ].map((name) => (
              <div
                key={name}
                onClick={() => setDealerOpen(false)}
                style={{
                  padding: "8px 12px",
                  borderRadius: 6,
                  fontSize: 13,
                  cursor: "pointer",
                  color: C.gray700,
                }}
                onMouseEnter={(e) =>
                  (e.target.style.background = C.gray100)
                }
                onMouseLeave={(e) =>
                  (e.target.style.background = "transparent")
                }
              >
                {name}
              </div>
            ))}
          </div>
        )}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 4,
          background: C.gray100,
          borderRadius: 8,
          padding: "6px 14px",
          width: 320,
        }}
      >
        <Search size={15} color={C.gray400} />
        <span style={{ fontSize: 13, color: C.gray400 }}>Search</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <HelpCircle
          size={20}
          color={C.gray400}
          style={{ cursor: "pointer" }}
        />
        <Bell size={20} color={C.gray400} style={{ cursor: "pointer" }} />
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: "50%",
            background: C.primary,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontSize: 12,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          JB
        </div>
      </div>
    </div>
  );
}
