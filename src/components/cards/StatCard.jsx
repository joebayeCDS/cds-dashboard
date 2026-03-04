import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { C } from "../../constants/colors";

export default function StatCard({
  title,
  value,
  icon: Icon,
  change,
  changeLabel,
  accent = C.primary,
  subtitle,
  alert,
  compact,
}) {
  const pos = change !== undefined ? change >= 0 : true;
  return (
    <div
      style={{
        background: C.white,
        borderRadius: 10,
        padding: compact ? "10px 14px" : "14px 16px",
        border: `1px solid ${C.gray200}`,
        display: "flex",
        flexDirection: "column",
        gap: compact ? 3 : 6,
        transition: "box-shadow 0.15s",
        position: "relative",
        overflow: "hidden",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.06)")
      }
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
    >
      {alert && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            background: `linear-gradient(90deg, ${C.red}, ${C.orange})`,
            borderRadius: "10px 10px 0 0",
          }}
        />
      )}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <span
          style={{
            fontSize: compact ? 10 : 10.5,
            color: C.gray500,
            fontWeight: 500,
            textTransform: "uppercase",
            letterSpacing: 0.4,
          }}
        >
          {title}
        </span>
        {Icon && (
          <div
            style={{
              width: compact ? 26 : 30,
              height: compact ? 26 : 30,
              borderRadius: compact ? 6 : 8,
              background: accent + "12",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon size={compact ? 12 : 14} color={accent} />
          </div>
        )}
      </div>
      <div
        style={{
          fontSize: compact ? 17 : 22,
          fontWeight: 700,
          color: C.gray800,
          letterSpacing: -0.5,
        }}
      >
        {typeof value === "number" ? value.toLocaleString() : value}
      </div>
      {(change !== undefined || changeLabel || subtitle) && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            flexWrap: "wrap",
          }}
        >
          {change !== undefined && (
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 2,
                fontSize: 10.5,
                fontWeight: 600,
                color: pos ? C.green : C.red,
              }}
            >
              {pos ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
              {Math.abs(change)}%
            </span>
          )}
          {(changeLabel || subtitle) && (
            <span style={{ fontSize: 10.5, color: C.gray400 }}>
              {changeLabel || subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
