"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/app-context";
import { CT_MISSIONS, CT_QUIZ } from "@/lib/data";
import { textColors } from "@/lib/ui-tokens";
import {
  CT_Btn,
  CT_Scroll,
  CT_StatusBar,
} from "@/components/cashtouch/primitives";

export function MissionListScreen() {
  const { brandColor, dark, missionDone, adCount } = useApp();
  const [filterTab, setFilterTab] = useState("전체");
  const t = textColors(dark);
  const tabs = ["전체", "퀴즈", "출석", "광고", "걷기"];

  const filtered =
    filterTab === "전체"
      ? CT_MISSIONS
      : CT_MISSIONS.filter(
          (m) =>
            (filterTab === "퀴즈" && m.id === "quiz") ||
            (filterTab === "출석" && m.id === "attend") ||
            (filterTab === "광고" && m.id === "ad") ||
            (filterTab === "걷기" && m.id === "walk"),
        );

  const getStatus = (m: (typeof CT_MISSIONS)[0]) => {
    if (m.id === "quiz" && missionDone.quiz)
      return { label: "완료 ✓", color: "#34C759", clickable: false };
    if (m.id === "attend" && missionDone.attend)
      return { label: "완료 ✓", color: "#34C759", clickable: false };
    if (m.id === "ad" && adCount >= (m.maxDaily ?? 5))
      return {
        label: `${adCount}/${m.maxDaily}회 완료`,
        color: "#34C759",
        clickable: false,
      };
    if (m.id === "walk")
      return {
        label: "진행 중",
        color: "#5AC8FA",
        clickable: false,
        progress: (m.steps ?? 0) / (m.goal ?? 1),
      };
    return { label: "참여하기", color: brandColor, clickable: true };
  };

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
          미션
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
          background: dark ? "rgba(0,0,0,0.7)" : "rgba(242,242,247,0.7)",
          backdropFilter: "blur(16px)",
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
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilterTab(tab)}
              style={{
                padding: "7px 16px",
                borderRadius: 999,
                flexShrink: 0,
                cursor: "pointer",
                border: "none",
                background:
                  filterTab === tab
                    ? brandColor
                    : dark
                      ? "rgba(120,120,128,0.24)"
                      : "rgba(120,120,128,0.12)",
                color: filterTab === tab ? "#fff" : t.secondary,
                font: "600 14px/1 var(--font-pro)",
              }}
            >
              {tab}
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
            gap: 12,
          }}
        >
          {filtered.map((m) => {
            const st = getStatus(m);
            const card = (
              <div
                style={{
                  background: t.cardBg,
                  borderRadius: 20,
                  overflow: "hidden",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.07)",
                }}
              >
                <div style={{ height: 4, background: m.color }} />
                <div style={{ padding: 16 }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                    <div style={{ fontSize: 34, lineHeight: 1 }}>{m.icon}</div>
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          font: "600 16px/1.3 var(--font-pro)",
                          color: t.primary,
                          marginBottom: 4,
                        }}
                      >
                        {m.name}
                      </div>
                      <div
                        style={{
                          font: "400 13px/1.5 var(--font-pro)",
                          color: t.secondary,
                          marginBottom: 12,
                        }}
                      >
                        {m.desc}
                      </div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <div
                          style={{
                            padding: "5px 10px",
                            borderRadius: 999,
                            background: `${m.color}1e`,
                            color: m.color,
                            font: "700 13px/1 var(--font-pro)",
                          }}
                        >
                          +{m.reward}캐시
                        </div>
                        <span
                          style={{
                            padding: "9px 18px",
                            borderRadius: 999,
                            background: st.clickable
                              ? `linear-gradient(135deg,${brandColor},${brandColor}cc)`
                              : `${st.color}1e`,
                            color: st.clickable ? "#fff" : st.color,
                            font: "600 14px/1 var(--font-pro)",
                          }}
                        >
                          {st.label}
                        </span>
                      </div>
                      {"progress" in st && st.progress !== undefined && (
                        <div style={{ marginTop: 10 }}>
                          <div
                            style={{
                              height: 5,
                              borderRadius: 3,
                              background: "rgba(120,120,128,0.16)",
                              overflow: "hidden",
                            }}
                          >
                            <div
                              style={{
                                height: "100%",
                                width: `${st.progress * 100}%`,
                                background: m.color,
                              }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
            return st.clickable ? (
              <Link
                key={m.id}
                href={`/mission/${m.id}`}
                style={{ textDecoration: "none" }}
              >
                {card}
              </Link>
            ) : (
              <div key={m.id}>{card}</div>
            );
          })}
        </div>
        <div style={{ height: 20 }} />
      </CT_Scroll>
    </div>
  );
}

