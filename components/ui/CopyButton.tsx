"use client";

import { useEffect, useState } from "react";
import { CheckIcon, CopyIcon } from "./icons";

/** 값을 클립보드에 복사하는 원형 아이콘 버튼. 복사 후 잠시 체크 표시를 보여 줍니다. */
export function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      // 클립보드 권한이 없으면 조용히 무시합니다.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "복사됨" : label}
      title={copied ? "복사됨" : label}
      className="inline-flex size-8 items-center justify-center rounded-full bg-surface text-muted transition-colors hover:bg-border hover:text-text"
    >
      {copied ? <CheckIcon className="size-4 text-accent" /> : <CopyIcon className="size-4" />}
    </button>
  );
}
