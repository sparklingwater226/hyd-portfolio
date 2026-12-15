export type CareerGroup = {
  title: string;
  items: { text: string; impactSlug?: string }[];
};

export type CareerEntry = {
  company: string;
  role: string;
  product: string;
  period: string;
  /** 서비스 링크. 있으면 이름에 링크를 겁니다. */
  url?: string;
  description: string;
  groups?: CareerGroup[];
  bullets?: string[];
  stack?: string[];
};

export const company = {
  name: "(주) 퀀팃",
  role: "Software Engineer",
  period: "2021.09 - 2026.11",
};

export const career: CareerEntry[] = [
  {
    company: company.name,
    role: company.role,
    product: "머니터링",
    url: "https://www.moneytoring.ai",
    period: "2023.08 - 2026.11",
    description:
      "여러 매체로 분산된 투자 정보를 실시간으로 수집하고 분석하여 맞춤 정보를 제공하는 AI 기반 투자 정보 플랫폼",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Sass",
      "GraphQL",
      "React Native",
      "Redux Toolkit",
      "Redux-Saga",
    ],
    groups: [
      {
        title: "리드 · 협업",
        items: [
          {
            text: "머니터링 프론트엔드 5개 제품(데스크톱 웹, 모바일 웹, React Native 앱, 앱 내 웹뷰, 관리자 웹)의 주 개발자로 개발부터 릴리즈까지 담당 (팀 전체 커밋의 약 62%)",
          },
          {
            text: "해외 외주 개발사의 PR 리뷰 96건·머지 125건을 맡아 코드 품질 기준을 지키고, 외주가 빠진 뒤 React Native 앱을 인수해 운영",
          },
        ],
      },
      {
        title: "제품 성장 · 실험",
        items: [
          {
            text: "온보딩 A/B 테스트 체계(사용자 배정·지표 계측)를 구축하고 검증된 B안을 전체 적용해 관심 종목을 담는 사용자 비율을 5.9%에서 69.2%로 약 12배 개선",
            impactSlug: "onboarding-ab-test",
          },
          {
            text: "가입 단계의 본인인증을 제거해 가입 절차를 간소화, 가입 전환율을 58.9%에서 73.2%로 개선",
          },
          {
            text: "네 곳에 흩어진 관심 종목 상태를 하나로 모아 동기화 버그 10여 건을 해결하고, 여러 그룹에서 한꺼번에 삭제되던 해제 UX를 POC로 검증해 개선",
          },
          {
            text: "기획·디자인 지원 없이 Next.js + Django로 커뮤니티 POC(무한 스크롤 피드, 에디터, 댓글)와 백오피스 관리자 페이지를 풀스택 개발",
          },
        ],
      },
      {
        title: "웹 플랫폼",
        items: [
          {
            text: "약 20시간마다 메모리 부족으로 재시작되던 서버와 꺼져 있던 SSR을 원인부터 고쳐, 검색엔진이 읽는 종목 페이지 본문을 0자에서 3,762자로 복구",
            impactSlug: "ssr-recovery",
          },
          {
            text: "색인 제외 약 14만 건의 원인이던 모바일 리다이렉트를 없애고 2~3번 거치던 리다이렉트를 1번으로 줄이는 등 기술 SEO를 정비해, 이후 3개월 검색 클릭 118% 증가",
            impactSlug: "technical-seo",
          },
          {
            text: "소셜 로그인시 uid만 서버에 넘기던 방식을, 서버가 서명된 Firebase ID 토큰을 검증하는 방식으로 전환해 인증 보안 강화",
          },
          {
            text: "TradingView 차트와 실시간 시세(polling·WebSocket)를 구현하고, 장 시간을 서버 API로 옮겨 애프터마켓 같은 일정 변경에 FE 배포 없이 대응",
          },
          {
            text: "보안 취약점 대응과 3개 웹 앱의 코드 공유를 위해 Next.js 14 → 16, React 19 메이저 업그레이드를 기존 사용자 데이터 호환을 지키며 진행",
          },
        ],
      },
      {
        title: "앱 · 웹뷰",
        items: [
          {
            text: "10여 개 도메인의 주요 화면을 React Native에서 Next.js SSR 웹뷰로 전환해 플랫폼 간 기능·UX 차이를 없애고, 화면 수정을 앱 심사 없이 배포할 수 있게 함",
            impactSlug: "rn-to-webview",
          },
          {
            text: "전역 객체와 redux에 이중 저장되던 상태를 도메인별 슬라이스로 모으고 중복된 로직을 가진 모듈을 통합(42 → 27개)하는 등 외주 레거시 약 14.5만 줄을 정리해, TypeScript 에러를 122건에서 0건으로 줄이고 숨어 있던 사용자 버그 7건을 해결",
          },
          {
            text: "React Native 플랫폼을 롤백 가능한 단계로 나눠 최신화하고(RN 0.81, New Architecture), Android 앱 코드 크기를 51% 줄임",
          },
        ],
      },
      {
        title: "플랫폼 · 개발 생산성",
        items: [
          {
            text: "레포마다 복사돼 있던 Quill 에디터와 TradingView 차트 datafeed를 공용 패키지로 분리하고 릴리즈를 자동화해, 중복 코드 약 7,500줄 삭제",
            impactSlug: "shared-packages",
          },
          {
            text: "배포할 때마다 사용자에게 간헐적으로 뜨던 에러 화면을 원인(이전·새 빌드 혼재)부터 고쳐 무중단 배포 개선",
            impactSlug: "nextjs-chunk-mismatch",
          },
          {
            text: "GitHub Actions·Docker로 CI/CD를 구축하고, Helm values·GitOps 매니페스트로 환경변수와 ingress를 관리",
          },
          {
            text: "Claude Code 커스텀 스킬과 레포별 에이전트 규칙(CLAUDE.md)을 만들어 반복 작업을 자동화하고, 사람과 AI가 같은 컨벤션을 따르게 함",
          },
        ],
      },
    ],
  },
  {
    company: company.name,
    role: company.role,
    product: "퀀팃투자자문 홈페이지",
    period: "2023.07 - 2023.08",
    description: "퀀팃의 AI 핀테크 기술을 활용하는 금융투자회사, 퀀팃의 자회사",
    bullets: [
      "기존 React로 구현되어 있던 페이지를 Next.js로 리팩토링하여 SEO 최적화",
      "AWS Amplify를 이용한 자동 배포 시스템 구축",
    ],
    stack: ["Next.js", "Sass", "AWS Amplify"],
  },
  {
    company: company.name,
    role: company.role,
    product: "올리",
    period: "2021.09 - 2023.07",
    description: "국내 상장된 국내외 ETF에 투자하는 로보어드바이저 서비스",
    bullets: [
      "앱 회원가입 및 온보딩, 투자성향검사, 마이페이지, 컨텐츠 페이지 개발",
      "Headless CMS(Strapi)를 서비스에 연동해 운영 CMS 페이지 구축",
    ],
    stack: ["Flutter", "React", "GraphQL", "Node.js"],
  },
];

export const education = [
  {
    title: "University of Notre Dame",
    detail: "사회학과 학사 · Notre Dame, Indiana, USA",
    period: "2011 - 2015",
  },
  {
    title: "소프트웨어 엔지니어링 부트캠프 수료",
    detail: "코드스테이츠 · 28기",
    period: "2021",
  },
];

export const awards = [
  { title: "사내 우수직원상 “믹스맨” 수상", period: "2024" },
];
