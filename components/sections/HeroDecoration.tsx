const strandColor = "color-mix(in srgb, var(--text) 8%, transparent)";

/**
 * 히어로 오른쪽 장식: 흩어진 여러 가닥이 한 점으로 모인 뒤 라임 선 하나로 우상향.
 * "웹과 앱을 하나의 기준으로"를 추상화했습니다. 좁은 화면에서는 글과 겹쳐 숨깁니다.
 */
export function HeroDecoration() {
  const meet = { x: 360, y: 330 };
  const strands = Array.from({ length: 16 }, (_, i) => {
    const sy = 60 + i * 26 + ((i * 13) % 7) * 3;
    return `M-20 ${sy} C ${140 + (i % 3) * 30} ${sy}, 250 ${meet.y + (i - 8) * 4}, ${meet.x} ${meet.y}`;
  });
  return (
    <div aria-hidden className="hero-deco pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[70%] sm:block">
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
        <path
          className="deco-draw deco-accent"
          d={`M${meet.x} ${meet.y} C 420 330, 470 250, 640 90`}
          stroke="var(--primary)"
          strokeWidth="2.5"
          strokeLinecap="round"
          pathLength={1}
        />
        <circle className="deco-pop" cx={meet.x} cy={meet.y} r="5" fill="var(--primary)" />
      </svg>
    </div>
  );
}
