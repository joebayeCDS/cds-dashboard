// TODO: Replace genData() with API fetch from CDS backend.
// The shape of the returned object is the contract for all dashboard components.
export function genData() {
  const m = (b, v = 0.15) =>
    Math.round(b * (1 + (Math.random() * v * 2 - v)));
  const chg = () => +(5 + Math.random() * 12 - 4).toFixed(1);
  const totalCarRx = m(424);
  const geofences = [
    { name: "Main Lot", count: m(168) },
    { name: "Overflow Lot", count: m(48) },
    { name: "Service Drive", count: m(20) },
    { name: "Off-Site Storage", count: m(28) },
  ];
  return {
    totalCarRx,
    unusedDevices: m(34),
    disconnectedBatteries: m(6),
    outsideGeofence: m(9),
    geofenceCount: geofences.length,
    totalUsers: m(22),
    geofences,
    installs: { thisMonth: m(52) },
    chg: Array.from({ length: 10 }, chg),
  };
}
