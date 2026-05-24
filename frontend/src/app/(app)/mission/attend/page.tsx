"use client";

import { PushRoute } from "@/components/cashtouch/push-route";
import { AttendanceScreen } from "@/components/cashtouch/mission-screens";

export default function MissionAttendPage() {
  return (
    <PushRoute title="출석 체크" backHref="/mission">
      <AttendanceScreen />
    </PushRoute>
  );
}
