export function Tag({
  children,
  active = false,
  size = "sm",
}: {
  children: React.ReactNode;
  active?: boolean;
  /** md는 경력·기술 스택처럼 라벨이 주인공인 곳에서 씁니다. */
  size?: "sm" | "md";
}) {
  const sizing = size === "md" ? "px-3 py-1 text-sm" : "px-2.5 py-0.5 text-xs";
  const tone = size === "md" ? "text-text" : "text-muted";
  return (
    <span
      className={
        active
          ? `inline-flex items-center rounded-full bg-primary font-medium text-on-primary ${sizing}`
          : `inline-flex items-center rounded-full border border-border bg-bg ${tone} ${sizing}`
      }
    >
      {children}
    </span>
  );
}
