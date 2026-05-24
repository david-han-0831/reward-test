export type QuizItem = {
  q: string;
  opts: string[];
  a: number;
};

export type MissionItem = {
  id: string;
  name: string;
  reward: number;
  icon: string;
  color: string;
  desc: string;
  maxDaily?: number;
  steps?: number;
  goal?: number;
};

export type ReviewItem = {
  id: number;
  name: string;
  brand: string;
  cat: string;
  benefit: string;
  applied: number;
  max: number;
  daysLeft: number;
  color: string;
  emoji: string;
  desc: string;
  condition: string;
};

export type ProductItem = {
  id: number;
  name: string;
  brand: string;
  cat: string;
  cash: number;
  color: string;
  emoji: string;
};

export const CT_QUIZ: QuizItem[] = [
  {
    q: "앱테크(앱 + 재테크)란 무엇인가요?",
    opts: [
      "앱으로 캐시·포인트를 적립하는 것",
      "앱 개발로 수익을 내는 것",
      "앱 게임을 즐기는 것",
      "앱 디자인을 배우는 것",
    ],
    a: 0,
  },
  {
    q: "대한민국의 중앙은행 이름은?",
    opts: ["KDB 산업은행", "한국은행", "신한은행", "KB국민은행"],
    a: 1,
  },
  {
    q: "1년은 몇 주(週)일까요?",
    opts: ["48주", "50주", "52주", "54주"],
    a: 2,
  },
  {
    q: "100 ÷ 4 × 2 의 정답은?",
    opts: ["12.5", "25", "50", "200"],
    a: 2,
  },
  {
    q: "'짠테크'의 올바른 의미는?",
    opts: [
      "짠 음식으로 절약하는 법",
      "절약하며 재테크하는 것",
      "주식 단타 투자법",
      "저금리 예금 저축",
    ],
    a: 1,
  },
];

export const CT_MISSIONS: MissionItem[] = [
  {
    id: "quiz",
    name: "OX 퀴즈",
    reward: 50,
    icon: "🧩",
    color: "#FF6B00",
    desc: "5문제 퀴즈를 풀면 50캐시 즉시 지급!",
  },
  {
    id: "attend",
    name: "출석 체크",
    reward: 30,
    icon: "📅",
    color: "#34C759",
    desc: "하루 한 번 출석 체크로 30캐시 지급!",
  },
  {
    id: "ad",
    name: "광고 시청",
    reward: 20,
    icon: "📺",
    color: "#007AFF",
    desc: "짧은 광고 시청 후 20캐시 지급! (일 5회)",
    maxDaily: 5,
  },
  {
    id: "walk",
    name: "만보기",
    reward: 100,
    icon: "👟",
    color: "#5AC8FA",
    desc: "오늘 10,000걸음 달성 시 100캐시!",
    steps: 6432,
    goal: 10000,
  },
];

export const CT_REVIEWS: ReviewItem[] = [
  {
    id: 1,
    name: "제주 유기농 감귤 선물세트",
    brand: "제주팜",
    cat: "식품",
    benefit: "15,000원 상당",
    applied: 234,
    max: 300,
    daysLeft: 3,
    color: "#FF9500",
    emoji: "🍊",
    desc: "제주 청정 자연에서 자란 유기농 감귤로 만든 선물세트입니다. 달콤하고 신선한 맛을 경험해 보세요.",
    condition: "SNS(블로그 또는 인스타그램)에 사진과 함께 체험 후기 작성",
  },
  {
    id: 2,
    name: "수분크림 집중케어 3종 세트",
    brand: "글로우랩",
    cat: "뷰티",
    benefit: "23,000원 상당",
    applied: 187,
    max: 200,
    daysLeft: 1,
    color: "#FF2D55",
    emoji: "✨",
    desc: "히알루론산 성분의 집중 수분 크림 세트. 촉촉하고 탱탱한 피부를 만들어 드립니다.",
    condition: "네이버 블로그 또는 인스타그램 후기 작성 (사진 3장 이상)",
  },
  {
    id: 3,
    name: "천연 아로마 룸스프레이 3종",
    brand: "홈센트",
    cat: "생활",
    benefit: "18,000원 상당",
    applied: 56,
    max: 150,
    daysLeft: 7,
    color: "#5AC8FA",
    emoji: "🌿",
    desc: "100% 천연 아로마 오일로 만든 룸스프레이. 라벤더·유칼립투스·시트러스 3종.",
    condition: "사진 포함 SNS 체험 후기 게시 필수",
  },
  {
    id: 4,
    name: "프리미엄 헤어케어 풀세트",
    brand: "실크헤어",
    cat: "뷰티",
    benefit: "35,000원 상당",
    applied: 412,
    max: 500,
    daysLeft: 5,
    color: "#AF52DE",
    emoji: "💆",
    desc: "케라틴 손상모 집중 케어 샴푸+트리트먼트+에센스 3종 풀세트.",
    condition: "네이버 블로그 후기 작성 (사진 5장 이상 필수)",
  },
  {
    id: 5,
    name: "국산 토종 벌꿀 선물세트",
    brand: "자연벌꿀",
    cat: "식품",
    benefit: "28,000원 상당",
    applied: 98,
    max: 200,
    daysLeft: 10,
    color: "#FFD60A",
    emoji: "🍯",
    desc: "강원도 토종 벌꿀 500g + 꿀벌화분 100g 선물세트. 100% 국산 원료 사용.",
    condition: "쇼핑 플랫폼 구매 리뷰 작성 (별점 및 사진 포함)",
  },
];

export const CT_PRODUCTS: ProductItem[] = [
  { id: 1, name: "아메리카노 Tall", brand: "스타벅스", cat: "카페", cash: 4500, color: "#00704A", emoji: "☕" },
  { id: 2, name: "모바일 상품권 5,000원", brand: "GS25", cat: "편의점", cash: 5000, color: "#0047AB", emoji: "🏪" },
  { id: 3, name: "와퍼 세트 교환권", brand: "버거킹", cat: "외식", cash: 9000, color: "#D62300", emoji: "🍔" },
  { id: 4, name: "CGV 영화 관람권", brand: "CGV", cat: "문화", cash: 13000, color: "#E30613", emoji: "🎬" },
  { id: 5, name: "쿠팡 캐시백 10,000원", brand: "쿠팡", cat: "쇼핑", cash: 10000, color: "#FE5000", emoji: "📦" },
  { id: 6, name: "배달 할인쿠폰 3,000원", brand: "배민", cat: "배달", cash: 3000, color: "#2AC1BC", emoji: "🛵" },
  { id: 7, name: "뚜레쥬르 케이크 교환권", brand: "뚜레쥬르", cat: "카페", cash: 6800, color: "#C8860A", emoji: "🥐" },
  { id: 8, name: "네이버페이 5,000P", brand: "네이버페이", cat: "쇼핑", cash: 5000, color: "#03C75A", emoji: "💚" },
];

export function getReviewById(id: number): ReviewItem | undefined {
  return CT_REVIEWS.find((r) => r.id === id);
}

export function getProductById(id: number): ProductItem | undefined {
  return CT_PRODUCTS.find((p) => p.id === id);
}
