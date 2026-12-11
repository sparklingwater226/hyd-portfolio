import { profile } from "@/data/profile";
import { CopyButton } from "@/components/ui/CopyButton";

export function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-20 pt-24 sm:pt-32">
      <p className="mb-4 text-lg font-semibold text-accent sm:text-xl">
        안녕하세요, {profile.role}{" "}
        <span className="bg-[linear-gradient(transparent_60%,var(--highlight)_60%)] text-text">{profile.name}</span>
        입니다.
      </p>
      <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
        핀테크 B2C 서비스에서 <span className="bg-[linear-gradient(transparent_60%,var(--highlight)_60%)]">5년간</span> 웹과
        앱을 만들어 왔습니다.
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{profile.tagline}</p>
      <div className="mt-6 flex items-center gap-2">
        <a href={`mailto:${profile.email}`} className="font-medium text-accent hover:underline">
          {profile.email}
        </a>
        <CopyButton value={profile.email} label="이메일 주소 복사" />
      </div>
    </section>
  );
}
