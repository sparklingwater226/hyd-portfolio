import type { Metadata } from "next";
import { getAllTags, getProjects } from "@/lib/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectList } from "./ProjectList";

export const metadata: Metadata = {
  title: "Projects",
  description: "문제를 어떻게 발견하고, 검증하고, 해결했는지 정리한 사례 모음",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading eyebrow="Projects" title="전체 사례" />
      <ProjectList projects={getProjects()} tags={getAllTags()} />
    </div>
  );
}
