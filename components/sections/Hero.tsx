import { profile } from "@/data/profile";
import { MailIcon } from "@/components/ui/icons";

export function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-20 pt-24 sm:pt-32">
      <p className="mb-4 font-semibold text-accent">
        {profile.name} · {profile.role}
      </p>
      <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
        핀테크 B2C 서비스에서 <span className="bg-[linear-gradient(transparent_60%,var(--primary)_60%)]">5년간</span> 웹과
        앱을 만들어 왔습니다.
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{profile.tagline}</p>
      <a
        href={`mailto:${profile.email}`}
        className="mt-6 inline-flex items-center gap-2 font-medium text-accent hover:underline"
      >
        <MailIcon className="size-5" />
        {profile.email}
      </a>
    </section>
  );
}
