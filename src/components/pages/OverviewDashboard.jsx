import {
  Radio,
  Package,
  CheckCircle2,
  WifiOff,
  AlertTriangle,
  MapPin,
  Users,
  FileText,
  Calendar,
  Shield,
} from "lucide-react";
import { C } from "../../constants/colors";
import StatCard from "../cards/StatCard";
import ChartCard from "../cards/ChartCard";
import GeofenceBars from "../charts/GeofenceBars";
import PlansSoldChart from "../charts/PlansSoldChart";
import IMSBanner from "../banners/IMSBanner";

export default function OverviewDashboard({ data: d }) {
  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {/* Row 1 — Top Stats */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, 1fr)",
            gap: 10,
          }}
        >
          <StatCard
            title="CarRx Inventory"
            value={d.totalCarRx}
            icon={Radio}
            change={d.chg[0]}
            changeLabel="vs last month"
            accent={C.purple}
            subtitle="all devices in system"
          />
          <StatCard
            title="Unused Devices"
            value={d.unusedDevices}
            icon={Package}
            accent={C.orange}
            subtitle="in parts inventory"
          />
          <StatCard
            title="Device Installations"
            value={d.installs.thisMonth}
            icon={CheckCircle2}
            accent={C.green}
            subtitle="this month"
          />
          <StatCard
            title="Disconnected Devices"
            value={d.disconnectedBatteries}
            icon={WifiOff}
            accent={C.red}
            alert
            subtitle="need attention"
          />
          <StatCard
            title="Vehicles Off-Lot"
            value={d.outsideGeofence}
            icon={AlertTriangle}
            accent={C.red}
            alert
            subtitle="not in any geofence"
          />
        </div>

        {/* Row 2 — Charts */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 3fr",
            gap: 10,
          }}
        >
          <PlansSoldChart />
          <ChartCard
            title="Vehicles by Geofence"
            subtitle={`${d.geofences.reduce((s, g) => s + g.count, 0)} vehicles across ${d.geofenceCount} zones`}
            height={175}
          >
            <GeofenceBars geofences={d.geofences} />
          </ChartCard>
        </div>

        {/* Row 3 — Compact System Tiles */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, 1fr)",
            gap: 10,
          }}
        >
          <StatCard
            compact
            title="Geofences Active"
            value={d.geofenceCount}
            icon={MapPin}
            accent={C.cyan}
            subtitle="zones configured"
          />
          <StatCard
            compact
            title="System Users"
            value={d.totalUsers}
            icon={Users}
            accent={C.purple}
            subtitle="active accounts"
          />
          <StatCard
            compact
            title="Reports Scheduled"
            value={7}
            icon={FileText}
            accent={C.primary}
            subtitle="daily / weekly emails"
          />
          <StatCard
            compact
            title="Member Since"
            value="Nov 24, 2020"
            icon={Calendar}
            accent={C.primary}
            subtitle="5 years"
          />
          <StatCard
            compact
            title="Active Customer Devices"
            value={12047}
            icon={Shield}
            accent={C.green}
            subtitle="activated since Nov 2020"
          />
        </div>

        {/* IMS Integration Banner */}
        <IMSBanner />
      </div>
      <div
        style={{
          textAlign: "center",
          padding: "10px 0 4px",
          fontSize: 10,
          color: C.gray400,
        }}
      >
        Last Updated {new Date().toLocaleDateString()}
      </div>
    </>
  );
}
