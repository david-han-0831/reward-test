"use client";

import { notFound, useSearchParams } from "next/navigation";
import { PushRoute } from "@/components/cashtouch/push-route";
import {
  ExchangeConfirmSheet,
  ProductDetailContent,
} from "@/components/cashtouch/commerce-screens";
import type { ProductItem } from "@/lib/data";

export function StoreDetailClient({ item }: { item: ProductItem }) {
  const searchParams = useSearchParams();
  const step = searchParams.get("step");

  return (
    <PushRoute title={item.brand} backHref="/store">
      <ProductDetailContent item={item} />
      {step === "confirm" && <ExchangeConfirmSheet item={item} />}
    </PushRoute>
  );
}

export function StoreDetailGuard({ item }: { item: ProductItem | undefined }) {
  if (!item) notFound();
  return <StoreDetailClient item={item} />;
}
