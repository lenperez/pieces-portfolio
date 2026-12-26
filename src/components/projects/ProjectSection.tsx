import { ProjectStep } from "./ProjectStep";
import type { DisplayProject, EnlargedImageSelection } from "@/types/portfolio";

interface ProjectSectionProps {
  project: DisplayProject;
  onEnlarge: (image: EnlargedImageSelection) => void;
}

export function ProjectSection({ project, onEnlarge }: ProjectSectionProps) {
  return (
    <section
      id={project.id}
      className="scroll-mt-[var(--header-height,var(--project-header-fallback))]"
    >
      <div
        className={`sticky top-[var(--header-height,var(--project-header-fallback))] z-20 ${project.group === "UI" ? "bg-ui-title text-ui-title-foreground" : "bg-primary text-primary-foreground"}`}
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-6 py-3">
          <h2
            tabIndex={-1}
            className="scroll-mt-[calc(var(--header-height,var(--project-header-fallback))+16px)] font-display text-xl font-light uppercase tracking-tight md:text-2xl"
          >
            {project.name}
          </h2>
          <span className="font-display small-label">
            {project.banner ?? `${project.number} — ${project.group} · ${project.client}`}
          </span>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-6 pb-12">
        <div className="pt-8 space-y-12">
          {project.steps.map((step, index) => (
            <ProjectStep
              key={step.title}
              step={step}
              index={index}
              projectName={project.name}
              priority={project.id === "purchasing" && index === 0}
              onEnlarge={onEnlarge}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
