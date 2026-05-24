"use client";

import { useApp } from "@/context/app-context";
import { textColors } from "@/lib/ui-tokens";
import { CT_Scroll, CT_StatusBar } from "@/components/cashtouch/primitives";

export function MyScreen() {
  const { cash, brandColor, brandGrad, dark } = useApp();
  const t = textColors(dark);

  const cashHistory = [
    { label: "OX 퀴즈 완료", amount: 50, date: "오늘", type: "earn" as const },
    { label: "출석 체크", amount: 30, date: "오늘", type: "earn" as const },
    { label: "광고 시청 (2회)", amount: 40, date: "어제", type: "earn" as const },
    {
      label: "GS25 모바일 상품권",
      amount: -5000,
      date: "어제",
      type: "use" as const,
    },
  ];

  const menuSections = [
    {
      items: [
        { icon: "💰", label: "캐시 내역", sub: "적립 및 사용 이력 전체" },
        { icon: "🛍", label: "내 체험단", sub: "신청 / 선정 / 진행 현황" },
        { icon: "🎟", label: "쿠폰함", sub: "발급된 쿠폰 보관·조회" },
      ],
    },
    {
      items: [
        { icon: "🔔", label: "알림 설정", sub: "푸시 알림 항목 관리" },
        { icon: "❓", label: "고객센터", sub: "FAQ · 1:1 이메일 문의" },
        { icon: "⚙️", label: "설정", sub: "계정 · 앱 버전 · 로그아웃" },
      ],
    },
  ];

  return (
    <div style={{ position: "absolute", inset: 0, background: t.pageBg }}>
      <CT_StatusBar dark={dark} />
      <CT_Scroll top={0} bottom={80}>
        <div
          style={{
            background: t.headerBg,
            paddingTop: 62,
            borderBottom: `0.5px solid ${t.divider}`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              padding: "12px 20px 18px",
            }}
          >
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 32,
                background: brandGrad,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                font: "700 24px/1 var(--font-pro)",
                color: "#fff",
              }}
            >
              민
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  font: "700 20px/1.3 var(--font-pro)",
                  color: t.primary,
                }}
              >
                김민준
              </div>
              <div
                style={{
                  font: "400 13px/1 var(--font-pro)",
                  color: t.secondary,
                  marginTop: 2,
                }}
              >
                minjun.kim@example.com
              </div>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              borderTop: `0.5px solid ${t.divider}`,
            }}
          >
            {[
              {
                label: "보유 캐시",
                value: cash.toLocaleString(),
                color: brandColor,
              },
              { label: "이번달 적립", value: "+320", color: "#34C759" },
              { label: "이번달 사용", value: "-9,500", color: "#FF3B30" },
            ].map((item, i) => (
              <div
                key={item.label}
                style={{
                  flex: 1,
                  textAlign: "center",
                  padding: "14px 8px",
                  borderRight: i < 2 ? `0.5px solid ${t.divider}` : "none",
                }}
              >
                <div
                  style={{
                    font: "700 16px/1 var(--font-pro)",
                    color: item.color,
                    marginBottom: 4,
                  }}
                >
                  {item.value}
                </div>
                <div
                  style={{
                    font: "400 11px/1 var(--font-pro)",
                    color: t.secondary,
                  }}
                >
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ padding: "22px 20px 0" }}>
          <div
            style={{
              font: "600 16px/1 var(--font-pro)",
              color: t.primary,
              marginBottom: 12,
            }}
          >
            최근 캐시 내역
          </div>
          <div
            style={{
              background: t.cardBg,
              borderRadius: 18,
              overflow: "hidden",
              marginBottom: 22,
            }}
          >
            {cashHistory.map((item, i) => (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "13px 18px",
                  borderBottom:
                    i < cashHistory.length - 1
                      ? `0.5px solid ${t.divider}`
                      : "none",
                }}
              >
                <div>
                  <div
                    style={{
                      font: "400 14px/1 var(--font-pro)",
                      color: t.primary,
                    }}
                  >
                    {item.label}
                  </div>
                  <div
                    style={{
                      font: "400 12px/1 var(--font-pro)",
                      color: t.secondary,
                      marginTop: 3,
                    }}
                  >
                    {item.date}
                  </div>
                </div>
                <div
                  style={{
                    font: "700 14px/1 var(--font-pro)",
                    color: item.type === "earn" ? "#34C759" : "#FF3B30",
                  }}
                >
                  {item.amount > 0
                    ? `+${item.amount.toLocaleString()}`
                    : item.amount.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>

        {menuSections.map((section, si) => (
          <div key={si} style={{ padding: "0 20px", marginBottom: 16 }}>
            <div
              style={{
                background: t.cardBg,
                borderRadius: 18,
                overflow: "hidden",
              }}
            >
              {section.items.map((item, i) => (
                <div
                  key={item.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "14px 18px",
                    borderBottom:
                      i < section.items.length - 1
                        ? `0.5px solid ${t.divider}`
                        : "none",
                  }}
                >
                  <div style={{ fontSize: 20 }}>{item.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        font: "400 16px/1 var(--font-pro)",
                        color: t.primary,
                      }}
                    >
                      {item.label}
                    </div>
                    <div
                      style={{
                        font: "400 12px/1 var(--font-pro)",
                        color: t.secondary,
                        marginTop: 2,
                      }}
                    >
                      {item.sub}
                    </div>
                  </div>
                  <span style={{ color: t.secondary }}>›</span>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div style={{ textAlign: "center", padding: "8px 0 32px" }}>
          <div
            style={{
              font: "400 12px/1 var(--font-pro)",
              color: t.secondary,
            }}
          >
            캐시터치 v1.0.0
          </div>
        </div>
      </CT_Scroll>
    </div>
  );
}
