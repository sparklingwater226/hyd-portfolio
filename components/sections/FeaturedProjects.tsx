import Link from "next/link";
import { getFeaturedProjects } from "@/lib/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";

export function FeaturedProjects() {
  const projects = getFeaturedProjects();
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading eyebrow="Projects" title="대표 사례" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
      <div className="mt-10 text-center">
        <Link href="/projects" className="font-medium text-accent hover:underline">
          전체 사례 보기 →
        </Link>
      </div>
    </section>
  );
}
