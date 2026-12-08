import { profile } from "@/data/profile";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-20">
      <div className="rounded-3xl bg-surface px-8 py-14 text-center">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">Contact</p>
        <h2 className="text-3xl font-bold tracking-tight">함께 문제를 풀어 보고 싶다면</h2>
        <p className="mt-4 text-muted">메일로 편하게 연락 주세요.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full bg-primary px-6 py-3 font-semibold text-on-primary transition-opacity hover:opacity-90"
          >
            {profile.email}
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border px-6 py-3 font-semibold transition-colors hover:border-text"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
