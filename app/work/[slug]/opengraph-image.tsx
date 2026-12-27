import { getProject, projects, projectTypes } from "@/content/projects";
import { ogSize, posterImage } from "@/lib/og-image";

export const alt = "Project poster by serioussilly";
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  return posterImage({
    title: project?.title ?? "Work",
    meta: project ? projectTypes[project.type].label : "Work",
    field: project?.field ?? "tangerine",
  });
}