export function QuizScreen() {
  const router = useRouter();
  const { brandColor, dark, handleQuizComplete } = useApp();
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [result, setResult] = useState<"correct" | "wrong" | null>(null);
  const [score, setScore] = useState(0);
  const t = textColors(dark);
  const q = CT_QUIZ[idx];

  const handleSelect = (i: number) => {
    if (selected !== null) return;
    const correct = i === q.a;
    setSelected(i);
    setResult(correct ? "correct" : "wrong");
    if (correct) setScore((s) => s + 1);
    setTimeout(() => {
      if (idx < CT_QUIZ.length - 1) {
        setIdx((n) => n + 1);
        setSelected(null);
        setResult(null);
      } else {
        handleQuizComplete();
        router.push("/mission");
      }
    }, 1100);
  };

  return (
    <div style={{ position: "absolute", inset: 0, background: t.pageBg }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: "rgba(120,120,128,0.16)",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${(idx / CT_QUIZ.length) * 100}%`,
            background: brandColor,
            transition: "width 0.4s ease",
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          top: 8,
          left: 20,
          right: 20,
          bottom: 24,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ textAlign: "center", marginTop: 8, marginBottom: 16 }}>
          <div style={{ font: "700 14px/1 var(--font-pro)", color: brandColor }}>
            {idx + 1} / {CT_QUIZ.length}
          </div>
        </div>
        <div
          style={{
            background: t.cardBgAlt,
            borderRadius: 24,
            padding: "22px 20px",
            marginBottom: 20,
            textAlign: "center",
          }}
        >
          <div
            style={{
              font: "600 18px/1.55 var(--font-pro)",
              color: t.primary,
            }}
          >
            {q.q}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {q.opts.map((opt, i) => (
            <button
              key={opt}
              type="button"
              onClick={() => handleSelect(i)}
              disabled={selected !== null}
              style={{
                background:
                  selected === null
                    ? t.cardBgAlt
                    : i === q.a
                      ? "#34C75914"
                      : i === selected
                        ? "#FF3B3014"
                        : t.cardBgAlt,
                border:
                  selected === null
                    ? "2px solid transparent"
                    : i === q.a
                      ? "2px solid #34C759"
                      : i === selected
                        ? "2px solid #FF3B30"
                        : "2px solid transparent",
                borderRadius: 16,
                padding: "15px 18px",
                display: "flex",
                alignItems: "center",
                gap: 12,
                cursor: selected === null ? "pointer" : "default",
                textAlign: "left",
              }}
            >
              <span
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 15,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  font: "700 13px/1 var(--font-pro)",
                  background:
                    selected !== null && i === q.a
                      ? "#34C75922"
                      : selected === i
                        ? "#FF3B3022"
                        : "rgba(120,120,128,0.12)",
                  color:
                    selected !== null && i === q.a
                      ? "#34C759"
                      : selected === i
                        ? "#FF3B30"
                        : t.secondary,
                }}
              >
                {selected !== null && i === q.a
                  ? "✓"
                  : selected === i && i !== q.a
                    ? "✗"
                    : String.fromCharCode(65 + i)}
              </span>
              <span
                style={{
                  font: "500 15px/1.4 var(--font-pro)",
                  color: t.primary,
                }}
              >
                {opt}
              </span>
            </button>
          ))}
        </div>
        {result && (
          <div
            style={{
              marginTop: 16,
              textAlign: "center",
              font: "700 16px/1 var(--font-pro)",
              color: result === "correct" ? "#34C759" : "#FF3B30",
              animation: "ct-fadeUp 0.2s ease",
            }}
          >
            {result === "correct" ? "🎉 정답입니다!" : "😅 아쉽네요, 오답이에요"}
          </div>
        )}
      </div>
    </div>
  );
}

export function AttendanceScreen() {
  const { brandColor, brandGrad, dark, missionDone, handleAttend } = useApp();
  const today = new Date();
  const month = today.getMonth();
  const year = today.getFullYear();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const todayDate = today.getDate();
  const [localAttended, setLocalAttended] = useState([
    1, 2, 3, 4, 7, 8, 9, 10, 11, 14, 15, 16, 17, 18, 21, 22, 23,
  ]);
  const streak = 7;
  const t = textColors(dark);
  const weekDays = ["일", "월", "화", "수", "목", "금", "토"];
  const isChecked =
    missionDone.attend || localAttended.includes(todayDate);

  const handleAttendClick = () => {
    if (isChecked) return;
    setLocalAttended((d) => [...d, todayDate]);
    handleAttend();
  };

  return (
    <div style={{ position: "absolute", inset: 0, background: t.pageBg }}>
      <CT_Scroll top={0} bottom={24}>
        <div
          style={{
            padding: "16px 20px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div
            style={{
              borderRadius: 22,
              padding: "28px 20px",
              background: brandGrad,
              textAlign: "center",
            }}
          >
            <div
              style={{
                font: "800 52px/1 var(--font-pro)",
                color: "#fff",
                marginBottom: 4,
              }}
            >
              {streak}
            </div>
            <div
              style={{
                font: "600 16px/1 var(--font-pro)",
                color: "rgba(255,255,255,0.88)",
              }}
            >
              연속 출석일
            </div>
          </div>
          <CT_Btn
            onPress={handleAttendClick}
            disabled={isChecked}
            brandColor={brandColor}
            full
          >
            {isChecked ? "✓ 오늘 출석 완료!" : "📅 출석하기 (+30캐시)"}
          </CT_Btn>
        </div>
      </CT_Scroll>
    </div>
  );
}

export function AdScreen() {
  const { brandColor, dark, adCount, handleAdComplete } = useApp();
  const [watching, setWatching] = useState(false);
  const [progress, setProgress] = useState(0);
  const [justDone, setJustDone] = useState(false);
  const MAX_DAILY = 5;
  const t = textColors(dark);
  const isMaxed = adCount >= MAX_DAILY;

  const startAd = () => {
    if (isMaxed || watching) return;
    setWatching(true);
    setProgress(0);
    setJustDone(false);
    const iv = setInterval(() => {
      setProgress((p) => {
        if (p >= 1) {
          clearInterval(iv);
          setWatching(false);
          setJustDone(true);
          setTimeout(() => {
            setJustDone(false);
            handleAdComplete();
          }, 600);
          return 1;
        }
        return p + 0.034;
      });
    }, 100);
  };

  return (
    <div style={{ position: "absolute", inset: 0, background: t.pageBg }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 20,
          right: 20,
          bottom: 24,
          display: "flex",
          flexDirection: "column",
          gap: 16,
          paddingTop: 16,
        }}
      >
        <div
          style={{
            background: t.cardBgAlt,
            borderRadius: 22,
            aspectRatio: "16/9",
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {watching ? (
            <>
              <div style={{ fontSize: 40 }}>📺</div>
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: 4,
                  background: "rgba(255,255,255,0.18)",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${progress * 100}%`,
                    background: "#fff",
                  }}
                />
              </div>
            </>
          ) : justDone ? (
            <div style={{ font: "700 16px/1 var(--font-pro)", color: brandColor }}>
              🎉 시청 완료!
            </div>
          ) : (
            <div style={{ fontSize: 40 }}>▶️</div>
          )}
        </div>
        <CT_Btn
          onPress={startAd}
          disabled={isMaxed || watching}
          brandColor={brandColor}
          full
        >
          {isMaxed
            ? "오늘 시청 한도 완료"
            : watching
              ? "시청 중..."
              : "▶  광고 시청하기 (+20캐시)"}
        </CT_Btn>
        <div style={{ font: "400 12px/1 var(--font-pro)", color: t.secondary }}>
          오늘 {adCount} / {MAX_DAILY}회 시청
        </div>
      </div>
    </div>
  );
}
