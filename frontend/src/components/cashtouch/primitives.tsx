"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";

export function CT_Frame({
  children,
  dark = false,
}: {
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <div
      style={{
        position: "relative",
        width: 416,
        height: 888,
        borderRadius: 56,
        padding: 7,
        background:
          "linear-gradient(150deg,#3d3d3f 0%,#1a1a1c 50%,#2a2a2c 100%)",
        boxShadow:
          "0 32px 96px rgba(0,0,0,0.45), inset 0 0 0 1px rgba(255,255,255,0.06)",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          position: "relative",
          width: 402,
          height: 874,
          borderRadius: 48,
          overflow: "hidden",
          background: dark ? "#000" : "#f2f2f7",
        }}
      >
        {children}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 10,
            transform: "translateX(-50%)",
            width: 126,
            height: 38,
            borderRadius: 999,
            background: "#000",
            zIndex: 30,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 8,
            transform: "translateX(-50%)",
            width: 134,
            height: 5,
            borderRadius: 3,
            background: dark
              ? "rgba(255,255,255,0.35)"
              : "rgba(0,0,0,0.22)",
            zIndex: 30,
          }}
        />
      </div>
    </div>
  );
}

export function CT_StatusBar({
  dark = false,
  time = "9:41",
}: {
  dark?: boolean;
  time?: string;
}) {
  const c = dark ? "rgba(255,255,255,0.9)" : "rgba(0,0,0,0.85)";
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 0,
        height: 54,
        padding: "16px 30px 0",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        color: c,
        zIndex: 20,
        pointerEvents: "none",
        fontVariantNumeric: "tabular-nums",
      }}
    >
      <div
        style={{
          font: "700 17px/1 var(--font-pro)",
          letterSpacing: "-0.022em",
        }}
      >
        {time}
      </div>
      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
        <svg width="18" height="12" viewBox="0 0 18 12" fill={c}>
          <rect x="0" y="8" width="3" height="4" rx="0.5" />
          <rect x="5" y="6" width="3" height="6" rx="0.5" />
          <rect x="10" y="3" width="3" height="9" rx="0.5" />
          <rect x="14" y="0" width="3" height="12" rx="0.5" />
        </svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill={c}>
          <path d="M8 3c2.2 0 4.2.9 5.7 2.3L15 4C13.1 2.1 10.7 1 8 1S2.9 2.1 1 4l1.3 1.3C3.8 3.9 5.8 3 8 3z" />
          <path d="M8 6.5c1.3 0 2.5.5 3.4 1.4L12.7 6.6C11.4 5.3 9.8 4.5 8 4.5S4.6 5.3 3.3 6.6l1.3 1.3C5.5 7 6.7 6.5 8 6.5z" />
          <circle cx="8" cy="10.5" r="1.5" />
        </svg>
        <div
          style={{
            position: "relative",
            width: 26,
            height: 13,
            borderRadius: 4,
            border: `1.5px solid ${c}`,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 2,
              top: 2,
              bottom: 2,
              width: 17,
              borderRadius: 2,
              background: c,
            }}
          />
        </div>
      </div>
    </div>
  );
}

const TAB_ICONS: Record<string, (c: string) => ReactNode> = {
  home: (c) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
      <polyline points="9,22 9,12 15,12 15,22" />
    </svg>
  ),
  mission: (c) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  review: (c) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
  ),
  store: (c) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="3" width="15" height="13" rx="2" />
      <path d="M16 8h4l2 5v4h-6V8z" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  ),
  my: (c) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
};

const TABS = [
  { id: "home", href: "/home", label: "홈" },
  { id: "mission", href: "/mission", label: "미션" },
  { id: "review", href: "/review", label: "체험단" },
  { id: "store", href: "/store", label: "스토어" },
  { id: "my", href: "/my", label: "MY" },
] as const;

export function CT_TabBar({
  active,
  brandColor,
  dark = false,
}: {
  active: string;
  brandColor: string;
  dark?: boolean;
}) {
  return (
    <nav
      style={{
        position: "absolute",
        left: 12,
        right: 12,
        bottom: 16,
        height: 64,
        borderRadius: 32,
        zIndex: 20,
        background: dark
          ? "rgba(38,38,40,0.80)"
          : "rgba(255,255,255,0.75)",
        backdropFilter: "blur(40px) saturate(180%)",
        WebkitBackdropFilter: "blur(40px) saturate(180%)",
        boxShadow: dark
          ? "0 8px 30px rgba(0,0,0,0.5),inset 0 0.5px 0 rgba(255,255,255,0.08)"
          : "0 8px 30px rgba(0,0,0,0.12),inset 0 0.5px 0 rgba(255,255,255,0.7)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-around",
      }}
    >
      {TABS.map((t) => {
        const on = t.id === active;
        const c = on
          ? brandColor
          : dark
            ? "rgba(235,235,245,0.4)"
            : "rgba(60,60,67,0.4)";
        return (
          <Link
            key={t.id}
            href={t.href}
            prefetch
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 3,
              padding: "8px 10px",
              minWidth: 56,
              textDecoration: "none",
              transition: "color 0.2s",
            }}
          >
            {TAB_ICONS[t.id](c)}
            <span
              style={{
                font: "600 10px/1 var(--font-pro)",
                color: c,
                letterSpacing: "0.01em",
              }}
            >
              {t.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

export function CT_Scroll({
  children,
  top = 0,
  bottom = 80,
}: {
  children: ReactNode;
  top?: number;
  bottom?: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top,
        bottom,
        overflowY: "auto",
        overflowX: "hidden",
        WebkitOverflowScrolling: "touch",
      }}
    >
      {children}
    </div>
  );
}

export function CT_Push({
  visible,
  title,
  onBack,
  children,
  dark = false,
  brandColor = "#FF6B00",
}: {
  visible: boolean;
  title: string;
  onBack: () => void;
  children: ReactNode;
  dark?: boolean;
  brandColor?: string;
}) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 15,
        background: dark ? "#000" : "#f2f2f7",
        transform: visible ? "translateX(0)" : "translateX(100%)",
        transition: "transform 0.35s cubic-bezier(0.32,0.72,0,1)",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 102,
          background: dark
            ? "rgba(0,0,0,0.88)"
            : "rgba(242,242,247,0.88)",
          backdropFilter: "blur(30px) saturate(180%)",
          WebkitBackdropFilter: "blur(30px) saturate(180%)",
          zIndex: 10,
        }}
      >
        <CT_StatusBar dark={dark} />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 48,
            display: "flex",
            alignItems: "center",
            padding: "0 16px",
          }}
        >
          <button
            type="button"
            onClick={onBack}
            style={{
              color: brandColor,
              font: "400 17px/1 var(--font-pro)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 5,
              minWidth: 60,
              background: "none",
              border: "none",
              padding: 0,
            }}
          >
            <svg width="9" height="16" viewBox="0 0 9 16" fill="none" stroke={brandColor} strokeWidth="2.2" strokeLinecap="round">
              <path d="M8 1L1 8l7 7" />
            </svg>
            뒤로
          </button>
          <div
            style={{
              flex: 1,
              textAlign: "center",
              font: "600 17px/1 var(--font-pro)",
              color: dark ? "#fff" : "#000",
            }}
          >
            {title}
          </div>
          <div style={{ minWidth: 60 }} />
        </div>
      </div>
      <div style={{ position: "absolute", top: 102, left: 0, right: 0, bottom: 0 }}>
        {children}
      </div>
    </div>
  );
}

