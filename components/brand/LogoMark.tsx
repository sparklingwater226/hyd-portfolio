/**
 * 로고: H의 가로획이 우상향 시세선으로 올라가는 모노그램. 파비콘(app/icon.svg)과 같은 모양입니다.
 * 색은 테마별 CSS 변수(--logo-*)로 정합니다. 다크 모드에서는 배경과 구분되도록 원을 밝히고 테두리를 둡니다.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <circle cx="16" cy="16" r="15.25" fill="var(--logo-bg)" stroke="var(--logo-ring)" strokeWidth="1.5" />
      <path d="M10 8v16M22 8v16" fill="none" stroke="var(--logo-h)" strokeWidth="2.8" strokeLinecap="round" />
      <path
        d="M7 19.5l5-1.5 4 1.5 9-7"
        fill="none"
        stroke="var(--logo-casing)"
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 19.5l5-1.5 4 1.5 9-7"
        fill="none"
        stroke="var(--primary)"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
