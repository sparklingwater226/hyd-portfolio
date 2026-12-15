export type Impact = {
  slug: string;
  title: string;
  summary: string;
  /** 카드에 보여줄 핵심 결과 한 줄 */
  result: string;
  tags: string[];
  stack: string[];
  period: string;
  /** false면 메인 목록에는 없고 경력사항 링크로만 열립니다. */
  featured: boolean;
};

/** 사례 메타데이터. 본문은 content/impact/<slug>.mdx 에 있습니다. */
export const impacts: Impact[] = [
  {
    slug: "onboarding-ab-test",
    title: "온보딩 A/B 테스트 체계 구축",
    summary:
      "사용자 배정과 지표 계측까지 갖춘 A/B 테스트 체계를 만들고, 검증된 온보딩 B안을 전체에 적용했습니다.",
    result: "관심 종목을 담는 사용자 비율 5.9% → 69.2% (약 12배)",
    tags: ["실험", "제품 성장"],
    stack: ["React Native", "Next.js", "Django"],
    period: "2026.08 ~ 2026.10",
    featured: true,
  },
  {
    slug: "nextjs-chunk-mismatch",
    title: "Next.js 무중단 배포: chunk mismatch 해결",
    summary:
      "Rolling update 중 이전·새 빌드가 섞여 클라이언트 에러 화면이 뜨던 원인을 찾아 배포 구조를 고쳤습니다.",
    result: "배포 중 간헐적으로 뜨던 클라이언트 에러와 네비게이션 실패 해결",
    tags: ["배포", "인프라"],
    stack: ["Next.js", "Kubernetes", "Helm", "AWS (ALB, S3)", "GitHub Actions"],
    period: "2026.02 ~ 2026.04",
    featured: true,
  },
  {
    slug: "technical-seo",
    title: "단일 도메인 기술 SEO 정비",
    summary:
      "중복 URL과 다단계 리다이렉트를 edge router 한 곳에서 정규화하고, 데스크톱·모바일 웹의 라우트를 전수 대조해 맞췄습니다.",
    result:
      "검색 클릭 118% 증가, 중복(대체) 페이지 37% 감소, 2~3홉 리다이렉트를 1홉으로",
    tags: ["SEO", "멀티 레포"],
    stack: ["Next.js", "Hono", "AWS (ALB, Route53)", "TypeScript"],
    period: "2026.06 ~ 2026.11",
    featured: true,
  },
  {
    slug: "ssr-recovery",
    title: "SSR 복구와 요청 간 Relay Store 격리",
    summary:
      "모든 SSR 요청이 Relay Store 하나를 공유해 생기던 주기적 OOM을 고치고, 비어 있던 SSR HTML과 IP마다 쪼개지던 fetch 캐시를 바로잡았습니다.",
    result:
      "20시간 주기 Pod OOM 원인 해결, SSR 본문 0 → 3,762자, 새 IP upstream 호출 5회 → 0회",
    tags: ["SSR", "성능"],
    stack: ["Next.js", "Relay", "GraphQL"],
    period: "2026.02 ~ 2026.11",
    featured: true,
  },
  {
    slug: "rn-to-webview",
    title: "React Native 화면을 Next.js SSR 웹뷰로 전환",
    summary:
      "앱과 웹에 따로 있던 주요 화면을 SSR 웹뷰 하나로 모아 로딩을 줄이고 플랫폼 간 차이를 없앴습니다.",
    result: "로딩 시간 단축, 플랫폼 간 기능·UX 불일치 해소",
    tags: ["앱", "웹뷰"],
    stack: ["React Native", "Next.js", "Relay"],
    period: "2025.11 ~ 2026.04",
    featured: true,
  },
  {
    slug: "shared-packages",
    title: "공용 패키지 2종: 에디터와 차트 datafeed",
    summary:
      "레포마다 복사돼 어긋나던 Quill 에디터와 TradingView datafeed를 공용 패키지로 분리하고, registry 없이 릴리즈를 자동화했습니다.",
    result: "중복 코드 약 7,500줄 삭제, 숨은 버그 6건 수정",
    tags: ["공통 패키지", "생산성"],
    stack: ["TypeScript", "React", "Quill", "TradingView", "GitHub Actions"],
    period: "2026.10 ~ 2026.11",
    featured: true,
  },
  {
    slug: "crypto-websocket",
    title: "가상자산 WebSocket: reference counting과 채널 병합",
    summary:
      "여러 컴포넌트가 동시에 실시간 시세를 구독해도 연결 하나를 공유하도록 구독을 세고 채널을 병합했습니다.",
    result: "연결 하나로 실시간 시세 공유, 거래소 변경 시 약 3초 지연 해소",
    tags: ["실시간", "성능"],
    stack: ["TypeScript", "WebSocket", "TradingView"],
    period: "2026.03 ~ 2026.04",
    featured: false,
  },
];
