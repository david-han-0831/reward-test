import { Suspense, use } from "react";
import { getProductById } from "@/lib/data";
import { StoreDetailGuard } from "./store-detail-client";

export default function StoreDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const item = getProductById(Number(id));

  return (
    <Suspense fallback={null}>
      <StoreDetailGuard item={item} />
    </Suspense>
  );
}
