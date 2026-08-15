import { notFound } from "next/navigation";
import ProjectTab from "@/tabs/ProjectTab";
import { PROJECTS } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ projectId: project.projectId }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  const project = PROJECTS.find((p) => p.projectId === projectId);

  if (!project) {
    notFound();
  }

  return (
    <ProjectTab
      key={project.projectId}
      projectId={project.projectId}
      banner={project.banner}
      name={project.name}
      description={project.description}
      technologies={project.technologies}
      codeLink={project.codeLink}
      liveLink={project.liveLink}
    />
  );
}