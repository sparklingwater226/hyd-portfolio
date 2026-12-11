import Link from "next/link";
import { career, company } from "@/data/career";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading eyebrow="Experience" title="경력" />
      <div className="mb-8 flex flex-wrap items-baseline gap-x-3">
        <h3 className="text-3xl font-bold">{company.name}</h3>
        <p className="text-lg text-muted">
          {company.role} · {company.period}
        </p>
      </div>

      <ol className="space-y-12 border-l-2 border-border pl-6 sm:pl-8">
        {career.map((entry) => (
          <li key={entry.product} className="relative">
            <span
              aria-hidden
              className="absolute -left-[33px] top-2 size-3 rounded-full bg-primary ring-4 ring-bg sm:-left-[41px]"
            />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="text-2xl font-bold">
                {entry.url ? (
                  <a
                    href={entry.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent underline underline-offset-4"
                  >
                    {entry.product}
                  </a>
                ) : (
                  entry.product
                )}
              </h4>
              <p className="text-muted">{entry.period}</p>
            </div>
            <p className="mt-2 text-muted">{entry.description}</p>

            {entry.groups && (
              <div className="mt-6 grid gap-6">
                {entry.groups.map((group) => (
                  <div key={group.title}>
                    <h5 className="mb-3 text-lg font-semibold">{group.title}</h5>
                    <ul className="space-y-2.5 leading-relaxed">
                      {group.items.map((item) => (
                        <li key={item.text} className="flex gap-2">
                          <span aria-hidden>•</span>
                          <span>
                            {item.text}
                            {item.projectSlug && (
                              <Link
                                href={`/projects/${item.projectSlug}`}
                                className="ml-2 inline-flex items-center whitespace-nowrap rounded-full bg-border px-3 py-0.5 align-middle text-sm font-semibold text-text transition-opacity hover:opacity-80"
                              >
                                사례 보기 →
                              </Link>
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {entry.bullets && (
              <ul className="mt-4 space-y-2.5 leading-relaxed">
                {entry.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span aria-hidden>•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}

            {entry.stack && (
              <div className="mt-6">
                <h5 className="mb-3 text-lg font-semibold">사용 기술</h5>
                <div className="flex flex-wrap gap-1.5">
                  {entry.stack.map((s) => (
                    <Tag key={s} size="md">
                      {s}
                    </Tag>
                  ))}
                </div>
              </div>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
