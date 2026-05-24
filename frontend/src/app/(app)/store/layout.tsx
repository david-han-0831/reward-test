"use client";

import { StoreScreen } from "@/components/cashtouch/commerce-screens";

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <StoreScreen />
      {children}
    </div>
  );
}
