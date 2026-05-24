// cashtouch-shared.jsx — Shared data, components, and primitives for 캐시터치

// ── DATA ─────────────────────────────────────────────────────────────────

const CT_QUIZ = [
  { q: "앱테크(앱 + 재테크)란 무엇인가요?", opts: ["앱으로 캐시·포인트를 적립하는 것", "앱 개발로 수익을 내는 것", "앱 게임을 즐기는 것", "앱 디자인을 배우는 것"], a: 0 },
  { q: "대한민국의 중앙은행 이름은?", opts: ["KDB 산업은행", "한국은행", "신한은행", "KB국민은행"], a: 1 },
  { q: "1년은 몇 주(週)일까요?", opts: ["48주", "50주", "52주", "54주"], a: 2 },
  { q: "100 ÷ 4 × 2 의 정답은?", opts: ["12.5", "25", "50", "200"], a: 2 },
  { q: "'짠테크'의 올바른 의미는?", opts: ["짠 음식으로 절약하는 법", "절약하며 재테크하는 것", "주식 단타 투자법", "저금리 예금 저축"], a: 1 },
];

const CT_MISSIONS = [
  { id: "quiz",   name: "OX 퀴즈",   reward: 50,  icon: "🧩", color: "#FF6B00", desc: "5문제 퀴즈를 풀면 50캐시 즉시 지급!" },
  { id: "attend", name: "출석 체크", reward: 30,  icon: "📅", color: "#34C759", desc: "하루 한 번 출석 체크로 30캐시 지급!" },
  { id: "ad",     name: "광고 시청", reward: 20,  icon: "📺", color: "#007AFF", desc: "짧은 광고 시청 후 20캐시 지급! (일 5회)", maxDaily: 5 },
  { id: "walk",   name: "만보기",    reward: 100, icon: "👟", color: "#5AC8FA", desc: "오늘 10,000걸음 달성 시 100캐시!", steps: 6432, goal: 10000 },
];

const CT_REVIEWS = [
  { id: 1, name: "제주 유기농 감귤 선물세트", brand: "제주팜", cat: "식품", benefit: "15,000원 상당", applied: 234, max: 300, daysLeft: 3, color: "#FF9500", emoji: "🍊", desc: "제주 청정 자연에서 자란 유기농 감귤로 만든 선물세트입니다. 달콤하고 신선한 맛을 경험해 보세요.", condition: "SNS(블로그 또는 인스타그램)에 사진과 함께 체험 후기 작성" },
  { id: 2, name: "수분크림 집중케어 3종 세트", brand: "글로우랩", cat: "뷰티", benefit: "23,000원 상당", applied: 187, max: 200, daysLeft: 1, color: "#FF2D55", emoji: "✨", desc: "히알루론산 성분의 집중 수분 크림 세트. 촉촉하고 탱탱한 피부를 만들어 드립니다.", condition: "네이버 블로그 또는 인스타그램 후기 작성 (사진 3장 이상)" },
  { id: 3, name: "천연 아로마 룸스프레이 3종", brand: "홈센트", cat: "생활", benefit: "18,000원 상당", applied: 56, max: 150, daysLeft: 7, color: "#5AC8FA", emoji: "🌿", desc: "100% 천연 아로마 오일로 만든 룸스프레이. 라벤더·유칼립투스·시트러스 3종.", condition: "사진 포함 SNS 체험 후기 게시 필수" },
  { id: 4, name: "프리미엄 헤어케어 풀세트", brand: "실크헤어", cat: "뷰티", benefit: "35,000원 상당", applied: 412, max: 500, daysLeft: 5, color: "#AF52DE", emoji: "💆", desc: "케라틴 손상모 집중 케어 샴푸+트리트먼트+에센스 3종 풀세트.", condition: "네이버 블로그 후기 작성 (사진 5장 이상 필수)" },
  { id: 5, name: "국산 토종 벌꿀 선물세트", brand: "자연벌꿀", cat: "식품", benefit: "28,000원 상당", applied: 98, max: 200, daysLeft: 10, color: "#FFD60A", emoji: "🍯", desc: "강원도 토종 벌꿀 500g + 꿀벌화분 100g 선물세트. 100% 국산 원료 사용.", condition: "쇼핑 플랫폼 구매 리뷰 작성 (별점 및 사진 포함)" },
];

