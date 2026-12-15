import { profile } from "@/data/profile";
import { CopyButton } from "@/components/ui/CopyButton";
import { HeroDecoration } from "./HeroDecoration";

const title = `안녕하세요, 끝까지 파고드는 ${profile.role} ${profile.name}입니다.`;

/**
 * 타이핑 연출용: 글자마다 span 으로 나누고 순서(--c)를 매깁니다.
 * 글자는 처음부터 HTML 에 있어 검색엔진이 읽고 자리도 미리 잡히며, CSS 로 보이는 시점만 늦춥니다.
 */
function makeTyper() {
  let c = 0;
  // 커서는 각 글자 오른쪽에서 다음 글자가 찍힐 때까지 머뭅니다(--dur). 줄바꿈 쉼은 그만큼 길게.
  let last: Record<string, string | number> | null = null;
  const typed = (text: string, opts?: { end?: boolean }) =>
    Array.from(text).map((ch, i, arr) => {
      const style: Record<string, string | number> = { "--c": c, "--dur": "50ms" };
      last = style;
      const isEnd = opts?.end && i === arr.length - 1;
      return (
        <span key={c++} aria-hidden className={isEnd ? "tc tc-last" : "tc"} style={style as React.CSSProperties}>
          {ch}
        </span>
      );
    });
  const pause = (n: number) => {
    c += n;
    if (last) last["--dur"] = `${(n + 1) * 50}ms`;
    return null;
  };
  return { typed, pause };
}

export function Hero() {
  const { typed, pause } = makeTyper();
  return (
    <section className="relative isolate overflow-hidden">
      <HeroDecoration />
      <div className="hero mx-auto flex min-h-[78svh] max-w-5xl flex-col justify-center px-6 pb-20 pt-24 sm:pt-28">
        <h1 aria-label={title} className="break-keep text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          {typed("안녕하세요,")}
          {pause(2)}
          <br />
          <span className="hero-kw">{typed("끝까지 파고드는")}</span>
          {typed(` ${profile.role}`)}
          {pause(2)}
          <br />
          <span className="hero-kw" style={{ "--sweep-after": "2.1s" } as React.CSSProperties}>
            {typed(profile.name)}
          </span>
          {typed("입니다.", { end: true })}
        </h1>
        <p
          style={{ "--i": 1 } as React.CSSProperties}
          className="hero-after mt-6 max-w-2xl text-lg leading-relaxed text-muted"
        >
          {profile.tagline}
        </p>
        <div style={{ "--i": 2 } as React.CSSProperties} className="hero-after mt-6 flex items-center gap-2">
          <a href={`mailto:${profile.email}`} className="font-medium text-accent hover:underline">
            {profile.email}
          </a>
          <CopyButton value={profile.email} label="이메일 주소 복사" />
        </div>
      </div>
    </section>
  );
}
