import { C, BLUES } from "../../constants/colors";

export default function GeofenceBars({ geofences }) {
  const max = Math.max(...geofences.map((x) => x.count));
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 8,
        height: "100%",
        justifyContent: "center",
      }}
    >
      {geofences.map((g, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            style={{
              fontSize: 11,
              color: C.gray600,
              width: 110,
              flexShrink: 0,
              textAlign: "right",
            }}
          >
            {g.name}
          </span>
          <div
            style={{
              flex: 1,
              height: 24,
              background: C.gray100,
              borderRadius: 6,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: (g.count / max) * 100 + "%",
                background: BLUES[i % BLUES.length],
                borderRadius: 6,
                transition: "width 0.3s",
              }}
            />
          </div>
          <span
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: C.gray800,
              minWidth: 36,
              textAlign: "right",
            }}
          >
            {g.count}
          </span>
        </div>
      ))}
    </div>
  );
}
