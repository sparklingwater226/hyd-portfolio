export function Tag({ children, active = false }: { children: React.ReactNode; active?: boolean }) {
  return (
    <span
      className={
        active
          ? "inline-flex items-center rounded-full bg-primary px-2.5 py-0.5 text-xs font-medium text-on-primary"
          : "inline-flex items-center rounded-full border border-border bg-bg px-2.5 py-0.5 text-xs text-muted"
      }
    >
      {children}
    </span>
  );
}
