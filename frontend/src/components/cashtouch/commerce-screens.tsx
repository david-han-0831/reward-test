"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/app-context";
import type { ProductItem, ReviewItem } from "@/lib/data";
import { CT_PRODUCTS, CT_REVIEWS } from "@/lib/data";
import { textColors } from "@/lib/ui-tokens";
import {
  CT_Btn,
  CT_Scroll,
  CT_StatusBar,
} from "@/components/cashtouch/primitives";

export function ReviewListScreen() {
  const { brandColor, dark } = useApp();
  const [cat, setCat] = useState("전체");
  const t = textColors(dark);
  const cats = ["전체", "식품", "뷰티", "생활", "패션"];
  const filtered =
    cat === "전체" ? CT_REVIEWS : CT_REVIEWS.filter((r) => r.cat === cat);

  return (
    <div style={{ position: "absolute", inset: 0, background: t.pageBg }}>
      <CT_StatusBar dark={dark} />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 106,
          background: dark ? "rgba(0,0,0,0.9)" : "rgba(242,242,247,0.9)",
          backdropFilter: "blur(30px) saturate(180%)",
          zIndex: 5,
        }}
      >
        <div
          style={{
            position: "absolute",
            bottom: 12,
            left: 20,
            font: "700 28px/34px var(--font-pro)",
            color: t.primary,
          }}
        >
          체험단
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 106,
          left: 0,
          right: 0,
          zIndex: 4,
          padding: "8px 0 6px",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: 8,
            paddingLeft: 20,
            paddingRight: 20,
            overflowX: "auto",
          }}
        >
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              style={{
                padding: "7px 16px",
                borderRadius: 999,
                flexShrink: 0,
                border: "none",
                cursor: "pointer",
                background:
                  cat === c
                    ? brandColor
                    : dark
                      ? "rgba(120,120,128,0.24)"
                      : "rgba(120,120,128,0.12)",
                color: cat === c ? "#fff" : t.secondary,
                font: "600 14px/1 var(--font-pro)",
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <CT_Scroll top={150} bottom={80}>
        <div
          style={{
            padding: "12px 20px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          {filtered.map((r) => (
            <Link
              key={r.id}
              href={`/review/${r.id}`}
              style={{
                background: t.cardBg,
                borderRadius: 20,
                overflow: "hidden",
                textDecoration: "none",
                boxShadow: "0 1px 4px rgba(0,0,0,0.07)",
              }}
            >
              <div
                style={{
                  height: 130,
                  background: `linear-gradient(135deg,${r.color}28,${r.color}14)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                }}
              >
                <div style={{ fontSize: 52 }}>{r.emoji}</div>
                <div
                  style={{
                    position: "absolute",
                    top: 12,
                    right: 12,
                    padding: "4px 10px",
                    borderRadius: 999,
                    background: r.daysLeft <= 2 ? "#FF3B30" : brandColor,
                    color: "#fff",
                    font: "700 11px/1 var(--font-pro)",
                  }}
                >
                  D-{r.daysLeft}
                </div>
              </div>
              <div style={{ padding: "14px 16px" }}>
                <div
                  style={{
                    font: "600 14px/1.4 var(--font-pro)",
                    color: t.primary,
                    marginBottom: 4,
                  }}
                >
                  {r.name}
                </div>
                <div
                  style={{
                    font: "400 12px/1 var(--font-pro)",
                    color: t.secondary,
                  }}
                >
                  {r.brand} · {r.benefit}
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div style={{ height: 20 }} />
      </CT_Scroll>
    </div>
  );
}

export function ReviewDetailContent({ item }: { item: ReviewItem }) {
  const { brandColor, dark } = useApp();
  const [applied, setApplied] = useState(false);
  const t = textColors(dark);

  return (
    <CT_Scroll top={0} bottom={24}>
      <div
        style={{
          height: 200,
          background: `linear-gradient(160deg,${item.color}38,${item.color}18)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ fontSize: 64 }}>{item.emoji}</div>
      </div>
      <div style={{ padding: 20 }}>
        <div
          style={{
            font: "700 22px/1.35 var(--font-pro)",
            color: t.primary,
            marginBottom: 20,
          }}
        >
          {item.name}
        </div>
        <div
          style={{
            background: t.cardBgAlt,
            borderRadius: 18,
            padding: "16px 18px",
            marginBottom: 12,
          }}
        >
          <div
            style={{
              font: "800 22px/1 var(--font-pro)",
              color: item.color,
            }}
          >
            {item.benefit}
          </div>
        </div>
        <div
          style={{
            background: t.cardBgAlt,
            borderRadius: 18,
            padding: "16px 18px",
            marginBottom: 18,
          }}
        >
          <div
            style={{
              font: "400 14px/1.65 var(--font-pro)",
              color: t.primary,
            }}
          >
            {item.desc}
          </div>
        </div>
        <CT_Btn
          onPress={() => setApplied(true)}
          disabled={applied}
          brandColor={brandColor}
          full
        >
          {applied ? "✓ 신청 완료! 결과를 기다려주세요" : "신청하기"}
        </CT_Btn>
      </div>
    </CT_Scroll>
  );
}

export function StoreScreen() {
  const { brandColor, dark, cash } = useApp();
  const [cat, setCat] = useState("전체");
  const t = textColors(dark);
  const cats = ["전체", "카페", "편의점", "외식", "쇼핑", "배달", "문화"];
  const filtered =
    cat === "전체" ? CT_PRODUCTS : CT_PRODUCTS.filter((p) => p.cat === cat);

  return (
    <div style={{ position: "absolute", inset: 0, background: t.pageBg }}>
      <CT_StatusBar dark={dark} />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 106,
          background: dark ? "rgba(0,0,0,0.9)" : "rgba(242,242,247,0.9)",
          zIndex: 5,
        }}
      >
        <div
          style={{
            position: "absolute",
            bottom: 12,
            left: 20,
            right: 20,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <div
            style={{
              font: "700 28px/34px var(--font-pro)",
              color: t.primary,
            }}
          >
            교환 스토어
          </div>
          <div
            style={{
              font: "600 14px/1 var(--font-pro)",
              color: brandColor,
            }}
          >
            보유 {cash.toLocaleString()}캐시
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", top: 106, left: 0, right: 0, zIndex: 4 }}>
        <div
          style={{
            display: "flex",
            gap: 8,
            padding: "8px 20px",
            overflowX: "auto",
          }}
        >
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              style={{
                padding: "7px 16px",
                borderRadius: 999,
                flexShrink: 0,
                border: "none",
                cursor: "pointer",
                background:
                  cat === c
                    ? brandColor
                    : dark
                      ? "rgba(120,120,128,0.24)"
                      : "rgba(120,120,128,0.12)",
                color: cat === c ? "#fff" : t.secondary,
                font: "600 14px/1 var(--font-pro)",
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <CT_Scroll top={150} bottom={80}>
        <div
          style={{
            padding: "12px 20px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 12,
          }}
        >
          {filtered.map((p) => {
            const canBuy = cash >= p.cash;
            return (
              <Link
                key={p.id}
                href={`/store/${p.id}`}
                style={{
                  background: t.cardBg,
                  borderRadius: 18,
                  overflow: "hidden",
                  textDecoration: "none",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.07)",
                }}
              >
                <div
                  style={{
                    height: 82,
                    background: `${p.color}18`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 36,
                  }}
                >
                  {p.emoji}
                </div>
                <div style={{ padding: "12px 12px 14px" }}>
                  <div
                    style={{
                      font: "600 13px/1.4 var(--font-pro)",
                      color: t.primary,
                      marginBottom: 8,
                    }}
                  >
                    {p.name}
                  </div>
                  <div
                    style={{
                      font: "700 14px/1 var(--font-pro)",
                      color: canBuy ? brandColor : "#FF3B30",
                    }}
                  >
                    {p.cash.toLocaleString()}캐시
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
        <div style={{ height: 20 }} />
      </CT_Scroll>
    </div>
  );
}

export function ProductDetailContent({ item }: { item: ProductItem }) {
  const router = useRouter();
  const { cash, brandColor, dark } = useApp();
  const t = textColors(dark);
  const canBuy = cash >= item.cash;

  return (
    <CT_Scroll top={0} bottom={24}>
      <div
        style={{
          height: 190,
          background: `${item.color}18`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 64,
        }}
      >
        {item.emoji}
      </div>
      <div style={{ padding: 20 }}>
        <div
          style={{
            font: "700 22px/1.35 var(--font-pro)",
            color: t.primary,
            marginBottom: 22,
          }}
        >
          {item.name}
        </div>
        <CT_Btn
          onPress={
            canBuy
              ? () => router.push(`/store/${item.id}?step=confirm`)
              : undefined
          }
          disabled={!canBuy}
          brandColor={brandColor}
          full
        >
          {canBuy
            ? `교환하기 (${item.cash.toLocaleString()}캐시 차감)`
            : "캐시가 부족합니다"}
        </CT_Btn>
      </div>
    </CT_Scroll>
  );
}

export function ExchangeConfirmSheet({ item }: { item: ProductItem }) {
  const router = useRouter();
  const { brandColor, deductCash } = useApp();

  const confirm = () => {
    deductCash(item.cash);
    router.push(`/store/${item.id}/complete`);
  };

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 20,
        background: "rgba(0,0,0,0.48)",
        backdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "flex-end",
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: "28px 28px 0 0",
          padding: "28px 24px 34px",
          width: "100%",
          animation: "ct-slideUp 0.3s cubic-bezier(0.32,0.72,0,1)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 22 }}>
          <div style={{ fontSize: 50, marginBottom: 10 }}>{item.emoji}</div>
          <div
            style={{
              font: "700 18px/1.3 var(--font-pro)",
              color: "#000",
              marginBottom: 14,
            }}
          >
            {item.name}
          </div>
          <div
            style={{
              font: "700 24px/1 var(--font-pro)",
              color: "#000",
            }}
          >
            {item.cash.toLocaleString()}캐시 차감
          </div>
        </div>
        <CT_Btn onPress={confirm} brandColor={brandColor} full>
          교환하기
        </CT_Btn>
        <button
          type="button"
          onClick={() => router.push(`/store/${item.id}`)}
          style={{
            display: "block",
            width: "100%",
            marginTop: 10,
            textAlign: "center",
            font: "400 16px/1 var(--font-pro)",
            color: "rgba(60,60,67,0.5)",
            padding: 12,
            background: "none",
            border: "none",
            cursor: "pointer",
          }}
        >
          취소
        </button>
      </div>
    </div>
  );
}

export function CouponCompleteContent({ item }: { item: ProductItem }) {
  const router = useRouter();
  const { brandColor, dark } = useApp();
  const t = textColors(dark);
  const couponCode = useMemo(
    () => "CASH-" + Math.random().toString(36).slice(2, 10).toUpperCase(),
    [],
  );

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 28px",
        background: t.pageBg,
      }}
    >
      <div style={{ fontSize: 60, marginBottom: 14 }}>🎉</div>
      <div
        style={{
          font: "700 22px/1.3 var(--font-pro)",
          color: t.primary,
          marginBottom: 28,
        }}
      >
        교환 완료!
      </div>
      <div
        style={{
          width: "100%",
          background: "#fff",
          borderRadius: 20,
          padding: 20,
          marginBottom: 24,
          border: `2px dashed ${brandColor}`,
        }}
      >
        <div
          style={{
            background: "#f2f2f7",
            borderRadius: 10,
            padding: "14px 16px",
            font: "700 17px/1 var(--font-pro)",
            textAlign: "center",
            letterSpacing: "0.06em",
          }}
        >
          {couponCode}
        </div>
      </div>
      <CT_Btn
        onPress={() => router.push("/store")}
        brandColor={brandColor}
        full
      >
        스토어로 돌아가기
      </CT_Btn>
    </div>
  );
}
