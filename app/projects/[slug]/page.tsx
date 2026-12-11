import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, getProjects } from "@/lib/projects";
import { Tag } from "@/components/ui/Tag";

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { default: Content } = await import(`@/content/projects/${slug}.mdx`);

  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <Link href="/#projects" className="text-sm text-muted hover:text-text">
        ← 해결한 문제
      </Link>

      <header className="mt-6 border-b border-border pb-10">
        <div className="mb-4 flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{project.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{project.summary}</p>
        <dl className="mt-8 grid gap-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-muted">결과</dt>
            <dd className="mt-1 font-semibold">{project.result}</dd>
          </div>
          <div>
            <dt className="text-muted">기간</dt>
            <dd className="mt-1 font-semibold">{project.period}</dd>
          </div>
          <div>
            <dt className="text-muted">기술</dt>
            <dd className="mt-1 font-semibold">{project.stack.join(", ")}</dd>
          </div>
        </dl>
      </header>

      <div className="mt-10">
        <Content />
      </div>
    </article>
  );
}
