// cashtouch-commerce.jsx — 체험단 (Review) + Exchange Store screens

// ── Review List ───────────────────────────────────────────────────────────

const ReviewListScreen = ({ brandColor, dark, onDetail }) => {
  const [cat, setCat] = React.useState("전체");

  const textPrimary   = dark ? "rgba(255,255,255,0.92)" : "rgba(0,0,0,0.85)";
  const textSecondary = dark ? "rgba(235,235,245,0.55)" : "rgba(60,60,67,0.55)";
  const cardBg        = dark ? "#2c2c2e" : "#fff";
  const cats = ["전체","식품","뷰티","생활","패션"];
  const filtered = cat === "전체" ? CT_REVIEWS : CT_REVIEWS.filter(r => r.cat === cat);

  return (
    <div style={{ position:"absolute", inset:0, background: dark ? "#000" : "#f2f2f7" }}>
      <CT_StatusBar dark={dark} />

      {/* Large title nav */}
      <div style={{ position:"absolute", top:0, left:0, right:0, height:106, background: dark ? "rgba(0,0,0,0.9)" : "rgba(242,242,247,0.9)", backdropFilter:"blur(30px) saturate(180%)", WebkitBackdropFilter:"blur(30px) saturate(180%)", zIndex:5 }}>
        <div style={{ position:"absolute", bottom:12, left:20, font:"700 28px/34px var(--font-pro)", color: dark ? "rgba(255,255,255,0.92)" : "rgba(0,0,0,0.85)" }}>체험단</div>
      </div>

      {/* Category chips */}
      <div style={{ position:"absolute", top:106, left:0, right:0, zIndex:4, padding:"8px 0 6px", background: dark ? "rgba(0,0,0,0.7)" : "rgba(242,242,247,0.7)", backdropFilter:"blur(16px)", WebkitBackdropFilter:"blur(16px)" }}>
        <div style={{ display:"flex", gap:8, paddingLeft:20, paddingRight:20, overflowX:"auto" }}>
          {cats.map(c => (
            <div key={c} onClick={() => setCat(c)} style={{ padding:"7px 16px", borderRadius:999, flexShrink:0, cursor:"pointer", background: cat === c ? brandColor : dark ? "rgba(120,120,128,0.24)" : "rgba(120,120,128,0.12)", color: cat === c ? "#fff" : textSecondary, font:"600 14px/1 var(--font-pro)", transition:"background 0.2s,color 0.2s" }}>{c}</div>
          ))}
        </div>
      </div>

      <CT_Scroll top={150} bottom={80}>
        <div style={{ padding:"12px 20px", display:"flex", flexDirection:"column", gap:14 }}>
          {filtered.map(r => (
            <div key={r.id} onClick={() => onDetail(r)} style={{ background:cardBg, borderRadius:20, overflow:"hidden", boxShadow:"0 1px 4px rgba(0,0,0,0.07)", cursor:"pointer" }}>
              {/* Image area */}
              <div style={{ height:130, background:`linear-gradient(135deg,${r.color}28,${r.color}14)`, display:"flex", alignItems:"center", justifyContent:"center", position:"relative" }}>
                <div style={{ fontSize:52 }}>{r.emoji}</div>
                <div style={{ position:"absolute", top:12, left:12, padding:"4px 10px", borderRadius:999, background:`${r.color}22`, color:r.color, font:"600 11px/1 var(--font-pro)" }}>{r.cat}</div>
                <div style={{ position:"absolute", top:12, right:12, padding:"4px 10px", borderRadius:999, background: r.daysLeft <= 2 ? "#FF3B30" : brandColor, color:"#fff", font:"700 11px/1 var(--font-pro)" }}>D-{r.daysLeft}</div>
              </div>
              {/* Info */}
              <div style={{ padding:"14px 16px" }}>
                <div style={{ font:"600 14px/1.4 var(--font-pro)", color:textPrimary, marginBottom:4 }}>{r.name}</div>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:10 }}>
                  <div style={{ font:"400 12px/1 var(--font-pro)", color:textSecondary }}>{r.brand}</div>
                  <div style={{ font:"700 13px/1 var(--font-pro)", color:r.color }}>{r.benefit}</div>
                </div>
                <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                  <div style={{ font:"400 11px/1 var(--font-pro)", color:textSecondary, flexShrink:0 }}>{r.applied.toLocaleString()}/{r.max.toLocaleString()}명</div>
                  <div style={{ flex:1, height:4, borderRadius:2, background:"rgba(120,120,128,0.15)", overflow:"hidden" }}>
                    <div style={{ height:"100%", width:`${(r.applied/r.max)*100}%`, background:r.color, borderRadius:2 }} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ height:20 }} />
      </CT_Scroll>
    </div>
  );
};

