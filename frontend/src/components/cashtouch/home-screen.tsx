"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useApp } from "@/context/app-context";
import { CT_MISSIONS, CT_REVIEWS } from "@/lib/data";
import { textColors } from "@/lib/ui-tokens";
import {
  CT_Scroll,
  CT_SectionHead,
  CT_StatusBar,
} from "@/components/cashtouch/primitives";

export function HomeScreen() {
  const { cash, brandColor, brandGrad, dark } = useApp();
  const [bannerIdx, setBannerIdx] = useState(0);
  const t = textColors(dark);

  const banners = [
    {
      bg: brandGrad,
      title: "🎉 신규 가입 보너스!",
      sub: "가입 축하 100캐시가 적립되었어요",
    },
    {
      bg: "linear-gradient(135deg,#007AFF 0%,#5AC8FA 100%)",
      title: "⚡ 오늘의 퀴즈 오픈!",
      sub: "5문제 맞히고 50캐시를 받아가세요",
    },
    {
      bg: "linear-gradient(135deg,#34C759 0%,#30D158 100%)",
      title: "🛍 새 체험단 등록!",
      sub: "제주 감귤 체험단 신청 마감 D-3",
    },
  ];

  useEffect(() => {
    const id = setInterval(
      () => setBannerIdx((i) => (i + 1) % banners.length),
      3500,
    );
    return () => clearInterval(id);
  }, [banners.length]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: t.pageBg,
      }}
    >
      <CT_StatusBar dark={dark} />
      <CT_Scroll top={0} bottom={80}>
        <div
          style={{
            background: t.headerBg,
            paddingTop: 62,
            paddingBottom: 20,
            borderBottom: `0.5px solid ${t.divider}`,
          }}
        >
          <div style={{ padding: "6px 20px 0" }}>
            <div
              style={{
                font: "400 14px/1 var(--font-pro)",
                color: t.secondary,
                marginBottom: 6,
              }}
            >
              안녕하세요, 김민준님 👋
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 10,
                marginBottom: 4,
              }}
            >
              <div
                style={{
                  font: "800 38px/1 var(--font-pro)",
                  color: t.primary,
                  letterSpacing: "-0.02em",
                }}
              >
                {cash.toLocaleString()}
              </div>
              <div
                style={{
                  padding: "4px 12px",
                  borderRadius: 999,
                  background: brandGrad,
                  color: "#fff",
                  font: "700 13px/1 var(--font-pro)",
                  boxShadow: `0 2px 10px ${brandColor}44`,
                  marginBottom: 2,
                }}
              >
                캐시
              </div>
            </div>
            <div
              style={{
                font: "400 13px/1 var(--font-pro)",
                color: t.secondary,
              }}
            >
              이번 달 적립{" "}
              <span style={{ color: brandColor, fontWeight: 600 }}>
                +320캐시
              </span>{" "}
              · 사용 -150캐시
            </div>
          </div>
        </div>

        <div style={{ padding: "18px 20px 0" }}>
          <div
            style={{
              height: 116,
              borderRadius: 20,
              overflow: "hidden",
              position: "relative",
              background: banners[bannerIdx].bg,
              transition: "background 0.6s ease",
            }}
          >
            <div style={{ padding: "20px 20px" }}>
              <div
                style={{
                  font: "700 18px/1.3 var(--font-pro)",
                  color: "#fff",
                }}
              >
                {banners[bannerIdx].title}
              </div>
              <div
                style={{
                  font: "400 13px/1.5 var(--font-pro)",
                  color: "rgba(255,255,255,0.85)",
                  marginTop: 5,
                }}
              >
                {banners[bannerIdx].sub}
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                bottom: 12,
                right: 16,
                display: "flex",
                gap: 5,
              }}
            >
              {banners.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`배너 ${i + 1}`}
                  onClick={() => setBannerIdx(i)}
                  style={{
                    width: i === bannerIdx ? 18 : 6,
                    height: 6,
                    borderRadius: 3,
                    background: "rgba(255,255,255,0.9)",
                    border: "none",
                    padding: 0,
                    cursor: "pointer",
                    transition: "width 0.3s ease",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        <div style={{ paddingTop: 26 }}>
          <CT_SectionHead
            title="오늘의 미션"
            action="전체보기"
            onAction={() => {}}
          />
          <div
            style={{
              display: "flex",
              gap: 12,
              paddingLeft: 20,
              paddingRight: 20,
              overflowX: "auto",
              paddingBottom: 4,
            }}
          >
            {CT_MISSIONS.map((m) => (
              <Link
                key={m.id}
                href={`/mission/${m.id}`}
                style={{
                  background: t.cardBg,
                  borderRadius: 20,
                  padding: 16,
                  minWidth: 130,
                  flexShrink: 0,
                  textDecoration: "none",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.07)",
                }}
              >
                <div style={{ fontSize: 30, marginBottom: 10 }}>{m.icon}</div>
                <div
                  style={{
                    font: "600 14px/1.35 var(--font-pro)",
                    color: t.primary,
                    marginBottom: 10,
                  }}
                >
                  {m.name}
                </div>
                <div
                  style={{
                    display: "inline-flex",
                    padding: "5px 10px",
                    borderRadius: 999,
                    background: `${m.color}22`,
                    color: m.color,
                    font: "700 12px/1 var(--font-pro)",
                  }}
                >
                  +{m.reward}캐시
                </div>
              </Link>
            ))}
          </div>
          <div style={{ padding: "0 20px", marginTop: -14, textAlign: "right" }}>
            <Link
              href="/mission"
              style={{
                font: "400 13px/1 var(--font-pro)",
                color: "var(--label-secondary)",
              }}
            >
              전체보기 ›
            </Link>
          </div>
        </div>

        <div style={{ paddingTop: 28 }}>
          <CT_SectionHead title="신규 체험단" action="더보기" />
          <div
            style={{
              padding: "0 20px",
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            {CT_REVIEWS.slice(0, 3).map((r) => (
              <Link
                key={r.id}
                href={`/review/${r.id}`}
                style={{
                  background: t.cardBg,
                  borderRadius: 20,
                  overflow: "hidden",
                  display: "flex",
                  textDecoration: "none",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                }}
              >
                <div
                  style={{
                    width: 84,
                    background: `${r.color}18`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 32,
                    flexShrink: 0,
                  }}
                >
                  {r.emoji}
                </div>
                <div style={{ flex: 1, padding: "12px 14px" }}>
                  <div
                    style={{
                      font: "600 13px/1.4 var(--font-pro)",
                      color: t.primary,
                      marginBottom: 3,
                    }}
                  >
                    {r.name}
                  </div>
                  <div
                    style={{
                      font: "400 11px/1 var(--font-pro)",
                      color: t.secondary,
                      marginBottom: 8,
                    }}
                  >
                    {r.brand} · {r.benefit}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: 8,
                      alignItems: "center",
                    }}
                  >
                    <div
                      style={{
                        flex: 1,
                        height: 3,
                        borderRadius: 2,
                        background: "rgba(120,120,128,0.16)",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          height: "100%",
                          width: `${(r.applied / r.max) * 100}%`,
                          background: r.color,
                          borderRadius: 2,
                        }}
                      />
                    </div>
                    <div
                      style={{
                        padding: "2px 8px",
                        borderRadius: 999,
                        background:
                          r.daysLeft <= 2 ? "#FF3B30" : brandColor,
                        color: "#fff",
                        font: "700 10px/1 var(--font-pro)",
                        flexShrink: 0,
                      }}
                    >
                      D-{r.daysLeft}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ padding: "8px 20px 0", textAlign: "right" }}>
            <Link
              href="/review"
              style={{
                font: "400 13px/1 var(--font-pro)",
                color: "var(--label-secondary)",
              }}
            >
              더보기 ›
            </Link>
          </div>
        </div>

        <div style={{ padding: "24px 20px 0" }}>
          <div
            style={{
              background: t.cardBg,
              borderRadius: 20,
              overflow: "hidden",
              boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
            }}
          >
            <div
              style={{
                padding: "16px 20px 12px",
                borderBottom: `0.5px solid ${t.divider}`,
              }}
            >
              <div
                style={{
                  font: "600 15px/1 var(--font-pro)",
                  color: t.primary,
                }}
              >
                이번 달 활동
              </div>
            </div>
            {[
              { label: "참여한 미션", value: "14회", icon: "⚡" },
              { label: "신청한 체험단", value: "3개", icon: "🛍" },
              { label: "발급된 쿠폰", value: "2장", icon: "🎟" },
            ].map((item, i) => (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "13px 20px",
                  borderBottom: i < 2 ? `0.5px solid ${t.divider}` : "none",
                }}
              >
                <div style={{ fontSize: 18, marginRight: 12 }}>{item.icon}</div>
                <div
                  style={{
                    flex: 1,
                    font: "400 15px/1 var(--font-pro)",
                    color: t.primary,
                  }}
                >
                  {item.label}
                </div>
                <div
                  style={{
                    font: "700 15px/1 var(--font-pro)",
                    color: brandColor,
                  }}
                >
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ height: 32 }} />
      </CT_Scroll>
    </div>
  );
}
