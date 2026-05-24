"use client";

import { notFound } from "next/navigation";
import { use } from "react";
import { PushRoute } from "@/components/cashtouch/push-route";
import { CouponCompleteContent } from "@/components/cashtouch/commerce-screens";
import { getProductById } from "@/lib/data";

export default function StoreCompletePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const item = getProductById(Number(id));
  if (!item) notFound();

  return (
    <PushRoute title={item.brand} backHref="/store">
      <CouponCompleteContent item={item} />
    </PushRoute>
  );
}
