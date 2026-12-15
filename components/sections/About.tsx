import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** 문단 안의 **굵게** 표시를 <strong>으로 바꿉니다. */
function renderBold(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-text">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

export function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading eyebrow="About" title="이렇게 일합니다" />
      <div className="max-w-3xl space-y-6">
        {profile.about.map((paragraph, i) => (
          <p key={i} className="leading-relaxed text-muted">
            {renderBold(paragraph)}
          </p>
        ))}
      </div>
    </section>
  );
}
