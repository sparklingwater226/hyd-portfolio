"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

function currentTheme(): Theme {
  const set = document.documentElement.dataset.theme;
  if (set === "light" || set === "dark") return set;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    // 서버 렌더 시에는 테마를 알 수 없어 마운트 후에 읽습니다.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(currentTheme());
    // 헤더와 모바일 메뉴에 버튼이 하나씩 있어, 다른 쪽에서 바꿔도 아이콘이 맞도록 따라갑니다.
    const observer = new MutationObserver(() => setTheme(currentTheme()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const next: Theme = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setTheme(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? "라이트 모드로 전환" : "다크 모드로 전환"}
      className={`grid size-9 shrink-0 place-items-center rounded-md text-muted transition-colors hover:bg-surface hover:text-text ${className}`}
    >
      <span aria-hidden className="text-lg leading-none">
        {theme === "dark" ? "☀" : "☾"}
      </span>
    </button>
  );
}
