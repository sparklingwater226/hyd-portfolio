import Link from "next/link";
import type { Project } from "@/data/projects";
import { Tag } from "./Tag";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col rounded-2xl border-2 border-border bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-primary"
    >
      <div className="mb-4 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
      <h3 className="mb-2 text-lg font-bold leading-snug">{project.title}</h3>
      <p className="mb-6 flex-1 text-sm leading-relaxed text-muted">{project.summary}</p>
      <p className="border-l-4 border-primary pl-3 text-sm font-semibold">{project.result}</p>
      <span className="mt-5 text-sm font-medium text-accent">
        자세히 보기 <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}
