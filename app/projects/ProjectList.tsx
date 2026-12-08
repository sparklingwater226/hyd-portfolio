"use client";

import { useState } from "react";
import type { Project } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";

export function ProjectList({ projects, tags }: { projects: Project[]; tags: string[] }) {
  const [selected, setSelected] = useState<string | null>(null);
  const visible = selected ? projects.filter((p) => p.tags.includes(selected)) : projects;

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="태그 필터">
        {[null, ...tags].map((tag) => {
          const active = selected === tag;
          return (
            <button
              key={tag ?? "all"}
              type="button"
              aria-pressed={active}
              onClick={() => setSelected(tag)}
              className={
                active
                  ? "rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-on-primary"
                  : "rounded-full border border-border px-4 py-1.5 text-sm text-muted transition-colors hover:text-text"
              }
            >
              {tag ?? "전체"}
            </button>
          );
        })}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </>
  );
}
