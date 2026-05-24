"use client";

import { PushRoute } from "@/components/cashtouch/push-route";
import { AdScreen } from "@/components/cashtouch/mission-screens";

export default function MissionAdPage() {
  return (
    <PushRoute title="광고 시청" backHref="/mission">
      <AdScreen />
    </PushRoute>
  );
}
