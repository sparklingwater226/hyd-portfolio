import Link from "next/link";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { AutoHideHeader } from "./AutoHideHeader";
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
        <div className="flex items-center gap-3 sm:gap-5">
          <Link href="/" aria-label="홈으로" className="shrink-0">
            <LogoMark className="size-7 text-text" />
          </Link>
          <nav className="flex items-center text-sm">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-2 py-2 text-muted transition-colors hover:text-text sm:px-3"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <ThemeToggle />
      </div>
    </AutoHideHeader>
  );
}
