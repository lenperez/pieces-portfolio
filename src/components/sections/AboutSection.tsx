import { useEffect, useState } from "react";
import { Users, Layers, Lightbulb, BarChart3 } from "lucide-react";
import { about, aboutPhotos } from "@/data/about";

const icons = { research: Users, strategy: Layers, design: Lightbulb, analytics: BarChart3 };
export function AboutSection() {
  const [aboutPhoto, setAboutPhoto] = useState<string | null>(null);
  useEffect(() => {
    setAboutPhoto(aboutPhotos[Math.floor(Math.random() * aboutPhotos.length)] ?? null);
  }, []);
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="flex min-h-[calc(100svh-var(--header-height,var(--project-header-fallback)))] scroll-mt-[var(--header-height,var(--project-header-fallback))] items-center border-t border-border py-16"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-6 sm:gap-y-4 md:gap-x-10">
          <div className="h-32 w-24 shrink-0 overflow-hidden rounded-md bg-muted shadow-md sm:row-span-2 md:h-48 md:w-36">
            {aboutPhoto && (
              <img
                src={aboutPhoto}
                alt={about.photoAlt}
                decoding="async"
                className="h-full w-full object-cover"
              />
            )}
          </div>
          <h2
            tabIndex={-1}
            id="about-heading"
            className="-mb-[0.18em] min-w-0 self-end font-display text-5xl font-extralight leading-none md:text-8xl"
          >
            {about.title}
          </h2>
          <h3 className="col-span-2 font-display text-2xl font-light leading-tight sm:col-span-1 sm:col-start-2 sm:self-start md:text-4xl">
            {about.subtitle}
          </h3>
        </div>
        <div className="mt-8 grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-lg leading-relaxed text-muted-foreground">{about.paragraphs[0]}</p>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {about.paragraphs[1]}
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            {about.skills.map(({ title, text, icon }) => {
              const Icon = icons[icon];
              return (
                <div key={title} className="border-t border-border pt-5">
                  <Icon aria-hidden="true" className="h-7 w-7 text-primary-text" />
                  <h3 className="mt-4 font-display text-xl font-semibold">{title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
