import type { Metadata } from "next";
import { AppProvider } from "@/context/app-context";
import "./globals.css";

export const metadata: Metadata = {
  title: "캐시터치 — 앱테크 플랫폼",
  description: "터치가 캐시가 되는 세상",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" data-mode="light" suppressHydrationWarning>
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
