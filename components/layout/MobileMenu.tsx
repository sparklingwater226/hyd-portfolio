"use client";

import Link from "next/link";
import { useRef } from "react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

type Item = { href: string; label: string };

/**
 * 모바일 헤더의 햄버거 버튼과 오른쪽에서 열리는 드로어.
 * <dialog>를 모달로 열어 최상위 레이어에 그리므로, 숨김 애니메이션이 있는 헤더 안에 있어도 화면 전체를 덮습니다.
 * 포커스 가두기와 닫은 뒤 버튼으로 포커스 돌려주기는 브라우저가 처리합니다.
 * 닫을 때는 X, 바깥 영역, Esc, 메뉴 클릭 모두 같은 퇴장 애니메이션이 끝난 뒤에 실제로 닫습니다.
 */
export function MobileMenu({ items }: { items: Item[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const open = () => {
    dialog.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  };
  // data-closing 으로 퇴장 애니메이션을 틀고, 끝나면 닫음. 움직임 줄이기 설정이면 애니메이션이 없어 바로 닫힘
  const close = async () => {
    const el = dialog.current;
    if (!el?.open || el.dataset.closing) return;
    el.dataset.closing = "";
    // 애니메이션이 끝나면 닫되, 탭이 백그라운드라 멈춰 있어도 0.4초 뒤에는 닫히게
    await Promise.race([
      Promise.allSettled(el.getAnimations({ subtree: true }).map((a) => a.finished)),
      new Promise((r) => setTimeout(r, 400)),
    ]);
    el.close();
    delete el.dataset.closing;
    // 이동 전에 스크롤 잠금을 바로 풀어야 해당 섹션까지 스크롤됨
    document.documentElement.style.overflow = "";
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label="메뉴 열기"
        aria-haspopup="dialog"
        className="grid size-9 place-items-center rounded-md text-muted transition-colors hover:bg-surface hover:text-text sm:hidden"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
          <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
        </svg>
      </button>

      <dialog
        ref={dialog}
        aria-label="메뉴"
        onClose={() => (document.documentElement.style.overflow = "")}
        // Esc 는 브라우저가 바로 닫지 않게 막고 같은 퇴장 애니메이션으로 닫음
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        // 바깥(어두운 배경)을 누르면 닫힘
        onClick={(e) => e.target === e.currentTarget && close()}
        className="mobile-drawer m-0 ml-auto h-dvh max-h-none w-72 max-w-[85vw] border-l border-border bg-bg p-0 text-text"
      >
        <div className="flex h-full flex-col px-4 pb-6">
          <div className="flex h-16 shrink-0 items-center justify-end">
            <button
              type="button"
              onClick={close}
              aria-label="메뉴 닫기"
              className="grid size-9 place-items-center rounded-md text-muted transition-colors hover:bg-surface hover:text-text"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden
              >
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <nav className="flex flex-col">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                // 스크롤 잠금을 먼저 풀어 링크 이동(섹션 스크롤)이 바로 일어나고, 드로어는 그 위에서 밀려 나가며 닫힘
                onClick={() => {
                  document.documentElement.style.overflow = "";
                  close();
                }}
                className="rounded-md px-3 py-3 text-lg font-medium text-[color-mix(in_srgb,var(--text)_72%,var(--bg))] transition-colors hover:bg-surface hover:text-text"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto flex justify-end border-t border-border pt-4">
            <ThemeToggle />
          </div>
        </div>
      </dialog>
    </>
  );
}
