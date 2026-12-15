import { getFeaturedImpacts } from "@/lib/impacts";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImpactCard } from "@/components/ui/ImpactCard";

export function FeaturedImpacts() {
  const impacts = getFeaturedImpacts();
  return (
    <section id="impact" className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading eyebrow="Impact" title="해결한 문제" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {impacts.map((p) => (
          <ImpactCard key={p.slug} impact={p} />
        ))}
      </div>
    </section>
  );
}
