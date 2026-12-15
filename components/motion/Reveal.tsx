"use client";

import { useEffect, useRef, useState } from "react";

/** 화면 아래에서 1/3 높이까지 올라오면 한 번 아래에서 살짝 올라오며 나타납니다. */
export function Reveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // 섹션 윗부분이 화면 아래에서 1/3 높이(위에서 2/3 지점)까지 올라왔을 때 나타남. 페이지 끝의 짧은 섹션처럼
    // 그만큼 올라올 수 없는 경우를 위해, 섹션 전체가 화면에 들어와도 나타나게 합니다.
    const show = (entries: IntersectionObserverEntry[]) => {
      if (entries.some((e) => e.isIntersecting)) {
        setShown(true);
        twoThirds.disconnect();
        whole.disconnect();
      }
    };
    const twoThirds = new IntersectionObserver(show, { rootMargin: "0px 0px -33% 0px" });
    const whole = new IntersectionObserver(show, { threshold: 1 });
    twoThirds.observe(el);
    whole.observe(el);
    return () => {
      twoThirds.disconnect();
      whole.disconnect();
    };
  }, []);

  return (
    <div ref={ref} data-reveal={shown ? "in" : "out"} className="reveal">
      {children}
    </div>
  );
}
