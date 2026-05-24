# 캐시터치 — 사용자 웹 (Next.js)

`docs/publish` 프로토타입을 Next.js App Router로 변환한 사용자 웹 UI입니다.

## 실행

```bash
cd frontend
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속 (자동으로 `/home`으로 이동)

## 라우트 구조

| 경로 | 화면 |
|------|------|
| `/home` | 홈 대시보드 |
| `/mission` | 미션 목록 |
| `/mission/quiz` | OX 퀴즈 |
| `/mission/attend` | 출석 체크 |
| `/mission/ad` | 광고 시청 |
| `/review` | 체험단 목록 |
| `/review/[id]` | 체험단 상세 |
| `/store` | 교환 스토어 |
| `/store/[id]` | 상품 상세 · 교환 확인 (`?step=confirm`) |
| `/store/[id]/complete` | 쿠폰 발급 완료 |
| `/my` | 마이페이지 |

하단 탭바는 `(app)` 레이아웃에서 공통으로 렌더링됩니다. 미션·체험단·스토어의 하위 화면은 프로토타입과 동일하게 **Push(슬라이드)** 전환을 유지합니다.

## 기술 스택

- Next.js 16 (App Router)
- React 19
- TypeScript
- iOS 스타일 디자인 토큰 (`src/styles/colors-and-type.css`)
