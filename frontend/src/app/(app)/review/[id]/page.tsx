"use client";

import { notFound } from "next/navigation";
import { use } from "react";
import { PushRoute } from "@/components/cashtouch/push-route";
import { ReviewDetailContent } from "@/components/cashtouch/commerce-screens";
import { getReviewById } from "@/lib/data";

export default function ReviewDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const item = getReviewById(Number(id));
  if (!item) notFound();

  return (
    <PushRoute title={item.brand} backHref="/review">
      <ReviewDetailContent item={item} />
    </PushRoute>
  );
}
