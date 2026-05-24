"use client";

import { usePathname } from "next/navigation";
import { useApp } from "@/context/app-context";
import {
  CT_CashPopup,
  CT_Frame,
  CT_TabBar,
} from "@/components/cashtouch/primitives";

const TAB_FROM_PATH: Record<string, string> = {
  "/home": "home",
  "/mission": "mission",
  "/review": "review",
  "/store": "store",
  "/my": "my",
};

function resolveActiveTab(pathname: string): string {
  if (pathname.startsWith("/mission")) return "mission";
  if (pathname.startsWith("/review")) return "review";
  if (pathname.startsWith("/store")) return "store";
  if (pathname.startsWith("/my")) return "my";
  return TAB_FROM_PATH[pathname] ?? "home";
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { dark, brandColor, popup, closePopup } = useApp();
  const activeTab = resolveActiveTab(pathname);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        padding: 24,
      }}
    >
      <CT_Frame dark={dark}>
        <div style={{ position: "absolute", inset: 0 }}>{children}</div>
        <CT_TabBar active={activeTab} brandColor={brandColor} dark={dark} />
        {popup && (
          <CT_CashPopup
            amount={popup.amount}
            brandColor={brandColor}
            onClose={closePopup}
          />
        )}
      </CT_Frame>
    </div>
  );
}
