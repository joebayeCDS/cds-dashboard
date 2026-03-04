import {
  Car,
  LayoutDashboard,
  FileText,
  Cpu,
  Megaphone,
  Users,
  Settings,
} from "lucide-react";

export const sidebarItems = [
  { icon: Car, label: "Inventory", id: "inventory_page" },
  { icon: LayoutDashboard, label: "Dashboards", id: "dashboards" },
  { icon: FileText, label: "Reports", id: "reports" },
  { icon: Cpu, label: "Devices", id: "devices" },
  { icon: Megaphone, label: "Marketing", id: "marketing" },
];

export const sidebarBottom = [
  { icon: Users, label: "Users", id: "users" },
  { icon: Settings, label: "Settings", id: "settings" },
];