export function CT_Btn({
  children,
  onPress,
  variant = "fill",
  disabled = false,
  brandColor = "#FF6B00",
  full = false,
}: {
  children: ReactNode;
  onPress?: () => void;
  variant?: "fill" | "ghost" | "outline";
  disabled?: boolean;
  brandColor?: string;
  full?: boolean;
}) {
  const [pressed, setPressed] = useState(false);
  const btnFill = {
    bg: `linear-gradient(135deg,${brandColor},${brandColor}bb)`,
    color: "#fff",
    shadow: `0 4px 16px ${brandColor}44`,
    border: "none" as const,
  };
  const btnGhost = {
    bg: "rgba(120,120,128,0.12)",
    color: brandColor,
    shadow: "none",
    border: "none" as const,
  };
  const btnOutline = {
    bg: "transparent",
    color: brandColor,
    shadow: "none",
    border: `1.5px solid ${brandColor}`,
  };
  const s =
    variant === "outline"
      ? btnOutline
      : variant === "ghost"
        ? btnGhost
        : btnFill;

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={disabled ? undefined : onPress}
      onPointerDown={() => !disabled && setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      style={{
        display: full ? "flex" : "inline-flex",
        width: full ? "100%" : "auto",
        alignItems: "center",
        justifyContent: "center",
        padding: "14px 28px",
        borderRadius: 999,
        background: disabled ? "rgba(120,120,128,0.18)" : s.bg,
        color: disabled ? "rgba(60,60,67,0.3)" : s.color,
        border: s.border,
        font: "600 17px/1 var(--font-pro)",
        cursor: disabled ? "default" : "pointer",
        opacity: pressed ? 0.82 : 1,
        transform: pressed ? "scale(0.97)" : "scale(1)",
        transition: "opacity 0.12s,transform 0.12s",
        userSelect: "none",
        boxShadow: disabled ? "none" : s.shadow,
      }}
    >
      {children}
    </button>
  );
}

export function CT_SectionHead({
  title,
  action,
  onAction,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
        marginBottom: 14,
      }}
    >
      <div
        style={{
          font: "700 20px/25px var(--font-pro)",
          color: "var(--label-primary)",
        }}
      >
        {title}
      </div>
      {action && (
        <button
          type="button"
          onClick={onAction}
          style={{
            font: "400 15px/1 var(--font-pro)",
            color: "var(--label-secondary)",
            cursor: "pointer",
            background: "none",
            border: "none",
            padding: 0,
          }}
        >
          {action} ›
        </button>
      )}
    </div>
  );
}

export function CT_CashPopup({
  amount,
  brandColor,
  onClose,
}: {
  amount: number;
  brandColor: string;
  onClose: () => void;
}) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 50,
        background: "rgba(0,0,0,0.52)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: 28,
          padding: "32px 24px",
          textAlign: "center",
          width: 280,
          boxShadow: "0 24px 60px rgba(0,0,0,0.22)",
          animation: "ct-popIn 0.35s cubic-bezier(0.32,0.72,0,1)",
        }}
      >
        <div style={{ fontSize: 56, marginBottom: 8 }}>🪙</div>
        <div
          style={{
            font: "700 32px/1 var(--font-pro)",
            color: brandColor,
            marginBottom: 6,
          }}
        >
          +{amount.toLocaleString()}
        </div>
        <div
          style={{
            font: "600 16px/1 var(--font-pro)",
            color: "#000",
            marginBottom: 4,
          }}
        >
          캐시 적립 완료!
        </div>
        <div
          style={{
            font: "400 13px/1.5 var(--font-pro)",
            color: "rgba(60,60,67,0.6)",
            marginBottom: 24,
          }}
        >
          캐시 지갑에 즉시 반영되었어요
        </div>
        <CT_Btn onPress={onClose} brandColor={brandColor} full>
          확인
        </CT_Btn>
      </div>
    </div>
  );
}
