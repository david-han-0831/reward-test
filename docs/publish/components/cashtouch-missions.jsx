// cashtouch-missions.jsx — Mission list, Quiz, Attendance, Ad screens

// ── Mission List ──────────────────────────────────────────────────────────

const MissionListScreen = ({ brandColor, brandGrad, dark, done, adCount, onNavigate }) => {
  const [filterTab, setFilterTab] = React.useState("전체");

  const textPrimary   = dark ? "rgba(255,255,255,0.92)" : "rgba(0,0,0,0.85)";
  const textSecondary = dark ? "rgba(235,235,245,0.55)" : "rgba(60,60,67,0.55)";
  const cardBg        = dark ? "#2c2c2e" : "#fff";
  const bgColor       = dark ? "#000" : "#f2f2f7";
  const tabs = ["전체", "퀴즈", "출석", "광고", "걷기"];

  const filtered = filterTab === "전체" ? CT_MISSIONS : CT_MISSIONS.filter(m =>
    (filterTab === "퀴즈" && m.id === "quiz") ||
    (filterTab === "출석" && m.id === "attend") ||
    (filterTab === "광고" && m.id === "ad") ||
    (filterTab === "걷기" && m.id === "walk")
  );

  const getStatus = (m) => {
    if (m.id === "quiz"   && done.quiz)            return { label:"완료 ✓",            color:"#34C759", clickable:false };
    if (m.id === "attend" && done.attend)          return { label:"완료 ✓",            color:"#34C759", clickable:false };
    if (m.id === "ad"     && adCount >= m.maxDaily) return { label:`${adCount}/${m.maxDaily}회 완료`, color:"#34C759", clickable:false };
    if (m.id === "walk")                            return { label:"진행 중",           color:"#5AC8FA", clickable:false, progress: m.steps / m.goal };
    return { label:"참여하기", color:brandColor, clickable:true };
  };

  return (
    <div style={{ position:"absolute", inset:0, background:bgColor }}>
      <CT_StatusBar dark={dark} />

      {/* Large title nav bar */}
      <div style={{ position:"absolute", top:0, left:0, right:0, height:106, background: dark ? "rgba(0,0,0,0.9)" : "rgba(242,242,247,0.9)", backdropFilter:"blur(30px) saturate(180%)", WebkitBackdropFilter:"blur(30px) saturate(180%)", zIndex:5 }}>
        <div style={{ position:"absolute", bottom:12, left:20, font:"700 28px/34px var(--font-pro)", color:textPrimary }}>미션</div>
      </div>

      {/* Filter tabs */}
      <div style={{ position:"absolute", top:106, left:0, right:0, zIndex:4, padding:"8px 0 6px", background: dark ? "rgba(0,0,0,0.7)" : "rgba(242,242,247,0.7)", backdropFilter:"blur(16px)", WebkitBackdropFilter:"blur(16px)" }}>
        <div style={{ display:"flex", gap:8, paddingLeft:20, paddingRight:20, overflowX:"auto" }}>
          {tabs.map(tab => (
            <div key={tab} onClick={() => setFilterTab(tab)} style={{ padding:"7px 16px", borderRadius:999, flexShrink:0, cursor:"pointer", background: filterTab === tab ? brandColor : dark ? "rgba(120,120,128,0.24)" : "rgba(120,120,128,0.12)", color: filterTab === tab ? "#fff" : textSecondary, font:"600 14px/1 var(--font-pro)", transition:"background 0.2s,color 0.2s" }}>
              {tab}
            </div>
          ))}
        </div>
      </div>

      <CT_Scroll top={150} bottom={80}>
        <div style={{ padding:"12px 20px", display:"flex", flexDirection:"column", gap:12 }}>
          {filtered.map(m => {
            const st = getStatus(m);
            return (
              <div key={m.id} onClick={() => st.clickable && onNavigate(m.id)} style={{ background:cardBg, borderRadius:20, overflow:"hidden", boxShadow:"0 1px 4px rgba(0,0,0,0.07)" }}>
                <div style={{ height:4, background:m.color }} />
                <div style={{ padding:"16px" }}>
                  <div style={{ display:"flex", alignItems:"flex-start", gap:14 }}>
                    <div style={{ fontSize:34, lineHeight:1, flexShrink:0 }}>{m.icon}</div>
                    <div style={{ flex:1 }}>
                      <div style={{ font:"600 16px/1.3 var(--font-pro)", color:textPrimary, marginBottom:4 }}>{m.name}</div>
                      <div style={{ font:"400 13px/1.5 var(--font-pro)", color:textSecondary, marginBottom:12 }}>{m.desc}</div>
                      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                        <div style={{ padding:"5px 10px", borderRadius:999, background:`${m.color}1e`, color:m.color, font:"700 13px/1 var(--font-pro)" }}>+{m.reward}캐시</div>
                        <div onClick={(e) => { if (st.clickable) { e.stopPropagation(); onNavigate(m.id); } }} style={{ padding:"9px 18px", borderRadius:999, background: st.clickable ? `linear-gradient(135deg,${brandColor},${brandColor}cc)` : `${st.color}1e`, color: st.clickable ? "#fff" : st.color, font:"600 14px/1 var(--font-pro)", cursor: st.clickable ? "pointer" : "default", boxShadow: st.clickable ? `0 3px 12px ${brandColor}44` : "none", transition:"opacity 0.15s" }}>
                          {st.label}
                        </div>
                      </div>
                      {st.progress !== undefined && (
                        <div style={{ marginTop:10 }}>
                          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
                            <div style={{ font:"400 12px/1 var(--font-pro)", color:textSecondary }}>{m.steps.toLocaleString()} / {m.goal.toLocaleString()} 걸음</div>
                            <div style={{ font:"600 12px/1 var(--font-pro)", color:m.color }}>{Math.round(st.progress * 100)}%</div>
                          </div>
                          <div style={{ height:5, borderRadius:3, background:"rgba(120,120,128,0.16)", overflow:"hidden" }}>
                            <div style={{ height:"100%", width:`${st.progress*100}%`, background:m.color, borderRadius:3 }} />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ height:20 }} />
      </CT_Scroll>
    </div>
  );
};

// ── Quiz Screen ───────────────────────────────────────────────────────────

const QuizScreen = ({ brandColor, dark, onComplete }) => {
  const [idx,      setIdx]      = React.useState(0);
  const [selected, setSelected] = React.useState(null);
  const [result,   setResult]   = React.useState(null); // 'correct' | 'wrong' | null
  const [score,    setScore]    = React.useState(0);

  const textPrimary   = dark ? "rgba(255,255,255,0.92)" : "rgba(0,0,0,0.85)";
  const textSecondary = dark ? "rgba(235,235,245,0.55)" : "rgba(60,60,67,0.55)";
  const cardBg        = dark ? "#1c1c1e" : "#fff";
  const q = CT_QUIZ[idx];

  const handleSelect = (i) => {
    if (selected !== null) return;
    const correct = i === q.a;
    setSelected(i);
    setResult(correct ? "correct" : "wrong");
    if (correct) setScore(s => s + 1);
    setTimeout(() => {
      if (idx < CT_QUIZ.length - 1) {
        setIdx(n => n + 1); setSelected(null); setResult(null);
      } else {
        onComplete(score + (correct ? 1 : 0));
      }
    }, 1100);
  };

  const optionBg = (i) => {
    if (selected === null) return cardBg;
    if (i === q.a) return "#34C75914";
    if (i === selected) return "#FF3B3014";
    return cardBg;
  };
  const optionBorder = (i) => {
    if (selected === null) return "2px solid transparent";
    if (i === q.a) return "2px solid #34C759";
    if (i === selected) return "2px solid #FF3B30";
    return "2px solid transparent";
  };
  const optionColor = (i) => {
    if (selected === null) return textPrimary;
    if (i === q.a) return "#34C759";
    if (i === selected) return "#FF3B30";
    return textSecondary;
  };

  return (
    <div style={{ position:"absolute", inset:0, background: dark ? "#000" : "#f2f2f7" }}>
      {/* Progress bar */}
      <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:"rgba(120,120,128,0.16)", zIndex:1 }}>
        <div style={{ height:"100%", width:`${(idx/CT_QUIZ.length)*100}%`, background:brandColor, transition:"width 0.4s ease", borderRadius:"0 2px 2px 0" }} />
      </div>

      <div style={{ position:"absolute", top:8, left:20, right:20, bottom:24, display:"flex", flexDirection:"column" }}>
        {/* Counter */}
        <div style={{ textAlign:"center", marginTop:8, marginBottom:16 }}>
          <div style={{ font:"700 14px/1 var(--font-pro)", color:brandColor }}>{idx+1} / {CT_QUIZ.length}</div>
        </div>

        {/* Question */}
        <div style={{ background:cardBg, borderRadius:24, padding:"22px 20px", marginBottom:20, boxShadow:"0 2px 10px rgba(0,0,0,0.07)", textAlign:"center" }}>
          <div style={{ font:"600 18px/1.55 var(--font-pro)", color:textPrimary }}>{q.q}</div>
        </div>

        {/* Options */}
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {q.opts.map((opt, i) => (
            <div key={i} onClick={() => handleSelect(i)} style={{ background:optionBg(i), border:optionBorder(i), borderRadius:16, padding:"15px 18px", display:"flex", alignItems:"center", gap:12, cursor: selected === null ? "pointer" : "default", boxShadow:"0 1px 3px rgba(0,0,0,0.05)", transition:"all 0.18s ease" }}>
              <div style={{ width:30, height:30, borderRadius:15, flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center", font:"700 13px/1 var(--font-pro)", background: selected !== null && i === q.a ? "#34C75922" : selected === i ? "#FF3B3022" : "rgba(120,120,128,0.12)", color: selected !== null && i === q.a ? "#34C759" : selected === i ? "#FF3B30" : textSecondary }}>
                {selected !== null && i === q.a ? "✓" : selected === i && i !== q.a ? "✗" : String.fromCharCode(65+i)}
              </div>
              <div style={{ font:"500 15px/1.4 var(--font-pro)", color:optionColor(i) }}>{opt}</div>
            </div>
          ))}
        </div>

        {result && (
          <div style={{ marginTop:16, textAlign:"center", font:"700 16px/1 var(--font-pro)", color: result === "correct" ? "#34C759" : "#FF3B30", animation:"ct-fadeUp 0.2s ease" }}>
            {result === "correct" ? "🎉 정답입니다!" : "😅 아쉽네요, 오답이에요"}
          </div>
        )}
      </div>
    </div>
  );
};

// ── Attendance Screen ─────────────────────────────────────────────────────

const AttendanceScreen = ({ brandColor, brandGrad, dark, attended, onAttend }) => {
  const today = new Date();
  const month = today.getMonth(), year = today.getFullYear();
  const daysInMonth = new Date(year, month+1, 0).getDate();
  const firstDay    = new Date(year, month, 1).getDay();
  const todayDate   = today.getDate();

  const [localAttended, setLocalAttended] = React.useState([1,2,3,4,7,8,9,10,11,14,15,16,17,18,21,22,23]);
  const streak = 7;

  const textPrimary   = dark ? "rgba(255,255,255,0.92)" : "rgba(0,0,0,0.85)";
  const textSecondary = dark ? "rgba(235,235,245,0.55)" : "rgba(60,60,67,0.55)";
  const cardBg        = dark ? "#1c1c1e" : "#fff";
  const weekDays = ["일","월","화","수","목","금","토"];

  const isChecked = attended || localAttended.includes(todayDate);

  const handleAttend = () => {
    if (isChecked) return;
    setLocalAttended(d => [...d, todayDate]);
    onAttend();
  };

  const milestones = [
    { days:7,  reward:100,  reached: streak >= 7 },
    { days:14, reward:300,  reached: streak >= 14 },
    { days:30, reward:1000, reached: streak >= 30 },
  ];

  return (
    <div style={{ position:"absolute", inset:0, background: dark ? "#000" : "#f2f2f7" }}>
      <CT_Scroll top={0} bottom={24}>
        <div style={{ padding:"16px 20px", display:"flex", flexDirection:"column", gap:14 }}>

          {/* Streak hero */}
          <div style={{ borderRadius:22, padding:"28px 20px", background:brandGrad, textAlign:"center" }}>
            <div style={{ font:"800 52px/1 var(--font-pro)", color:"#fff", letterSpacing:"-0.02em", marginBottom:4 }}>{streak}</div>
            <div style={{ font:"600 16px/1 var(--font-pro)", color:"rgba(255,255,255,0.88)" }}>연속 출석일</div>
          </div>

          {/* Calendar */}
          <div style={{ background:cardBg, borderRadius:20, padding:"18px 14px", boxShadow:"0 1px 4px rgba(0,0,0,0.06)" }}>
            <div style={{ textAlign:"center", font:"600 15px/1 var(--font-pro)", color:textPrimary, marginBottom:14 }}>
              {year}년 {month+1}월
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:1, marginBottom:8 }}>
              {weekDays.map(d => (
                <div key={d} style={{ textAlign:"center", font:"500 11px/1 var(--font-pro)", color:textSecondary, padding:"2px 0" }}>{d}</div>
              ))}
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:2 }}>
              {Array.from({length:firstDay}).map((_,i) => <div key={`e${i}`} />)}
              {Array.from({length:daysInMonth}).map((_,i) => {
                const day = i + 1;
                const isToday   = day === todayDate;
                const isMarked  = localAttended.includes(day) || (isToday && isChecked);
                return (
                  <div key={day} style={{ aspectRatio:"1", display:"flex", alignItems:"center", justifyContent:"center", borderRadius:999, background: isMarked ? brandColor : isToday ? `${brandColor}22` : "transparent", border: isToday && !isMarked ? `2px solid ${brandColor}` : "2px solid transparent", font: isToday ? "700 12px/1 var(--font-pro)" : "400 12px/1 var(--font-pro)", color: isMarked ? "#fff" : isToday ? brandColor : textPrimary, transition:"background 0.3s" }}>
                    {day}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Milestones */}
          <div style={{ background:cardBg, borderRadius:20, padding:"16px 16px", boxShadow:"0 1px 4px rgba(0,0,0,0.06)" }}>
            <div style={{ font:"600 15px/1 var(--font-pro)", color:textPrimary, marginBottom:14 }}>연속 출석 보상 로드맵</div>
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              {milestones.map(m => (
                <div key={m.days} style={{ display:"flex", alignItems:"center", gap:12 }}>
                  <div style={{ width:38, height:38, borderRadius:19, flexShrink:0, background: m.reached ? `${brandColor}22` : "rgba(120,120,128,0.12)", display:"flex", alignItems:"center", justifyContent:"center", font:"700 12px/1 var(--font-pro)", color: m.reached ? brandColor : textSecondary }}>{m.days}일</div>
                  <div style={{ flex:1 }}>
                    <div style={{ height:5, borderRadius:3, background:"rgba(120,120,128,0.14)", overflow:"hidden" }}>
                      <div style={{ height:"100%", width:`${Math.min(100,(streak/m.days)*100)}%`, background: m.reached ? brandColor : `${brandColor}60`, borderRadius:3, transition:"width 0.8s ease" }} />
                    </div>
                  </div>
                  <div style={{ font:"700 13px/1 var(--font-pro)", color:textPrimary, minWidth:60, textAlign:"right" }}>+{m.reward}캐시</div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <CT_Btn onPress={handleAttend} disabled={isChecked} brandColor={brandColor} full>
            {isChecked ? "✓ 오늘 출석 완료!" : "📅 출석하기 (+30캐시)"}
          </CT_Btn>

          <div style={{ height:8 }} />
        </div>
      </CT_Scroll>
    </div>
  );
};

// ── Ad Screen ─────────────────────────────────────────────────────────────

const AdScreen = ({ brandColor, dark, adCount, onComplete }) => {
  const [watching,  setWatching]  = React.useState(false);
  const [progress,  setProgress]  = React.useState(0);
  const [justDone,  setJustDone]  = React.useState(false);
  const MAX_DAILY = 5;

  const textPrimary   = dark ? "rgba(255,255,255,0.92)" : "rgba(0,0,0,0.85)";
  const textSecondary = dark ? "rgba(235,235,245,0.55)" : "rgba(60,60,67,0.55)";
  const cardBg        = dark ? "#1c1c1e" : "#fff";
  const isMaxed = adCount >= MAX_DAILY;

  const startAd = () => {
    if (isMaxed || watching) return;
    setWatching(true); setProgress(0); setJustDone(false);
    const iv = setInterval(() => {
      setProgress(p => {
        if (p >= 1) {
          clearInterval(iv);
          setWatching(false);
          setJustDone(true);
          setTimeout(() => { setJustDone(false); onComplete(); }, 600);
          return 1;
        }
        return p + 0.034; // ~3s
      });
    }, 100);
  };

  return (
    <div style={{ position:"absolute", inset:0, background: dark ? "#000" : "#f2f2f7" }}>
      <div style={{ position:"absolute", top:0, left:20, right:20, bottom:24, display:"flex", flexDirection:"column", gap:16, paddingTop:16 }}>

        {/* Ad player */}
        <div style={{ background:cardBg, borderRadius:22, overflow:"hidden", aspectRatio:"16/9", position:"relative", boxShadow:"0 2px 10px rgba(0,0,0,0.08)", flexShrink:0 }}>
          {watching ? (
            <>
              <div style={{ position:"absolute", inset:0, background:"linear-gradient(135deg,#1a1a2e,#16213e,#0f3460)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:10 }}>
                <div style={{ fontSize:40 }}>📺</div>
                <div style={{ font:"600 14px/1 var(--font-pro)", color:"rgba(255,255,255,0.8)" }}>광고 시청 중...</div>
              </div>
              <div style={{ position:"absolute", bottom:0, left:0, right:0, height:4, background:"rgba(255,255,255,0.18)" }}>
                <div style={{ height:"100%", width:`${progress*100}%`, background:"#fff", transition:"width 0.1s linear" }} />
              </div>
              <div style={{ position:"absolute", top:10, right:12, padding:"4px 10px", borderRadius:999, background:"rgba(0,0,0,0.5)", font:"600 12px/1 var(--font-pro)", color:"rgba(255,255,255,0.8)" }}>
                {Math.round((1-progress)*3)}초
              </div>
            </>
          ) : justDone ? (
            <div style={{ position:"absolute", inset:0, background:`${brandColor}12`, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:10 }}>
              <div style={{ fontSize:42 }}>🎉</div>
              <div style={{ font:"700 16px/1 var(--font-pro)", color:brandColor }}>시청 완료!</div>
            </div>
          ) : (
            <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:10, background:"rgba(120,120,128,0.06)" }}>
              <div style={{ fontSize:40 }}>▶️</div>
              <div style={{ font:"400 14px/1.5 var(--font-pro)", color:textSecondary, textAlign:"center", padding:"0 20px" }}>
                {isMaxed ? "오늘의 시청 한도를 채웠어요" : "광고를 시청하고 캐시를 받으세요"}
              </div>
            </div>
          )}
        </div>

        {/* Count tracker */}
        <div style={{ background:cardBg, borderRadius:18, padding:"16px 20px", boxShadow:"0 1px 4px rgba(0,0,0,0.06)" }}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:10 }}>
            <div style={{ font:"600 15px/1 var(--font-pro)", color:textPrimary }}>오늘 시청 횟수</div>
            <div style={{ font:"700 15px/1 var(--font-pro)", color:brandColor }}>{adCount} / {MAX_DAILY}</div>
          </div>
          <div style={{ display:"flex", gap:6, marginBottom:8 }}>
            {Array.from({length:MAX_DAILY}).map((_,i) => (
              <div key={i} style={{ flex:1, height:6, borderRadius:3, background: i < adCount ? brandColor : "rgba(120,120,128,0.15)", transition:"background 0.3s" }} />
            ))}
          </div>
          {!isMaxed && <div style={{ font:"400 12px/1 var(--font-pro)", color:textSecondary }}>오늘 {MAX_DAILY-adCount}회 더 시청 가능 · 회당 20캐시</div>}
        </div>

        {/* CTA */}
        <CT_Btn onPress={startAd} disabled={isMaxed || watching} brandColor={brandColor} full>
          {isMaxed ? "오늘 시청 한도 완료" : watching ? "시청 중..." : "▶  광고 시청하기 (+20캐시)"}
        </CT_Btn>
      </div>
    </div>
  );
};

Object.assign(window, { MissionListScreen, QuizScreen, AttendanceScreen, AdScreen });
