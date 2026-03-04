import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";
import { C, ttStyle } from "../../constants/colors";
import ChartCard from "../cards/ChartCard";

// TODO: Plan types should come from API data layer
const plans = [
  { name: "5 Year LTW Package", value: 18, color: "#1d4ed8" },
  { name: "3 Year LTW Package", value: 12, color: "#2563eb" },
  { name: "1 Year LTW Package", value: 8, color: "#60a5fa" },
  { name: "1 Year Plan Only", value: 10, color: "#89b0d4" },
  { name: "None", value: 8, color: C.gray300 },
];

export default function PlansSoldChart() {
  const total = plans.reduce((s, p) => s + p.value, 0);
  return (
    <ChartCard title="Plans Sold" subtitle="Month-to-date" height={175}>
      <div
        style={{
          display: "flex",
          height: "100%",
          alignItems: "center",
          gap: 16,
        }}
      >
        <ResponsiveContainer width="48%" height={160}>
          <PieChart>
            <Pie
              data={plans}
              cx="50%"
              cy="50%"
              outerRadius={68}
              dataKey="value"
              paddingAngle={3}
            >
              {plans.map((p, i) => (
                <Cell key={i} fill={p.color} />
              ))}
            </Pie>
            <Tooltip contentStyle={ttStyle} />
          </PieChart>
        </ResponsiveContainer>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 7,
          }}
        >
          {plans.map((p, i) => (
            <div
              key={i}
              style={{ display: "flex", alignItems: "center", gap: 8 }}
            >
              <div
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: 2,
                  background: p.color,
                  flexShrink: 0,
                }}
              />
              <span style={{ fontSize: 11, color: C.gray500 }}>{p.name}</span>
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: C.gray800,
                  marginLeft: "auto",
                }}
              >
                {p.value}
              </span>
            </div>
          ))}
          <div
            style={{ height: 1, background: C.gray200, margin: "1px 0" }}
          />
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 11, color: C.gray500 }}>Total Sales</span>
            <span
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: C.gray800,
                marginLeft: "auto",
              }}
            >
              {total}
            </span>
          </div>
        </div>
      </div>
    </ChartCard>
  );
}
