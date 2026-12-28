import { EmptyState } from "@/components/EmptyState";
import { FilterGrid } from "@/components/FilterGrid";
import { ClosingCall } from "@/components/layout/ClosingCall";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectPoster } from "@/components/work/ProjectPoster";
import { projects, projectTypes } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Work",
  description:
    "Short films, series, brand stories and game cinematics by serioussilly, an independent storytelling and animation studio.",
  path: "/work",
});

/** Rendered per request, so a shared filter link arrives already filtered. */
export const dynamic = "force-dynamic";

export default function WorkPage() {
  return (
    <>
      <PageHeader
        title="Things we made bounce"
        intro="Each one started with a small question about what the audience should feel. Open one to see how we answered it."
      />
      {projects.length > 0 ? (
        <FilterGrid
          label="Filter work by type"
          layout="posters"
          options={Object.entries(projectTypes).map(([value, { plural }]) => ({ value, label: plural }))}
          items={projects.map((project) => ({
            id: project.slug,
            type: project.type,
            node: <ProjectPoster project={project} heading="h2" />,
          }))}
        />
      ) : (
        <EmptyState
          title="Nothing to show yet"
          body="We’re between things we can talk about in public. Ask us about the rest."
          action="Ask about our work"
        />
      )}
      <ClosingCall
        title="Yours could go here"
        body="Tell us the story and where it’s stuck. We’ll tell you what we’d try first."
      />
    </>
  );
}
