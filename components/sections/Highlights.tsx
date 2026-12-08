import { profile } from "@/data/profile";

export function Highlights() {
  return (
    <section aria-label="주요 성과" className="mx-auto max-w-5xl px-6">
      <dl className="grid gap-4 sm:grid-cols-3">
        {profile.highlights.map((h) => (
          <div key={h.label} className="rounded-2xl bg-surface p-6">
            <dt className="text-sm text-muted">{h.label}</dt>
            <dd className="mt-2 text-4xl font-bold tracking-tight">
              <span className="bg-[linear-gradient(transparent_65%,var(--primary)_65%)]">{h.value}</span>
            </dd>
            <dd className="mt-3 text-sm text-muted">{h.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
