"use client";

import { MissionListScreen } from "@/components/cashtouch/mission-screens";

export default function MissionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <MissionListScreen />
      {children}
    </div>
  );
}
