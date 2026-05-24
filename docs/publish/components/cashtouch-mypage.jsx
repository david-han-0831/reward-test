// cashtouch-mypage.jsx — MY screen

const MyScreen = ({ cash, brandColor, brandGrad, dark }) => {
  const textPrimary   = dark ? "rgba(255,255,255,0.92)" : "rgba(0,0,0,0.85)";
  const textSecondary = dark ? "rgba(235,235,245,0.55)" : "rgba(60,60,67,0.55)";
  const cardBg        = dark ? "#2c2c2e" : "#fff";
  const headerBg      = dark ? "#1c1c1e" : "#fff";
  const divider       = dark ? "rgba(84,84,88,0.45)" : "rgba(60,60,67,0.10)";

  const cashHistory = [
    { label:"OX 퀴즈 완료",           amount:+50,    date:"오늘",     type:"earn" },
    { label:"출석 체크",               amount:+30,    date:"오늘",     type:"earn" },
    { label:"광고 시청 (2회)",         amount:+40,    date:"어제",     type:"earn" },
    { label:"GS25 모바일 상품권",      amount:-5000,  date:"어제",     type:"use"  },
    { label:"OX 퀴즈 완료",           amount:+50,    date:"5월 22일", type:"earn" },
    { label:"스타벅스 아메리카노 교환", amount:-4500, date:"5월 21일", type:"use"  },
  ];

  const menuSections = [
    {
      items: [
        { icon:"💰", label:"캐시 내역",    sub:"적립 및 사용 이력 전체" },
        { icon:"🛍", label:"내 체험단",    sub:"신청 / 선정 / 진행 현황" },
        { icon:"🎟", label:"쿠폰함",       sub:"발급된 쿠폰 보관·조회" },
        { icon:"👥", label:"친구 초대",    sub:"초대하고 캐시 받기" },
      ],
    },
    {
      items: [
        { icon:"🔔", label:"알림 설정",    sub:"푸시 알림 항목 관리" },
        { icon:"🚚", label:"배송지 관리",  sub:"체험단 배송지 등록·수정" },
        { icon:"❓", label:"고객센터",     sub:"FAQ · 1:1 이메일 문의" },
        { icon:"⚙️", label:"설정",         sub:"계정 · 앱 버전 · 로그아웃" },
      ],
    },
  ];

  return (
    <div style={{ position:"absolute", inset:0, background: dark ? "#000" : "#f2f2f7" }}>
      <CT_StatusBar dark={dark} />

      <CT_Scroll top={0} bottom={80}>

        {/* ── Profile header ── */}
        <div style={{ background:headerBg, paddingTop:62, paddingBottom:0, borderBottom:`0.5px solid ${divider}` }}>
          <div style={{ display:"flex", alignItems:"center", gap:16, padding:"12px 20px 18px" }}>
            <div style={{ width:64, height:64, borderRadius:32, background:brandGrad, display:"flex", alignItems:"center", justifyContent:"center", font:"700 24px/1 var(--font-pro)", color:"#fff", flexShrink:0 }}>
              민
            </div>
            <div style={{ flex:1 }}>
              <div style={{ font:"700 20px/1.3 var(--font-pro)", color:textPrimary }}>김민준</div>
              <div style={{ font:"400 13px/1 var(--font-pro)", color:textSecondary, marginTop:2 }}>minjun.kim@example.com</div>
            </div>
            <div style={{ padding:"7px 14px", borderRadius:999, background:`${brandColor}18`, color:brandColor, font:"600 13px/1 var(--font-pro)", cursor:"pointer" }}>편집</div>
          </div>

          {/* Cash summary row */}
          <div style={{ display:"flex", borderTop:`0.5px solid ${divider}` }}>
            {[
              { label:"보유 캐시",   value:`${cash.toLocaleString()}`,  color:brandColor },
              { label:"이번달 적립", value:"+320",                       color:"#34C759"  },
              { label:"이번달 사용", value:"-9,500",                     color:"#FF3B30"  },
            ].map((item, i) => (
              <div key={i} style={{ flex:1, textAlign:"center", padding:"14px 8px", borderRight: i < 2 ? `0.5px solid ${divider}` : "none" }}>
                <div style={{ font:"700 16px/1 var(--font-pro)", color:item.color, marginBottom:4 }}>{item.value}</div>
                <div style={{ font:"400 11px/1 var(--font-pro)", color:textSecondary }}>{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Recent cash activity ── */}
        <div style={{ padding:"22px 20px 0" }}>
          <div style={{ font:"600 16px/1 var(--font-pro)", color:textPrimary, marginBottom:12 }}>최근 캐시 내역</div>
          <div style={{ background:cardBg, borderRadius:18, overflow:"hidden", boxShadow:"0 1px 4px rgba(0,0,0,0.06)", marginBottom:22 }}>
            {cashHistory.slice(0,5).map((item, i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"13px 18px", borderBottom: i < 4 ? `0.5px solid ${divider}` : "none" }}>
                <div>
                  <div style={{ font:"400 14px/1 var(--font-pro)", color:textPrimary }}>{item.label}</div>
                  <div style={{ font:"400 12px/1 var(--font-pro)", color:textSecondary, marginTop:3 }}>{item.date}</div>
                </div>
                <div style={{ font:"700 14px/1 var(--font-pro)", color: item.type === "earn" ? "#34C759" : "#FF3B30" }}>
                  {item.amount > 0 ? `+${item.amount.toLocaleString()}` : item.amount.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Menu sections ── */}
        {menuSections.map((section, si) => (
          <div key={si} style={{ padding:"0 20px", marginBottom:16 }}>
            <div style={{ background:cardBg, borderRadius:18, overflow:"hidden", boxShadow:"0 1px 4px rgba(0,0,0,0.06)" }}>
              {section.items.map((item, i) => (
                <div key={i} style={{ display:"flex", alignItems:"center", gap:14, padding:"14px 18px", borderBottom: i < section.items.length - 1 ? `0.5px solid ${divider}` : "none", cursor:"pointer" }}>
                  <div style={{ fontSize:20, width:26, textAlign:"center" }}>{item.icon}</div>
                  <div style={{ flex:1 }}>
                    <div style={{ font:"400 16px/1 var(--font-pro)", color:textPrimary }}>{item.label}</div>
                    <div style={{ font:"400 12px/1 var(--font-pro)", color:textSecondary, marginTop:2 }}>{item.sub}</div>
                  </div>
                  <div style={{ color:textSecondary, fontSize:18, lineHeight:1 }}>›</div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* App version */}
        <div style={{ textAlign:"center", padding:"8px 0 32px" }}>
          <div style={{ font:"400 12px/1 var(--font-pro)", color: dark ? "rgba(235,235,245,0.25)" : "rgba(60,60,67,0.3)" }}>캐시터치 v1.0.0</div>
        </div>

      </CT_Scroll>
    </div>
  );
};

window.MyScreen = MyScreen;
