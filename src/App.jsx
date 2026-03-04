import { useState, useMemo } from "react";
import { C } from "./constants/colors";
import { genData } from "./data/mockData";
import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";
import DashboardSubHeader from "./components/layout/DashboardSubHeader";
import OverviewDashboard from "./components/pages/OverviewDashboard";
import PlaceholderPage from "./components/pages/PlaceholderPage";

export default function App() {
  const [activePage, setActivePage] = useState("dashboards");
  const d = useMemo(() => genData(), []);

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        background: C.bgMain,
        overflow: "hidden",
      }}
    >
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          minWidth: 0,
        }}
      >
        <Header />
        {activePage === "dashboards" && <DashboardSubHeader />}
        <div
          style={{
            flex: 1,
            overflow: "auto",
            padding:
              activePage === "dashboards" ? "14px 20px" : "24px 20px",
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          {activePage === "dashboards" ? (
            <OverviewDashboard data={d} />
          ) : (
            <PlaceholderPage />
          )}
        </div>
      </div>
    </div>
  );
}
