"use client";

import { useEffect, useRef, useState } from "react";

/** 아래로 스크롤하면 위로 숨고, 위로 스크롤하면 다시 내려오는 헤더 껍데기. */
export function AutoHideHeader({ children }: { children: React.ReactNode }) {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;
      if (Math.abs(delta) < 4) return; // 미세한 흔들림은 무시
      setHidden(delta > 0 && y > 64);
      lastY.current = y;
    };
    lastY.current = window.scrollY;
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-10 border-b border-border bg-bg/85 backdrop-blur transition-transform duration-300 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      {children}
    </header>
  );
}
