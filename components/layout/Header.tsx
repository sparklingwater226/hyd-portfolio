import Link from "next/link";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { AutoHideHeader } from "./AutoHideHeader";
import { MobileMenu } from "./MobileMenu";
import { LogoMark } from "@/components/brand/LogoMark";

const nav = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#impact", label: "Impact" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  return (
    <AutoHideHeader>
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link href="/" aria-label="홈으로" className="shrink-0">
          <LogoMark className="size-7 text-text" />
        </Link>
        {/* 데스크톱: 메뉴와 테마 버튼을 오른쪽에 묶음 */}
        <div className="hidden items-center gap-2 sm:flex">
          <nav className="flex items-center text-sm">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-2 text-muted transition-colors hover:text-text"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
        </div>
        {/* 모바일: 햄버거 버튼 → 드로어 */}
        <MobileMenu items={nav} />
      </div>
    </AutoHideHeader>
  );
}