const CT_PRODUCTS = [
  { id: 1, name: "아메리카노 Tall",        brand: "스타벅스",  cat: "카페",  cash: 4500,  color: "#00704A", emoji: "☕" },
  { id: 2, name: "모바일 상품권 5,000원",   brand: "GS25",     cat: "편의점", cash: 5000,  color: "#0047AB", emoji: "🏪" },
  { id: 3, name: "와퍼 세트 교환권",        brand: "버거킹",    cat: "외식",  cash: 9000,  color: "#D62300", emoji: "🍔" },
  { id: 4, name: "CGV 영화 관람권",         brand: "CGV",      cat: "문화",  cash: 13000, color: "#E30613", emoji: "🎬" },
  { id: 5, name: "쿠팡 캐시백 10,000원",    brand: "쿠팡",     cat: "쇼핑",  cash: 10000, color: "#FE5000", emoji: "📦" },
  { id: 6, name: "배달 할인쿠폰 3,000원",   brand: "배민",     cat: "배달",  cash: 3000,  color: "#2AC1BC", emoji: "🛵" },
  { id: 7, name: "뚜레쥬르 케이크 교환권",  brand: "뚜레쥬르", cat: "카페",  cash: 6800,  color: "#C8860A", emoji: "🥐" },
  { id: 8, name: "네이버페이 5,000P",       brand: "네이버페이", cat: "쇼핑", cash: 5000, color: "#03C75A", emoji: "💚" },
];

// ── FRAME & STATUS BAR ────────────────────────────────────────────────────

