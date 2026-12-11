import { awards, education } from "@/data/career";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading eyebrow="Education & Awards" title="학력 · 수상" />
      <ul className="list-disc space-y-4 pl-5 marker:text-accent">
        {[...education, ...awards.map((a) => ({ ...a, detail: "수상" }))].map((e) => (
          <li key={e.title} className="pl-1">
            <p className="font-semibold">{e.title}</p>
            <p className="mt-1 text-sm text-muted">
              {e.detail} · {e.period}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
