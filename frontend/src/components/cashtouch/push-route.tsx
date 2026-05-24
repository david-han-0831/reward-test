"use client";

import { useRouter } from "next/navigation";
import { useApp } from "@/context/app-context";
import { CT_Push } from "@/components/cashtouch/primitives";

export function PushRoute({
  title,
  children,
  backHref,
}: {
  title: string;
  children: React.ReactNode;
  backHref: string;
}) {
  const router = useRouter();
  const { dark, brandColor } = useApp();

  return (
    <CT_Push
      visible
      title={title}
      onBack={() => router.push(backHref)}
      dark={dark}
      brandColor={brandColor}
    >
      {children}
    </CT_Push>
  );
}
