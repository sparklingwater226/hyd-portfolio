import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "페이지를 찾을 수 없어요" };

const strandColor = "color-mix(in srgb, var(--text) 8%, transparent)";

/**
 * 404 장식: 히어로처럼 가닥이 한 점으로 모이고 라임 선이 올라가다가, 중간에 끊겨 점선으로 흩어짐.
 * "가려던 길이 여기서 끊겼다"는 느낌을 히어로와 같은 시각 언어로 표현했습니다.
 */
function LostDecoration() {
  const meet = { x: 300, y: 330 };
  const strands = Array.from({ length: 12 }, (_, i) => {
    const sy = 80 + i * 30 + ((i * 13) % 7) * 3;
    return `M-20 ${sy} C ${120 + (i % 3) * 30} ${sy}, 210 ${meet.y + (i - 6) * 4}, ${meet.x} ${meet.y}`;
  });
  return (
    <div aria-hidden className="hero-deco pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[65%] sm:block">
      <svg
        viewBox="0 0 600 480"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        {strands.map((d, i) => (
          <path
            key={i}
            className="deco-draw"
            style={{ animationDelay: `${0.1 + i * 0.02}s` }}
            d={d}
            stroke={strandColor}
            strokeWidth="1.25"
            pathLength={1}
          />
        ))}
        {/* 올라가던 라임 선 */}
        <path
          className="deco-draw deco-accent"
          d={`M${meet.x} ${meet.y} C 350 330, 390 290, 430 240`}
          stroke="var(--primary)"
          strokeWidth="2.5"
          strokeLinecap="round"
          pathLength={1}
        />
        {/* 끊긴 뒤 이어지지 못한 길 */}
        <path
          className="deco-pop deco-lost"
          d="M452 212 C 480 176, 520 150, 580 120"
          stroke="color-mix(in srgb, var(--text) 25%, transparent)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="2 9"
        />
        <circle className="deco-pop" cx={meet.x} cy={meet.y} r="5" fill="var(--primary)" />
        <circle
          className="deco-pop deco-lost"
          cx="590"
          cy="115"
          r="6"
          stroke="color-mix(in srgb, var(--text) 30%, transparent)"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden">
      <LostDecoration />
      <div className="not-found mx-auto flex min-h-[70svh] max-w-5xl flex-col justify-center px-6 py-20">
        <p className="hero-after font-mono text-sm font-semibold tracking-widest text-accent">404</p>
        <h1 className="hero-after mt-4 break-keep text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          찾으시는 페이지가
          <br />
          <span className="hero-kw">여기엔 없어요.</span>
        </h1>
        <p className="hero-after mt-6 max-w-xl text-lg leading-relaxed text-muted">
          주소가 바뀌었거나 사라진 페이지예요.{" "}
          <Link href="/" className="group inline-flex items-center gap-1 font-medium text-text">
            <span className="underline decoration-1 underline-offset-4 group-hover:decoration-2">
              홈에서 다시 시작하기
            </span>
            <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </Link>
        </p>
      </div>
    </section>
  );
}