const CT_Frame = ({ children, dark = false }) => (
  <div style={{
    position: "relative", width: 416, height: 888,
    borderRadius: 56, padding: 7,
    background: "linear-gradient(150deg,#3d3d3f 0%,#1a1a1c 50%,#2a2a2c 100%)",
    boxShadow: "0 32px 96px rgba(0,0,0,0.45), inset 0 0 0 1px rgba(255,255,255,0.06)",
    flexShrink: 0,
  }}>
    <div style={{
      position: "relative", width: 402, height: 874,
      borderRadius: 48, overflow: "hidden",
      background: dark ? "#000" : "#f2f2f7",
    }}>
      {children}
      <div style={{ position:"absolute", left:"50%", top:10, transform:"translateX(-50%)", width:126, height:38, borderRadius:999, background:"#000", zIndex:30 }} />
      <div style={{ position:"absolute", left:"50%", bottom:8, transform:"translateX(-50%)", width:134, height:5, borderRadius:3, background: dark ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.22)", zIndex:30 }} />
    </div>
  </div>
);

const CT_StatusBar = ({ dark = false, time = "9:41" }) => {
  const c = dark ? "rgba(255,255,255,0.9)" : "rgba(0,0,0,0.85)";
  return (
    <div style={{ position:"absolute", left:0, right:0, top:0, height:54, padding:"16px 30px 0", display:"flex", alignItems:"center", justifyContent:"space-between", color:c, zIndex:20, pointerEvents:"none", fontVariantNumeric:"tabular-nums" }}>
      <div style={{ font:"700 17px/1 var(--font-pro)", letterSpacing:"-0.022em" }}>{time}</div>
      <div style={{ display:"flex", gap:6, alignItems:"center" }}>
        <svg width="18" height="12" viewBox="0 0 18 12" fill={c}>
          <rect x="0" y="8" width="3" height="4" rx="0.5"/><rect x="5" y="6" width="3" height="6" rx="0.5"/>
          <rect x="10" y="3" width="3" height="9" rx="0.5"/><rect x="14" y="0" width="3" height="12" rx="0.5"/>
        </svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill={c}>
          <path d="M8 3c2.2 0 4.2.9 5.7 2.3L15 4C13.1 2.1 10.7 1 8 1S2.9 2.1 1 4l1.3 1.3C3.8 3.9 5.8 3 8 3z"/>
          <path d="M8 6.5c1.3 0 2.5.5 3.4 1.4L12.7 6.6C11.4 5.3 9.8 4.5 8 4.5S4.6 5.3 3.3 6.6l1.3 1.3C5.5 7 6.7 6.5 8 6.5z"/>
          <circle cx="8" cy="10.5" r="1.5"/>
        </svg>
        <div style={{ position:"relative", width:26, height:13, borderRadius:4, border:`1.5px solid ${c}` }}>
          <div style={{ position:"absolute", left:2, top:2, bottom:2, width:17, borderRadius:2, background:c }} />
        </div>
      </div>
    </div>
  );
};

// ── TAB BAR ───────────────────────────────────────────────────────────────

const CT_TabIcons = {
  home:    (c) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>,
  mission: (c) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  review:  (c) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>,
  store:   (c) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l2 5v4h-6V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>,
  my:      (c) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
};

const CT_TabBar = ({ active, onChange, brandColor, dark = false }) => {
  const tabs = [
    { id:"home",    label:"홈" },
    { id:"mission", label:"미션" },
    { id:"review",  label:"체험단" },
    { id:"store",   label:"스토어" },
    { id:"my",      label:"MY" },
  ];
  return (
    <div style={{ position:"absolute", left:12, right:12, bottom:16, height:64, borderRadius:32, zIndex:20, background: dark ? "rgba(38,38,40,0.80)" : "rgba(255,255,255,0.75)", backdropFilter:"blur(40px) saturate(180%)", WebkitBackdropFilter:"blur(40px) saturate(180%)", boxShadow: dark ? "0 8px 30px rgba(0,0,0,0.5),inset 0 0.5px 0 rgba(255,255,255,0.08)" : "0 8px 30px rgba(0,0,0,0.12),inset 0 0.5px 0 rgba(255,255,255,0.7)", display:"flex", alignItems:"center", justifyContent:"space-around" }}>
      {tabs.map(t => {
        const on = t.id === active;
        const c = on ? brandColor : dark ? "rgba(235,235,245,0.4)" : "rgba(60,60,67,0.4)";
        return (
          <div key={t.id} onClick={() => onChange(t.id)} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:3, padding:"8px 10px", cursor:"pointer", minWidth:56, transition:"color 0.2s" }}>
            {CT_TabIcons[t.id](c)}
            <div style={{ font:"600 10px/1 var(--font-pro)", color:c, letterSpacing:"0.01em" }}>{t.label}</div>
          </div>
        );
      })}
    </div>
  );
};

// ── LAYOUT PRIMITIVES ────────────────────────────────────────────────────

const CT_Scroll = ({ children, top = 0, bottom = 80 }) => (
  <div style={{ position:"absolute", left:0, right:0, top, bottom, overflowY:"auto", overflowX:"hidden", WebkitOverflowScrolling:"touch" }}>
    {children}
  </div>
);

const CT_Push = ({ visible, title, onBack, children, dark = false, brandColor = "#FF6B00" }) => (
  <div style={{ position:"absolute", inset:0, zIndex:15, background: dark ? "#000" : "#f2f2f7", transform: visible ? "translateX(0)" : "translateX(100%)", transition:"transform 0.35s cubic-bezier(0.32,0.72,0,1)" }}>
    <div style={{ position:"absolute", top:0, left:0, right:0, height:102, background: dark ? "rgba(0,0,0,0.88)" : "rgba(242,242,247,0.88)", backdropFilter:"blur(30px) saturate(180%)", WebkitBackdropFilter:"blur(30px) saturate(180%)", zIndex:10 }}>
      <CT_StatusBar dark={dark} />
      <div style={{ position:"absolute", bottom:0, left:0, right:0, height:48, display:"flex", alignItems:"center", padding:"0 16px" }}>
        <div onClick={onBack} style={{ color:brandColor, font:"400 17px/1 var(--font-pro)", cursor:"pointer", display:"flex", alignItems:"center", gap:5, minWidth:60 }}>
          <svg width="9" height="16" viewBox="0 0 9 16" fill="none" stroke={brandColor} strokeWidth="2.2" strokeLinecap="round"><path d="M8 1L1 8l7 7"/></svg>
          뒤로
        </div>
        <div style={{ flex:1, textAlign:"center", font:"600 17px/1 var(--font-pro)", color: dark ? "#fff" : "#000" }}>{title}</div>
        <div style={{ minWidth:60 }} />
      </div>
    </div>
    <div style={{ position:"absolute", top:102, left:0, right:0, bottom:0 }}>
      {children}
    </div>
  </div>
);

