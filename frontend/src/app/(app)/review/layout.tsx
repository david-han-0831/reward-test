"use client";

import { ReviewListScreen } from "@/components/cashtouch/commerce-screens";

export default function ReviewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <ReviewListScreen />
      {children}
    </div>
  );
}
