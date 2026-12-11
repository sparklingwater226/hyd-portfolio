import { profile } from "@/data/profile";
import { GitHubIcon, MailIcon } from "@/components/ui/icons";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-20">
      <div className="rounded-3xl bg-surface px-8 py-14 text-center">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">Contact</p>
        <h2 className="text-3xl font-bold tracking-tight">함께 문제를 풀어 보고 싶다면</h2>
        <p className="mt-4 text-muted">메일로 편하게 연락 주세요.</p>
        <div className="mt-8 flex justify-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            aria-label={`메일 보내기 (${profile.email})`}
            title={profile.email}
            className="flex size-14 items-center justify-center rounded-full bg-primary text-on-primary transition-opacity hover:opacity-90"
          >
            <MailIcon className="size-6" />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="flex size-14 items-center justify-center rounded-full bg-primary text-on-primary transition-opacity hover:opacity-90"
          >
            <GitHubIcon className="size-6" />
          </a>
        </div>
      </div>
    </section>
  );
}
