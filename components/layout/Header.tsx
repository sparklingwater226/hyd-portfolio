import Link from "next/link";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { AutoHideHeader } from "./AutoHideHeader";

const nav = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Impact" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  return (
    <AutoHideHeader>
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <nav className="-ml-2 flex items-center text-sm sm:-ml-3">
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
        <ThemeToggle />
      </div>
    </AutoHideHeader>
  );
}
