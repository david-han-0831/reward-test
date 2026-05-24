"use client";

import { PushRoute } from "@/components/cashtouch/push-route";
import { QuizScreen } from "@/components/cashtouch/mission-screens";

export default function MissionQuizPage() {
  return (
    <PushRoute title="OX 퀴즈" backHref="/mission">
      <QuizScreen />
    </PushRoute>
  );
}
