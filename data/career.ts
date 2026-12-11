export type CareerGroup = {
  title: string;
  items: { text: string; projectSlug?: string }[];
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
      "여러 매체로 분산된 투자 정보를 실시간으로 수집하고 분석하여 맞춤 정보를 제공하는 AI 기반 투자 정보 플랫폼 (APP / WEB)",
    stack: ["Next.js", "React", "TypeScript", "Sass", "GraphQL", "React Native", "Redux Toolkit", "Redux-Saga"],
    groups: [
      {
        title: "제품 성장 · 실험",
        items: [
          {
            text: "온보딩 A/B 테스트 체계(사용자 배정·지표 계측)를 구축하고 검증된 B안을 전체 적용해 관심 종목을 담는 사용자 비율을 5.9%에서 69.2%로 약 12배 개선",
            projectSlug: "onboarding-ab-test",
          },
          { text: "가입 단계의 본인인증을 제거해 가입 절차를 간소화, 가입 전환율을 58.9%에서 73.2%로 개선" },
          {
            text: "관심 종목 해제 시 여러 그룹에서 한꺼번에 삭제되던 UX 문제를 발굴해 기획·POC·출시까지 주도. 기존 GraphQL API 조합만으로 구현 가능함을 POC로 검증해 백엔드 개발 없이 출시",
          },
        ],
      },
      {
        title: "웹 플랫폼 · 인증",
        items: [
          { text: "소셜 로그인을 서버에서 Firebase ID 토큰을 검증하는 V2 API로 전환해 인증 보안 강화" },
          {
            text: "앱 전용이던 로그인·회원가입을 모바일 웹으로 이식 (HttpOnly 쿠키 토큰 관리, GraphQL 프록시와 토큰 자동 갱신, SSR 로그인 상태 조회 설계·구현)",
          },
          {
            text: "SSR에서 요청 간 공유되던 Relay environment로 사용자 데이터가 섞일 수 있던 문제와, 방문자 IP 헤더 때문에 fetch 캐시가 쪼개져 upstream 호출이 늘던 문제 해결",
            projectSlug: "ssr-relay-isolation",
          },
          {
            text: "TradingView 차트 커스터마이징과 가격 polling·WebSocket 기반 실시간 시세 연동",
            projectSlug: "crypto-websocket",
          },
          { text: "메타데이터·canonical 정비와 데스크톱·모바일 웹 간 페이지 불일치 해소로 SEO 개선" },
        ],
      },
      {
        title: "앱 · 웹뷰",
        items: [
          {
            text: "주요 화면을 React Native에서 Next.js SSR 웹뷰로 전환해 로딩 시간을 단축하고 플랫폼 간 기능·UX 불일치 해소",
            projectSlug: "rn-to-webview",
          },
          { text: "해외 외주 개발사의 프론트엔드 코드 리뷰·커뮤니케이션을 전담하고, 인계받은 산출물의 레거시 코드 정리" },
        ],
      },
      {
        title: "배포 · 인프라",
        items: [
          {
            text: "배포 중 Next.js chunk mismatch로 생기던 에러를 해결해 무중단 배포 개선",
            projectSlug: "nextjs-chunk-mismatch",
          },
          { text: "제품 웹사이트·이미지 서버·백오피스를 직접 배포하고, 리브랜딩에 따른 도메인 이전과 AWS 리소스 관리" },
          {
            text: "공용 Quill 에디터 패키지를 만들고 rc·정식 릴리즈를 자동화해 제품에 적용",
            projectSlug: "shared-quill-editor",
          },
        ],
      },
      {
        title: "POC · 풀스택",
        items: [
          {
            text: "기획·디자인 지원 없이 Next.js + Django로 커뮤니티 POC(무한 스크롤 피드, 에디터, 댓글)와 백오피스 관리자 페이지를 풀스택 개발",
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
      "운영 CMS 페이지를 구축하며 Headless CMS인 Strapi의 GraphQL custom resolver를 개발해 Strapi와 GraphQL API를 함께 쓸 때 생기던 문제 해결",
    ],
    stack: ["Flutter", "React", "GraphQL", "Node.js"],
  },
];

export const education = [
  { title: "University of Notre Dame", detail: "사회학과 학사 · Notre Dame, Indiana, USA", period: "2011 - 2015" },
  { title: "소프트웨어 엔지니어링 부트캠프 수료", period: "2021" },
];

export const awards = [{ title: "사내 우수직원상 “믹스맨” 수상", period: "2024" }];