// ── UI COMPONENTS ────────────────────────────────────────────────────────

const CT_Btn = ({ children, onPress, variant = "fill", disabled = false, brandColor = "#FF6B00", full = false }) => {
  const [pressed, setPressed] = React.useState(false);
  const btnFill   = { bg:`linear-gradient(135deg,${brandColor},${brandColor}bb)`, color:"#fff",  shadow:`0 4px 16px ${brandColor}44` };
  const btnGhost  = { bg:"rgba(120,120,128,0.12)", color:brandColor, shadow:"none" };
  const btnOutline= { bg:"transparent", color:brandColor, shadow:"none", border:`1.5px solid ${brandColor}` };
  const s = variant === "outline" ? btnOutline : variant === "ghost" ? btnGhost : btnFill;
  return (
    <div onClick={disabled ? undefined : onPress} onPointerDown={() => !disabled && setPressed(true)} onPointerUp={() => setPressed(false)} onPointerLeave={() => setPressed(false)}
      style={{ display: full ? "flex" : "inline-flex", width: full ? "100%" : "auto", alignItems:"center", justifyContent:"center", padding:"14px 28px", borderRadius:999, background: disabled ? "rgba(120,120,128,0.18)" : s.bg, color: disabled ? "rgba(60,60,67,0.3)" : s.color, border: s.border || "none", font:"600 17px/1 var(--font-pro)", cursor: disabled ? "default" : "pointer", opacity: pressed ? 0.82 : 1, transform: pressed ? "scale(0.97)" : "scale(1)", transition:"opacity 0.12s,transform 0.12s", userSelect:"none", boxShadow: disabled ? "none" : s.shadow }}>
      {children}
    </div>
  );
};

const CT_SectionHead = ({ title, action, onAction }) => (
  <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 20px", marginBottom:14 }}>
    <div style={{ font:"700 20px/25px var(--font-pro)", color:"var(--label-primary)" }}>{title}</div>
    {action && <div onClick={onAction} style={{ font:"400 15px/1 var(--font-pro)", color:"var(--label-secondary)", cursor:"pointer" }}>{action} ›</div>}
  </div>
);

const CT_CashPopup = ({ amount, brandColor, onClose }) => (
  <div style={{ position:"absolute", inset:0, zIndex:50, background:"rgba(0,0,0,0.52)", backdropFilter:"blur(8px)", WebkitBackdropFilter:"blur(8px)", display:"flex", alignItems:"center", justifyContent:"center" }}>
    <div style={{ background:"#fff", borderRadius:28, padding:"32px 24px", textAlign:"center", width:280, boxShadow:"0 24px 60px rgba(0,0,0,0.22)", animation:"ct-popIn 0.35s cubic-bezier(0.32,0.72,0,1)" }}>
      <div style={{ fontSize:56, marginBottom:8 }}>🪙</div>
      <div style={{ font:"700 32px/1 var(--font-pro)", color:brandColor, marginBottom:6 }}>+{amount.toLocaleString()}</div>
      <div style={{ font:"600 16px/1 var(--font-pro)", color:"#000", marginBottom:4 }}>캐시 적립 완료!</div>
      <div style={{ font:"400 13px/1.5 var(--font-pro)", color:"rgba(60,60,67,0.6)", marginBottom:24 }}>캐시 지갑에 즉시 반영되었어요</div>
      <CT_Btn onPress={onClose} brandColor={brandColor} full>확인</CT_Btn>
    </div>
  </div>
);

Object.assign(window, {
  CT_QUIZ, CT_MISSIONS, CT_REVIEWS, CT_PRODUCTS,
  CT_Frame, CT_StatusBar, CT_TabBar,
  CT_Scroll, CT_Push,
  CT_Btn, CT_SectionHead, CT_CashPopup,
});