// ── Review Detail (inside CT_Push content area) ───────────────────────────

const ReviewDetailContent = ({ item, brandColor, dark }) => {
  const [applied, setApplied] = React.useState(false);
  const textPrimary   = dark ? "rgba(255,255,255,0.92)" : "rgba(0,0,0,0.85)";
  const textSecondary = dark ? "rgba(235,235,245,0.55)" : "rgba(60,60,67,0.55)";
  const cardBg        = dark ? "#1c1c1e" : "#fff";
  const divider       = dark ? "rgba(84,84,88,0.45)" : "rgba(60,60,67,0.10)";

  return (
    <CT_Scroll top={0} bottom={24}>
      {/* Hero */}
      <div style={{ height:200, background:`linear-gradient(160deg,${item.color}38,${item.color}18)`, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", position:"relative" }}>
        <div style={{ fontSize:64 }}>{item.emoji}</div>
        <div style={{ position:"absolute", bottom:14, left:0, right:0, display:"flex", gap:8, justifyContent:"center" }}>
          <div style={{ padding:"5px 12px", borderRadius:999, background:`${item.color}28`, color:item.color, font:"600 12px/1 var(--font-pro)" }}>{item.cat}</div>
          <div style={{ padding:"5px 12px", borderRadius:999, background: item.daysLeft <= 2 ? "#FF3B3022" : `${brandColor}22`, color: item.daysLeft <= 2 ? "#FF3B30" : brandColor, font:"700 12px/1 var(--font-pro)" }}>D-{item.daysLeft}</div>
        </div>
      </div>

      <div style={{ padding:"20px 20px" }}>
        <div style={{ font:"700 22px/1.35 var(--font-pro)", color:textPrimary, marginBottom:4 }}>{item.name}</div>
        <div style={{ font:"400 15px/1 var(--font-pro)", color:textSecondary, marginBottom:20 }}>{item.brand}</div>

        {/* Benefit */}
        <div style={{ background:cardBg, borderRadius:18, padding:"16px 18px", marginBottom:12, boxShadow:"0 1px 3px rgba(0,0,0,0.05)" }}>
          <div style={{ font:"500 13px/1 var(--font-pro)", color:textSecondary, marginBottom:6 }}>체험 혜택</div>
          <div style={{ font:"800 22px/1 var(--font-pro)", color:item.color }}>{item.benefit}</div>
        </div>

        {/* Description */}
        <div style={{ background:cardBg, borderRadius:18, padding:"16px 18px", marginBottom:12, boxShadow:"0 1px 3px rgba(0,0,0,0.05)" }}>
          <div style={{ font:"500 13px/1 var(--font-pro)", color:textSecondary, marginBottom:8 }}>상품 소개</div>
          <div style={{ font:"400 14px/1.65 var(--font-pro)", color:textPrimary }}>{item.desc}</div>
        </div>

        {/* Condition */}
        <div style={{ background:cardBg, borderRadius:18, padding:"16px 18px", marginBottom:18, boxShadow:"0 1px 3px rgba(0,0,0,0.05)" }}>
          <div style={{ font:"500 13px/1 var(--font-pro)", color:textSecondary, marginBottom:8 }}>체험 조건</div>
          <div style={{ font:"400 14px/1.65 var(--font-pro)", color:textPrimary }}>{item.condition}</div>
        </div>

        {/* Progress */}
        <div style={{ marginBottom:22 }}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
            <div style={{ font:"400 13px/1 var(--font-pro)", color:textSecondary }}>신청 현황</div>
            <div style={{ font:"600 13px/1 var(--font-pro)", color:textPrimary }}>{item.applied.toLocaleString()} / {item.max.toLocaleString()}명</div>
          </div>
          <div style={{ height:6, borderRadius:3, background:"rgba(120,120,128,0.15)", overflow:"hidden" }}>
            <div style={{ height:"100%", width:`${(item.applied/item.max)*100}%`, background:item.color, borderRadius:3 }} />
          </div>
        </div>

        <CT_Btn onPress={() => setApplied(true)} disabled={applied} brandColor={brandColor} full>
          {applied ? "✓ 신청 완료! 결과를 기다려주세요" : "신청하기"}
        </CT_Btn>
        <div style={{ height:8 }} />
      </div>
    </CT_Scroll>
  );
};

// ── Store Screen ──────────────────────────────────────────────────────────

const StoreScreen = ({ brandColor, dark, cash, onDetail }) => {
  const [cat, setCat] = React.useState("전체");

  const textPrimary   = dark ? "rgba(255,255,255,0.92)" : "rgba(0,0,0,0.85)";
  const textSecondary = dark ? "rgba(235,235,245,0.55)" : "rgba(60,60,67,0.55)";
  const cardBg        = dark ? "#2c2c2e" : "#fff";
  const cats = ["전체","카페","편의점","외식","쇼핑","배달","문화"];
  const filtered = cat === "전체" ? CT_PRODUCTS : CT_PRODUCTS.filter(p => p.cat === cat);

  return (
    <div style={{ position:"absolute", inset:0, background: dark ? "#000" : "#f2f2f7" }}>
      <CT_StatusBar dark={dark} />

      {/* Nav with balance */}
      <div style={{ position:"absolute", top:0, left:0, right:0, height:106, background: dark ? "rgba(0,0,0,0.9)" : "rgba(242,242,247,0.9)", backdropFilter:"blur(30px) saturate(180%)", WebkitBackdropFilter:"blur(30px) saturate(180%)", zIndex:5 }}>
        <div style={{ position:"absolute", bottom:12, left:20, right:20, display:"flex", alignItems:"flex-end", justifyContent:"space-between" }}>
          <div style={{ font:"700 28px/34px var(--font-pro)", color: dark ? "rgba(255,255,255,0.92)" : "rgba(0,0,0,0.85)" }}>교환 스토어</div>
          <div style={{ font:"600 14px/1 var(--font-pro)", color:brandColor }}>보유 {cash.toLocaleString()}캐시</div>
        </div>
      </div>

      {/* Category chips */}
      <div style={{ position:"absolute", top:106, left:0, right:0, zIndex:4, padding:"8px 0 6px", background: dark ? "rgba(0,0,0,0.7)" : "rgba(242,242,247,0.7)", backdropFilter:"blur(16px)", WebkitBackdropFilter:"blur(16px)" }}>
        <div style={{ display:"flex", gap:8, paddingLeft:20, paddingRight:20, overflowX:"auto" }}>
          {cats.map(c => (
            <div key={c} onClick={() => setCat(c)} style={{ padding:"7px 16px", borderRadius:999, flexShrink:0, cursor:"pointer", background: cat === c ? brandColor : dark ? "rgba(120,120,128,0.24)" : "rgba(120,120,128,0.12)", color: cat === c ? "#fff" : textSecondary, font:"600 14px/1 var(--font-pro)", transition:"background 0.2s,color 0.2s" }}>{c}</div>
          ))}
        </div>
      </div>

      <CT_Scroll top={150} bottom={80}>
        <div style={{ padding:"12px 20px", display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
          {filtered.map(p => {
            const canBuy = cash >= p.cash;
            return (
              <div key={p.id} onClick={() => onDetail(p)} style={{ background:cardBg, borderRadius:18, overflow:"hidden", boxShadow:"0 1px 4px rgba(0,0,0,0.07)", cursor:"pointer" }}>
                <div style={{ height:82, background:`${p.color}18`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:36 }}>{p.emoji}</div>
                <div style={{ padding:"12px 12px 14px" }}>
                  <div style={{ font:"400 11px/1 var(--font-pro)", color:textSecondary, marginBottom:3 }}>{p.brand}</div>
                  <div style={{ font:"600 13px/1.4 var(--font-pro)", color:textPrimary, marginBottom:8 }}>{p.name}</div>
                  <div style={{ font:"700 14px/1 var(--font-pro)", color: canBuy ? brandColor : "#FF3B30" }}>
                    {p.cash.toLocaleString()}캐시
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

// ── Product Detail (inside CT_Push) ──────────────────────────────────────

const ProductDetailContent = ({ item, cash, brandColor, dark, onExchange }) => {
  const textPrimary   = dark ? "rgba(255,255,255,0.92)" : "rgba(0,0,0,0.85)";
  const textSecondary = dark ? "rgba(235,235,245,0.55)" : "rgba(60,60,67,0.55)";
  const cardBg        = dark ? "#1c1c1e" : "#fff";
  const canBuy = cash >= item.cash;
  const shortage = item.cash - cash;

  return (
    <CT_Scroll top={0} bottom={24}>
      <div style={{ height:190, background:`${item.color}18`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:64 }}>{item.emoji}</div>
      <div style={{ padding:"20px" }}>
        <div style={{ font:"400 13px/1 var(--font-pro)", color:textSecondary, marginBottom:4 }}>{item.brand}</div>
        <div style={{ font:"700 22px/1.35 var(--font-pro)", color:textPrimary, marginBottom:22 }}>{item.name}</div>

        <div style={{ background:cardBg, borderRadius:18, overflow:"hidden", marginBottom:22, boxShadow:"0 1px 3px rgba(0,0,0,0.05)" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"14px 18px", borderBottom:"0.5px solid rgba(120,120,128,0.15)" }}>
            <div style={{ font:"400 14px/1 var(--font-pro)", color:textSecondary }}>필요 캐시</div>
            <div style={{ font:"700 18px/1 var(--font-pro)", color:item.color }}>{item.cash.toLocaleString()}캐시</div>
          </div>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"14px 18px" }}>
            <div style={{ font:"400 14px/1 var(--font-pro)", color:textSecondary }}>보유 캐시</div>
            <div style={{ font:"700 18px/1 var(--font-pro)", color: canBuy ? "#34C759" : "#FF3B30" }}>{cash.toLocaleString()}캐시</div>
          </div>
        </div>

        {!canBuy && (
          <div style={{ background:"#FF3B3010", borderRadius:12, padding:"12px 16px", marginBottom:18, textAlign:"center" }}>
            <div style={{ font:"400 13px/1 var(--font-pro)", color:"#FF3B30" }}>{shortage.toLocaleString()}캐시가 부족합니다 — 미션을 더 완료해보세요!</div>
          </div>
        )}

        <CT_Btn onPress={canBuy ? onExchange : undefined} disabled={!canBuy} brandColor={brandColor} full>
          {canBuy ? `교환하기 (${item.cash.toLocaleString()}캐시 차감)` : "캐시가 부족합니다"}
        </CT_Btn>
        <div style={{ height:8 }} />
      </div>
    </CT_Scroll>
  );
};

// ── Exchange Confirm Sheet ────────────────────────────────────────────────

const ExchangeConfirmSheet = ({ item, brandColor, onConfirm, onCancel }) => (
  <div style={{ position:"absolute", inset:0, zIndex:20, background:"rgba(0,0,0,0.48)", backdropFilter:"blur(8px)", WebkitBackdropFilter:"blur(8px)", display:"flex", alignItems:"flex-end" }}>
    <div style={{ background:"#fff", borderRadius:"28px 28px 0 0", padding:"28px 24px 34px", width:"100%", animation:"ct-slideUp 0.3s cubic-bezier(0.32,0.72,0,1)" }}>
      <div style={{ textAlign:"center", marginBottom:22 }}>
        <div style={{ fontSize:50, marginBottom:10 }}>{item.emoji}</div>
        <div style={{ font:"700 18px/1.3 var(--font-pro)", color:"#000", marginBottom:4 }}>{item.name}</div>
        <div style={{ font:"400 14px/1 var(--font-pro)", color:"rgba(60,60,67,0.55)", marginBottom:14 }}>{item.brand}</div>
        <div style={{ font:"700 24px/1 var(--font-pro)", color:"#000" }}>{item.cash.toLocaleString()}캐시 차감</div>
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
        <CT_Btn onPress={onConfirm} brandColor={brandColor} full>교환하기</CT_Btn>
        <div onClick={onCancel} style={{ textAlign:"center", font:"400 16px/1 var(--font-pro)", color:"rgba(60,60,67,0.5)", padding:"12px", cursor:"pointer" }}>취소</div>
      </div>
    </div>
  </div>
);

// ── Coupon Complete ───────────────────────────────────────────────────────

const CouponCompleteContent = ({ item, brandColor, dark, onDone }) => {
  const textPrimary = dark ? "rgba(255,255,255,0.92)" : "rgba(0,0,0,0.85)";
  const couponCode = React.useMemo(() => "CASH-" + Math.random().toString(36).substr(2,8).toUpperCase(), []);

  return (
    <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"0 28px", background: dark ? "#000" : "#f2f2f7" }}>
      <div style={{ fontSize:60, marginBottom:14 }}>🎉</div>
      <div style={{ font:"700 22px/1.3 var(--font-pro)", color:textPrimary, textAlign:"center", marginBottom:6 }}>교환 완료!</div>
      <div style={{ font:"400 15px/1.5 var(--font-pro)", color: dark ? "rgba(235,235,245,0.55)" : "rgba(60,60,67,0.55)", textAlign:"center", marginBottom:28 }}>
        {item.name} 쿠폰이 발급되었어요
      </div>

      <div style={{ width:"100%", background:"#fff", borderRadius:20, padding:"20px", boxShadow:"0 4px 24px rgba(0,0,0,0.10)", marginBottom:24, border:`2px dashed ${brandColor}` }}>
        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:16 }}>
          <div style={{ fontSize:30 }}>{item.emoji}</div>
          <div>
            <div style={{ font:"600 15px/1.3 var(--font-pro)", color:"#000" }}>{item.name}</div>
            <div style={{ font:"400 12px/1 var(--font-pro)", color:"rgba(60,60,67,0.55)", marginTop:2 }}>{item.brand}</div>
          </div>
        </div>
        <div style={{ background:"#f2f2f7", borderRadius:10, padding:"14px 16px", font:"700 17px/1 var(--font-pro)", color:"#000", letterSpacing:"0.06em", textAlign:"center", marginBottom:8 }}>{couponCode}</div>
        <div style={{ font:"400 11px/1 var(--font-pro)", color:"rgba(60,60,67,0.4)", textAlign:"center" }}>유효기간: 발급일로부터 90일</div>
      </div>

      <CT_Btn onPress={onDone} brandColor={brandColor} full>스토어로 돌아가기</CT_Btn>
    </div>
  );
};

Object.assign(window, {
  ReviewListScreen, ReviewDetailContent,
  StoreScreen, ProductDetailContent, ExchangeConfirmSheet, CouponCompleteContent,
});
