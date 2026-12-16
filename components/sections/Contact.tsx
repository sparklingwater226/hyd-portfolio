import { profile } from "@/data/profile";
import { GitHubIcon, MailIcon } from "@/components/ui/icons";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-20">
      <div className="rounded-3xl bg-surface px-8 py-14 text-center">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">Contact</p>
        <h2 className="break-keep text-2xl font-bold leading-snug tracking-tight sm:text-3xl">
          {profile.pitch[0]}
          <br />
          {profile.pitch[1]}
        </h2>
        <p className="mt-4 text-muted">편하게 연락 주세요.</p>
        <div className="mt-8 flex justify-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            aria-label={`메일 보내기 (${profile.email})`}
            title={profile.email}
            className="flex size-14 items-center justify-center rounded-full bg-bg text-muted transition-colors hover:text-text"
          >
            <MailIcon className="size-6" />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="flex size-14 items-center justify-center rounded-full bg-bg text-muted transition-colors hover:text-text"
          >
            <GitHubIcon className="size-6" />
          </a>
        </div>
      </div>
    </section>
  );
}
