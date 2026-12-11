import { awards, education } from "@/data/career";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Entry = { title: string; period: string; detail?: string };

export function Education() {
  const entries: Entry[] = [...education, ...awards];
  return (
    <section id="education" className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading eyebrow="Education & Awards" title="학력 및 수상" />
      <ul className="space-y-6">
        {entries.map((e) => (
          <li key={e.title} className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-6">
            <p className="text-sm text-muted sm:pt-0.5">{e.period}</p>
            <div>
              <p className="font-semibold">{e.title}</p>
              {e.detail && <p className="mt-1 text-sm text-muted">{e.detail}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
