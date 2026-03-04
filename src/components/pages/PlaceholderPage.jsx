import { C } from "../../constants/colors";

export default function PlaceholderPage() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: 300,
        color: C.gray400,
        fontSize: 14,
      }}
    >
      Select &ldquo;Dashboards&rdquo; to view metrics
    </div>
  );
}
