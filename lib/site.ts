// 사이트의 절대 URL. 커스텀 도메인을 붙이면 NEXT_PUBLIC_SITE_URL로 고정하고,
// 없으면 Vercel이 넣어 주는 프로덕션 도메인, 로컬에서는 localhost를 씁니다.
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProduction) return `https://${vercelProduction}`;

  return `http://localhost:${process.env.PORT ?? 3000}`;
}

export const siteUrl = resolveSiteUrl();

// 프로덕션 배포에서만 검색엔진 색인을 허용합니다. 프리뷰 배포와 로컬은 noindex입니다.
export const isIndexable = process.env.VERCEL_ENV === "production";

// 공유 미리보기와 검색 결과에 쓰는 사이트 이름. 브라우저 탭 제목과 og:site_name에 함께 씁니다.
export const siteName = "도하영 포트폴리오";

// 미리보기 카드 아래에 보일 도메인(프로토콜 없이)
export const siteHost = new URL(siteUrl).host;
