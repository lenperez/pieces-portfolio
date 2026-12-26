import { lazy, Suspense, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ProjectSection } from "@/components/projects/ProjectSection";
import { allProjects, firstProjectImage } from "@/data/projects";
import { pageMeta } from "@/data/site";
import { useParallax } from "@/hooks/use-parallax";
import type { EnlargedImageSelection } from "@/types/portfolio";

const EnlargedImage = lazy(() =>
  import("@/components/overlays/EnlargedImage").then((module) => ({
    default: module.EnlargedImage,
  })),
);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta,
    links: [{ rel: "preload", as: "image", href: firstProjectImage, fetchPriority: "high" }],
  }),
  component: Index,
});
function Index() {
  useParallax();
  const [zoom, setZoom] = useState<EnlargedImageSelection | null>(null);
  const [hasOpenedImage, setHasOpenedImage] = useState(false);
  const zoomReturnFocusRef = useRef<HTMLElement | null>(null);
  function openZoom(image: EnlargedImageSelection) {
    zoomReturnFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setHasOpenedImage(true);
    setZoom(image);
  }
  return (
    <div id="top" className="min-h-screen bg-background text-foreground font-sans">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-primary focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <HeroSection />
        {allProjects.map((project) => (
          <ProjectSection key={project.id} project={project} onEnlarge={openZoom} />
        ))}
        <AboutSection />
      </main>
      <ContactSection />
      {hasOpenedImage && (
        <Suspense fallback={null}>
          <EnlargedImage
            image={zoom}
            onClose={() => setZoom(null)}
            returnFocus={zoomReturnFocusRef}
          />
        </Suspense>
      )}
    </div>
  );
}
