import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectTab from "@/tabs/ProjectTab";
import { PROJECTS } from "@/data/projects";
import { buildMetadata, breadcrumbSchema, projectSchema } from "@/lib/seo";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ projectId: project.projectId }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ projectId: string }>;
}): Promise<Metadata> {
  const { projectId } = await params;
  const project = PROJECTS.find((p) => p.projectId === projectId);

  if (!project) return {};

  return buildMetadata({
    title: `${project.name} — Project`,
    description: project.description,
    path: `/projects/${project.projectId}`,
    image: project.banner,
    keywords: project.technologies,
  });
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

  const schemas = [
    breadcrumbSchema(`/projects/${project.projectId}`, [
      { name: "Projects", href: "/" },
      { name: project.name, href: `/projects/${project.projectId}` },
    ]),
    projectSchema(project),
  ];

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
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
    </>
  );
}
