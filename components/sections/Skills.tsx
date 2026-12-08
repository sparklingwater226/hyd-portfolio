import { skills } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading eyebrow="Skills" title="기술 스택" />
      <dl className="divide-y divide-border border-y border-border">
        {skills.map((group) => (
          <div key={group.category} className="grid gap-3 py-5 sm:grid-cols-[10rem_1fr]">
            <dt className="font-semibold">{group.category}</dt>
            <dd className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <Tag key={item}>{item}</Tag>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
