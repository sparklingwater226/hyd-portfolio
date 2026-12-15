import { profile } from "@/data/profile";
import { CopyButton } from "@/components/ui/CopyButton";

export function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-20 pt-24 sm:pt-32">
      <h1 className="break-keep text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
        안녕하세요,
        <br />
        끝까지 파고드는 {profile.role}
        <br />
        <span className="bg-[linear-gradient(transparent_60%,var(--highlight)_60%)]">{profile.name}</span>입니다.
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
