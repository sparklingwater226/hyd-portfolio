import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getImpact, getImpacts } from "@/lib/impacts";
import { Tag } from "@/components/ui/Tag";

export function generateStaticParams() {
  return getImpacts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/impact/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const impact = getImpact(slug);
  return impact ? { title: impact.title, description: impact.summary } : {};
}

export default async function ImpactPage({ params }: PageProps<"/impact/[slug]">) {
  const { slug } = await params;
  const impact = getImpact(slug);
  if (!impact) notFound();

  const { default: Content } = await import(`@/content/impact/${slug}.mdx`);

  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <Link href="/#impact" className="text-sm text-muted hover:text-text">
        ← 해결한 문제
      </Link>

      <header className="mt-6 border-b border-border pb-10">
        <div className="mb-4 flex flex-wrap gap-1.5">
          {impact.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{impact.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{impact.summary}</p>
        <dl className="mt-8 grid gap-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-muted">결과</dt>
            <dd className="mt-1 font-semibold">{impact.result}</dd>
          </div>
          <div>
            <dt className="text-muted">기간</dt>
            <dd className="mt-1 font-semibold">{impact.period}</dd>
          </div>
          <div>
            <dt className="text-muted">기술</dt>
            <dd className="mt-1 font-semibold">{impact.stack.join(", ")}</dd>
          </div>
        </dl>
      </header>

      <div className="mt-10">
        <Content />
      </div>
    </article>
  );
}
