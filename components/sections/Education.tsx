import { awards, education } from "@/data/career";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading eyebrow="Education & Awards" title="학력 · 수상" />
      <ul className="grid gap-4 sm:grid-cols-3">
        {[...education, ...awards.map((a) => ({ ...a, detail: "수상" }))].map((e) => (
          <li key={e.title} className="rounded-2xl border border-border p-6">
            <p className="text-sm text-muted">{e.period}</p>
            <p className="mt-2 font-semibold">{e.title}</p>
            <p className="mt-1 text-sm text-muted">{e.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
