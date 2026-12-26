import { Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PortfolioStep, EnlargedImageSelection } from "@/types/portfolio";

interface ProjectStepProps {
  step: PortfolioStep;
  index: number;
  projectName: string;
  priority: boolean;
  onEnlarge: (image: EnlargedImageSelection) => void;
}

export function ProjectStep({ step, index, projectName, priority, onEnlarge }: ProjectStepProps) {
  return (
    <article data-fade-scroll="" className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
      <div className={`space-y-6 md:col-span-4 ${index % 2 ? "md:order-2" : ""}`}>
        {(step.images ?? [{ src: step.image, title: step.title }]).map((image) => (
          <Button
            key={image.src}
            type="button"
            variant="ghost"
            onClick={() => onEnlarge({ ...step, image: image.src, title: image.title })}
            className="group relative mx-auto flex h-60 w-fit max-w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-none p-0 hover:bg-transparent"
            aria-label={`Enlarge ${image.title}`}
          >
            <img
              src={image.src}
              alt={`${projectName} — ${image.title}`}
              decoding="async"
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : "auto"}
              className="h-full w-auto max-w-full object-contain"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-primary/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
              <span className="flex items-center gap-2 border border-primary-foreground px-4 py-2 text-xs font-semibold uppercase tracking-widest text-primary-foreground">
                <Maximize2 aria-hidden="true" className="h-4 w-4" /> Enlarge
              </span>
            </span>
          </Button>
        ))}
      </div>
      <div className="order-first border-t border-border pt-5 md:order-none md:col-span-8">
        <div className="label">
          {String(index + 1).padStart(2, "0")} · {step.kind}
        </div>
        <h3 className="mt-2 font-display text-2xl font-light tracking-tight md:text-3xl">
          {step.title}
        </h3>
        <p className="mt-4 leading-relaxed text-muted-foreground">{step.text}</p>
      </div>
    </article>
  );
}
