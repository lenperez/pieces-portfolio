import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { createFileRoute } from "@tanstack/react-router";
import { ThemeToggle } from "@/components/ThemeToggle";
import { BarChart3, ChevronDown, ExternalLink, Layers, Lightbulb, Maximize2, Menu, Users, X } from "lucide-react";
import logo from "@/assets/favicon-light.svg.asset.json";
import analyticsImage from "@/assets/work/pp-analytics-upload.png.asset.json";
import resume from "@/assets/resume.pdf.asset.json";
import graingerComplete from "@/assets/work/gr-hifi-complete.png.asset.json";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/ContactForm";
import { useParallax } from "@/hooks/use-parallax";
import grAdvancedImage from "@/assets/work/gr-advanced.png";
import grBasicImage from "@/assets/work/gr-basic.png";
import grExtrapolationCleanImage from "@/assets/work/gr-extrapolation-clean.png";
import grHeuristicCleanImage from "@/assets/work/gr-heuristic-clean.png";
import grSynopsisImage from "@/assets/work/gr-synopsis.png";
import pgCommunityImage from "@/assets/work/pg-community.png";
import pgSpecdocsUploadImage from "@/assets/work/pg-specdocs-upload.png";
import pgStyleguideUploadImage from "@/assets/work/pg-styleguide-upload.png";
import pgSynopsisUploadImage from "@/assets/work/pg-synopsis-upload.png";
import pgWidgetsImage from "@/assets/work/pg-widgets.png";
import ppCompetitiveImage from "@/assets/work/pp-competitive.png";
import ppHeatmapImage from "@/assets/work/pp-heatmap.png";
import ppHeuristicImage from "@/assets/work/pp-heuristic.png";
import ppHifiImage from "@/assets/work/pp-hifi.png";
import ppLofiImage from "@/assets/work/pp-lofi.png";
import ppPersonasImage from "@/assets/work/pp-personas.png";
import ppStorymapImage from "@/assets/work/pp-storymap.png";
import ppTimelineImage from "@/assets/work/pp-timeline.png";
import ppUserflowImage from "@/assets/work/pp-userflow.png";
import ppWhiteboardImage from "@/assets/work/pp-whiteboard.png";
import uiGrSynopsisImage from "@/assets/work/ui-gr-synopsis.png";
import uiMdDesignUploadImage from "@/assets/work/ui-md-design-upload.png";
import uiMdSynopsisUploadImage from "@/assets/work/ui-md-synopsis-upload.png";
import uiMdWireframeUploadImage from "@/assets/work/ui-md-wireframe-upload.png";
import uiPpPaintImage from "@/assets/work/ui-pp-paint.png";
import uiPpSynopsisImage from "@/assets/work/ui-pp-synopsis.png";

const EnlargedImage = lazy(() =>
  import("@/components/EnlargedImage").then((module) => ({ default: module.EnlargedImage })),
);

const aboutPhotos = Object.values(
  import.meta.glob<{ url: string }>("@/assets/about/*.asset.json", { eager: true, import: "default" }),
);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pieces — A collection of work from Len Perez" },
      { name: "description", content: "UX case studies by Len Perez: an eProcurement purchasing platform, Grainger benefit management, and the Press Ganey style guide." },
      { property: "og:title", content: "Pieces — Len Perez, UX Design" },
      { property: "og:description", content: "UX case studies: purchasing platform, Grainger, Press Ganey." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preload", as: "image", href: uiPpSynopsisImage, fetchpriority: "high" },
    ],
  }),
  component: Index,
});


type Step = { kind: string; title: string; text: string; image: string; images?: { src: string; title: string }[] };
type Project = { id: string; name: string; client: string; steps: Step[]; banner?: string; hidden?: boolean };

const projects: Project[] = [
  {
    id: "purchasing",
    name: "Purchasing Platform",
    client: "eProcurement redesign",
    steps: [
      { kind: "Synopsis", title: "Complete Site Redesign", image: uiPpSynopsisImage, text: "Completely redesigned an eCommerce site into a mobile-friendly, responsive & adaptive experience that allowed for quick scanning of relevant information." },
      { kind: "Synopsis", title: "Timeline Development", image: ppTimelineImage, text: "Redesigning a complete eProcurement platform from search & browse through to checkout — starting with timing, resources, KPIs and strategic goals." },
      { kind: "Process", title: "Heuristic", image: ppHeuristicImage, text: "Understanding the current site's pain-points and technical challenges to set the right approach for interaction design, page structure, content and hierarchy." },
      { kind: "Process", title: "Competitive / Comparative Analysis", image: ppCompetitiveImage, text: "Gathering insights from market competitors and like-minded establishments to glean best practices and proof-in-practice methodologies." },
      { kind: "Process", title: "Persona Development", image: ppPersonasImage, text: "Understanding the user base and the needs of different groups — ever-changing descriptors that ground interaction and layout decisions." },
      { kind: "Process", title: "Storymapping", image: ppStorymapImage, text: "Streamlined user-flows indicating which back-end components link into each page and step of the process." },
      { kind: "Process", title: "Heat Mapping", image: ppHeatmapImage, text: "Insights into how users navigated the current structure — what was used most and what felt necessary to get through the site." },
      { kind: "Process", title: "Analytics", image: analyticsImage.url, text: "Diving into the numbers: which screen sizes were used most, bounce rates, where users dropped off, and purchasing habits to aid marketing." },
      { kind: "Process", title: "User Flow", image: ppUserflowImage, text: "User flows show where the challenges were and where processes could be streamlined for the quickest, simplest route to conversion." },
      { kind: "Process", title: "Whiteboarding", image: ppWhiteboardImage, text: "Heavy sketching on whiteboards to quickly facilitate ideas and iterate on interactions as a group, discussing design decisions together." },
      { kind: "Design", title: "Lo-Fidelity Wireframing / Prototyping", image: ppLofiImage, text: "Lo-fi wireframes and prototypes clarified page structure and interactions, letting the team feel the flow and hammer out limitations not seen earlier." },
      { kind: "Design", title: "Paint Selection Tool", image: uiPpPaintImage, text: "Designed a more intuitive interface for their Paint Selection overlay that was more interactive, and allowed a user in real-time to see what colors matched and complemented each other." },
      { kind: "Design", title: "High-Fidelity Comps", image: ppHifiImage, text: "Using the established style guide, high-fidelity comps show how the site will look and behave across platforms and screen sizes." },
    ],
  },
  {
    id: "grainger",
    name: "Grainger",
    client: "Benefit management tool",
    steps: [
      { kind: "Synopsis", title: "Scaling a channel", image: grSynopsisImage, text: "Grainger acquired a proprietary benefit management tool built for one channel, and needed it to scale across all of the company's offerings." },
      { kind: "Process", title: "Heuristic", image: grHeuristicCleanImage, text: "A thorough understanding of the system's components and the purpose each served in completing the process." },
      { kind: "Process", title: "Extrapolation & Simplification", image: grExtrapolationCleanImage, text: "Whiteboarding to restructure components so they were interchangeable, while simplifying how information is entered and retrieved." },
      { kind: "Design", title: "Basic Wireframes", image: grBasicImage, text: "Wireframes were created and iterated so simple interactions could be tested and vetted with the team and stakeholders, covering every scenario." },
      { kind: "Design", title: "Advanced Wireframes", image: grAdvancedImage, text: "Once basic structure and functionality were agreed upon, more detailed wireframes were created with annotations and variants." },
      { kind: "Design", title: "High-Fidelity Comps", image: graingerComplete.url, text: "Hi-fi comps gave real-world views of visual hierarchy, making sure all information was presented as clearly as possible." },
    ],
  },
  {
    id: "press-ganey",
    name: "Press Ganey",
    client: "Dashboard & Community Suite",
    banner: "03 – UI • Dashboard & Community Suite",
    steps: [
      { kind: "Synopsis", title: "Second-gen suite", image: pgSynopsisUploadImage, text: "A style guide and specification document for a second-generation user dashboard and medical community web suite." },
      { kind: "Design", title: "Style Guide", image: pgStyleguideUploadImage, text: "Extending the corporate guide with a secondary palette, plus a grid system built with UXAs for every component." },
      { kind: "Design", title: "Spec Docs", image: pgSpecdocsUploadImage, text: "Look and feel for the widget creator, dashboard, widgets and web pages, working with UXAs and development." },
      { kind: "Design", title: "Dashboard Widgets", image: pgWidgetsImage, text: "Distinctive, crisp and clear — dense information made understandable in quick bites." },
      { kind: "Design", title: "Community Web Pages", image: pgCommunityImage, text: "A more traditional layout, flexible enough to scale across many components and scenarios." },
    ],
  },
];

const uiProjects: Project[] = [
  {
    id: "ui-purchasing",
    name: "Purchasing Platform",
    client: "Complete site redesign",
    steps: [],
  },
  {
    id: "ui-grainger",
    hidden: true,
    name: "Grainger",
    client: "Apps, eCommerce & portals",
    steps: [
      { kind: "Synopsis", title: "Many screens, many products", image: uiGrSynopsisImage, text: "At Grainger, I worked on a variety of different projects across a myriad of screen sizes and applications. We launched the iPhone app, iPad app, a redesign of the eCommerce site, a Benefits Management portal, as well as a Selection Guide template." },
    ],
  },
  {
    id: "ui-medtronic",
    name: "Medtronic",
    client: "Insulin pump instructional app",
    steps: [
      { kind: "Synopsis", title: "Instructional DVD redesign", image: uiMdSynopsisUploadImage, text: "We were tasked with redesigning the Medtronic Insulin Pump instructional DVD that was given to all patients receiving the updated Paradigm Insulin Pump." },
      { kind: "Process", title: "Wireframe & User Flow", image: uiMdWireframeUploadImage, text: "Working with IAs, we created a basic site structure that closely followed the existing app, while allowing for a new interactive \"timeline\" at the bottom, to allow advanced users to freely navigate." },
      { kind: "Design", title: "Flash-Based, Interactive Application", image: uiMdDesignUploadImage, text: "After going through rounds of ideation, we settled on a more basic gray theme that allowed the Pump itself to be the highlight of each page." },
    ],
  },
];

const comingSoon = ["CDK Global (Customer Details)", "CDK Global (Messaging)"];
const groups = [
  { label: "Case Studies", items: projects.filter((p) => p.id !== "press-ganey") },
  { label: "UX/UI Design", items: [uiProjects[0], ...projects.filter((p) => p.id === "press-ganey"), ...uiProjects.slice(1)].filter((p): p is Project => p !== undefined && !p.hidden && p.steps.length > 0) },
];
const projectNumbers: Record<string, string> = { purchasing: "01", grainger: "02", "press-ganey": "03", "ui-medtronic": "04" };
export const allProjects = groups
  .flatMap((g) => g.items.map((p) => ({ ...p, number: projectNumbers[p.id], group: g.label === "UX/UI Design" ? "UI" : "UX" })))
  .sort((a, b) => {
    const order = ["purchasing", "grainger", "ui-press-ganey", "ui-purchasing", "press-ganey", "ui-grainger", "ui-medtronic"];
    return order.indexOf(a.id) - order.indexOf(b.id);
  });

function Index() {
  const headerRef = useRef<HTMLElement>(null);
  useParallax();
  const [zoom, setZoom] = useState<Step | null>(null);
  const [hasOpenedImage, setHasOpenedImage] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [aboutPhoto, setAboutPhoto] = useState<string | null>(null);
  const hoverTimer = useRef<number | null>(null);
  function openDropdownNow(label: string) {
    if (hoverTimer.current !== null) {
      window.clearTimeout(hoverTimer.current);
      hoverTimer.current = null;
    }
    setOpenDropdown(label);
  }
  function closeDropdownSoon() {
    if (hoverTimer.current !== null) window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setOpenDropdown(null), 150);
  }
  useEffect(
    () => () => {
      if (hoverTimer.current !== null) window.clearTimeout(hoverTimer.current);
    },
    [],
  );
  const mobileMenuRef = useRef<HTMLButtonElement>(null);
  const zoomReturnFocusRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    setAboutPhoto(aboutPhotos[Math.floor(Math.random() * aboutPhotos.length)]?.url ?? null);
  }, []);
  function openZoom(s: Step) {
    zoomReturnFocusRef.current = document.activeElement as HTMLElement | null;
    setHasOpenedImage(true);
    setZoom(s);
  }
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenu(false); mobileMenuRef.current?.focus(); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);
  useEffect(() => {
    if (!openDropdown) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!(e.target as HTMLElement).closest("[data-dropdown]")) setOpenDropdown(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        const trigger = document.querySelector<HTMLButtonElement>(`[data-dropdown="${openDropdown}"] > button`);
        trigger?.focus();
        setOpenDropdown(null);
      }
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [openDropdown]);
  function navigateFromMobileMenu(event: React.MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault();
    flushSync(() => { setMenu(false); setOpenDropdown(null); });
    const header = headerRef.current;
    const project = document.getElementById(id);
    if (!header || !project) return;
    header.parentElement?.style.setProperty("--header-height", `${header.getBoundingClientRect().height}px`);
    window.history.pushState(null, "", `#${id}`);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        window.scrollTo({
          top: window.scrollY + project.getBoundingClientRect().top - header.getBoundingClientRect().height,
          behavior: "instant",
        });
        const heading = project.querySelector<HTMLElement>("h2");
        heading?.focus({ preventScroll: true });
      });
    });
  }
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const updateHeight = () => {
      header.parentElement?.style.setProperty("--header-height", `${header.getBoundingClientRect().height}px`);
    };
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 4);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div id="top" className="min-h-screen bg-background text-foreground font-sans">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-primary focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-primary-foreground">Skip to main content</a>
      <header ref={headerRef} className={`fade-rise sticky top-0 z-30 border-t-4 border-primary bg-background/90 backdrop-blur transition-shadow duration-300 ${scrolled ? "shadow-lg" : ""}`}>
        <nav aria-label="Main navigation" className="mx-auto flex max-w-6xl items-center justify-between px-3 py-4 min-[375px]:px-6">
          <a href="#top" aria-label="Len Perez — back to top" className="flex shrink-0 items-center gap-2 min-[375px]:gap-3"><span aria-hidden="true" className="block h-8 w-8 min-[375px]:h-9 min-[375px]:w-9 bg-primary mask-size-contain mask-center mask-no-repeat" style={{ maskImage: `url(${logo.url})` }} /><span className="text-xs min-[375px]:text-sm font-semibold uppercase tracking-widest text-primary-text">Len Perez</span></a>
          <div className="hidden items-center gap-6 text-xs font-semibold uppercase tracking-widest text-muted-foreground sm:flex">
            {groups.map((g) => (
              <div
                key={g.label}
                data-dropdown={g.label}
                className="group relative"
                onMouseEnter={() => openDropdownNow(g.label)}
                onMouseLeave={closeDropdownSoon}
                onFocus={() => openDropdownNow(g.label)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) closeDropdownSoon();
                }}
              >
                <Button variant="ghost"
                  type="button"
                  aria-controls={`navigation-${g.label === "Case Studies" ? "case-studies" : "design"}`}
                  aria-expanded={openDropdown === g.label}
                  onClick={() => setOpenDropdown(openDropdown === g.label ? null : g.label)}
                  className={`min-h-11 h-auto px-0 text-xs font-semibold hover:bg-transparent flex items-center gap-1 py-2 uppercase tracking-widest transition-colors ${g.label === "UX/UI Design" ? "hover:text-ui-title-text" : "hover:text-primary-text"} ${openDropdown === g.label ? (g.label === "UX/UI Design" ? "text-ui-title-text" : "text-primary-text") : ""}`}
                >
                  {g.label} <ChevronDown aria-hidden="true" className={`h-3.5 w-3.5 transition-transform ${openDropdown === g.label ? "rotate-180" : ""}`} />
                </Button>
                <div id={`navigation-${g.label === "Case Studies" ? "case-studies" : "design"}`} className={`absolute top-full min-w-56 border-t-2 border-primary bg-background shadow-lg transition-opacity ${openDropdown === g.label ? "visible opacity-100" : "invisible opacity-0"} ${g.label === "UX/UI Design" ? "left-0" : "right-0"}`}>
                  {g.items.map((p) => (
                    <a key={p.id} href={`#${p.id}`} onClick={(event) => navigateFromMobileMenu(event, p.id)} className={`block border-b border-border px-5 py-3 text-foreground transition-colors ${g.label === "UX/UI Design" ? "hover:bg-ui-title hover:text-ui-title-foreground" : "hover:bg-primary hover:text-primary-foreground"}`}>{p.name}</a>
                  ))}
                  {g.label === "Case Studies" && comingSoon.map((name) => (
                    <span key={name} aria-disabled="true" className="block cursor-not-allowed border-b border-border px-5 py-3 text-muted-foreground opacity-60">{name.includes("(Customer Details)") ? <>{name.replace(" (Customer Details)", "")}<br />(Customer Details)</> : name}</span>
                  ))}
                </div>
              </div>
            ))}
            <a href="#about" onClick={(event) => navigateFromMobileMenu(event, "about")} className="flex min-h-11 items-center text-primary-text">About</a>
            <a href="#contact" onClick={(event) => navigateFromMobileMenu(event, "contact")} className="flex min-h-11 items-center text-primary-text">Contact</a>
            <Button asChild variant="outline" size="sm" className="group min-h-11 uppercase tracking-widest text-primary-text">
              <a href={resume.url} target="_blank" rel="noopener noreferrer" aria-label="Résumé (opens in a new window)">Résumé<ExternalLink aria-hidden="true" className="-ml-2 !h-3.5 !w-0 opacity-0 transition-all duration-200 group-hover:ml-0 group-hover:!w-3.5 group-hover:opacity-100 group-focus-visible:ml-0 group-focus-visible:!w-3.5 group-focus-visible:opacity-100" /></a>
            </Button>
            <ThemeToggle className="-my-2" />
          </div>
          <div className="flex items-center gap-1 sm:hidden">
          <Button asChild variant="outline" size="sm" className="mr-2 min-h-11 text-primary-text">
            <a href={resume.url} target="_blank" rel="noopener noreferrer" aria-label="Résumé (opens in a new window)">Résumé</a>
          </Button>
          <ThemeToggle />
          <Button variant="ghost" ref={mobileMenuRef} type="button" aria-controls="mobile-navigation" onClick={() => setMenu(!menu)} aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} className="-mr-2 flex min-h-11 min-w-11 items-center justify-center p-2 text-primary-text sm:hidden">
            {menu ? <X aria-hidden="true" className="h-6 w-6" /> : <Menu aria-hidden="true" className="h-6 w-6" />}
          </Button>
          </div>
        </nav>
        {menu && (
          <div id="mobile-navigation" className="max-h-[80svh] overflow-auto border-t border-border bg-background shadow-lg sm:hidden">
            {groups.map((g) => (
              <div key={g.label}>
                <div className="border-b border-border px-6 pb-2 pt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">{g.label}</div>
                {g.items.map((p) => (
                  <a key={p.id} href={`#${p.id}`} onClick={(event) => navigateFromMobileMenu(event, p.id)} className={`block border-b border-border px-6 py-4 text-sm font-semibold uppercase tracking-widest text-foreground ${g.label === "UX/UI Design" ? "hover:bg-ui-title hover:text-ui-title-foreground" : "hover:bg-primary hover:text-primary-foreground"}`}>{p.name}</a>
                ))}
                {g.label === "Case Studies" && comingSoon.map((name) => (
                  <span key={name} aria-disabled="true" className="block cursor-not-allowed border-b border-border px-6 py-4 text-sm font-semibold uppercase tracking-widest text-muted-foreground opacity-60">{name}</span>
                ))}
              </div>
            ))}
            <a href="#about" onClick={(event) => navigateFromMobileMenu(event, "about")} className="block px-6 py-4 text-xs min-[375px]:text-sm font-semibold uppercase tracking-widest text-primary-text hover:bg-primary hover:text-primary-foreground">About</a>
            <a href="#contact" onClick={(event) => navigateFromMobileMenu(event, "contact")} className="block px-6 py-4 text-xs min-[375px]:text-sm font-semibold uppercase tracking-widest text-primary-text hover:bg-primary hover:text-primary-foreground">Contact</a>
          </div>
        )}
      </header>

      <main id="main" tabIndex={-1} className="focus:outline-none">
      <section className="mx-auto flex min-h-[calc(100svh-var(--header-height,76px))] max-w-6xl flex-col justify-end px-6 pb-20">
        <h1 data-parallax="-1" data-parallax-hero="" data-parallax-fade="header" className="fade-in font-display text-[22vw] font-extralight leading-[0.8] tracking-[-0.06em] md:text-[14rem]" onAnimationEnd={(e) => { e.currentTarget.classList.remove("fade-in"); window.dispatchEvent(new Event("scroll")); }}>PIECES</h1>
        <div data-parallax="-0.6" data-parallax-hero="" data-parallax-fade="0.3">
          <p className="fade-rise mt-6 pl-2 text-xs uppercase tracking-[0.3em] text-muted-foreground sm:pl-5">
            A collection of work from <span className="block font-bold text-primary-text sm:inline">Len Perez</span>
          </p>
        </div>
        <div data-parallax="-0.25" data-parallax-hero="" data-parallax-fade="0.5">
          <p className="fade-rise mt-10 max-w-xl pl-2 text-lg font-light text-muted-foreground sm:pl-5" style={{ animationDelay: "1.15s" }}>
            Some of the projects I've been a part of, spanning: user research, product / ux / ui design, analytics, delivering high-fidelity product experiences.
          </p>
        </div>
      </section>

      {allProjects.map((p) => (
        <section key={p.id} id={p.id} className="scroll-mt-[var(--header-height,72px)]">
          <div className={`sticky top-[var(--header-height,72px)] z-20 ${p.group === "UI" ? "bg-ui-title text-ui-title-foreground" : "bg-primary text-primary-foreground"}`}>
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-6 py-3">
              <h2 tabIndex={-1} className="scroll-mt-[calc(var(--header-height,72px)+16px)] font-display text-xl font-light uppercase tracking-tight md:text-2xl">{p.name}</h2>
              <span className="font-display text-[11px] font-bold uppercase tracking-[0.18em]">{p.banner ?? `${p.number} — ${p.group} · ${p.client}`}</span>
            </div>
          </div>
          <div className="mx-auto max-w-6xl px-6 pb-12">
            <div className="pt-8 space-y-12">
              {p.steps.map((s, i) => (
                <article key={s.title} data-fade-scroll="" className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
                  <div className={`space-y-6 md:col-span-4 ${i % 2 ? "md:order-2" : ""}`}>
                    {(s.images ?? [{ src: s.image, title: s.title }]).map((image) => (
                    <Button
                      key={image.src}
                      type="button"
                      variant="ghost"
                      onClick={() => openZoom({ ...s, image: image.src, title: image.title })}
                      className="group relative mx-auto flex h-60 w-fit max-w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-none p-0 hover:bg-transparent"
                      aria-label={`Enlarge ${image.title}`}
                    >
                      <img src={image.src} alt={`${p.name} — ${image.title}`} decoding="async" loading={p.id === "purchasing" && i === 0 ? "eager" : "lazy"} fetchPriority={p.id === "purchasing" && i === 0 ? "high" : "auto"} className="h-full w-auto max-w-full object-contain" />
                      <span className="absolute inset-0 flex items-center justify-center bg-primary/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                        <span className="flex items-center gap-2 border border-primary-foreground px-4 py-2 text-xs font-semibold uppercase tracking-widest text-primary-foreground">
                          <Maximize2 aria-hidden="true" className="h-4 w-4" /> Enlarge
                        </span>
                      </span>
                    </Button>
                    ))}
                  </div>
                  <div className="order-first border-t border-border pt-5 md:order-none md:col-span-8">
                    <div className="label">{String(i + 1).padStart(2, "0")} · {s.kind}</div>
                    <h3 className="mt-2 font-display text-2xl font-light tracking-tight md:text-3xl">{s.title}</h3>
                    <p className="mt-4 leading-relaxed text-muted-foreground">{s.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section id="about" aria-labelledby="about-heading" className="flex min-h-[calc(100svh-var(--header-height,72px))] scroll-mt-[var(--header-height,72px)] items-center border-t border-border py-16">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-6 sm:gap-y-4 md:gap-x-10">
            <div className="h-32 w-24 shrink-0 overflow-hidden rounded-md bg-muted shadow-md sm:row-span-2 md:h-48 md:w-36">
              {aboutPhoto && <img src={aboutPhoto} alt="Len Perez as a kid, school photo" decoding="async" className="h-full w-full object-cover" />}
            </div>
            <h2 tabIndex={-1} id="about-heading" className="-mb-[0.18em] min-w-0 self-end font-display text-5xl font-extralight leading-none md:text-8xl">About me...</h2>
            <h3 className="col-span-2 font-display text-2xl font-light leading-tight sm:col-span-1 sm:col-start-2 sm:self-start md:text-4xl">Designing human-centered experiences to make lives easier.</h3>
          </div>
          <div className="mt-8 grid gap-12 lg:grid-cols-2">
            <div>
              <p className="text-lg leading-relaxed text-muted-foreground">I'm a UX designer with a process-first approach — every decision is grounded in research, validated through data, and refined through collaboration.</p>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">From redesigning enterprise eProcurement platforms to building style guides for medical community dashboards, I thrive where complexity meets clarity.</p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              {[
                { title: "User Research", text: "Persona development, heat mapping, user flows", icon: Users },
                { title: "UX Strategy", text: "Heuristic analysis, storymapping, competitive research", icon: Layers },
                { title: "Design", text: "Lo-fi wireframes, hi-fi comps, style guides", icon: Lightbulb },
                { title: "Analytics", text: "Data-driven decisions, bounce rate analysis, screen sizing", icon: BarChart3 },
              ].map(({ title, text, icon: Icon }) => (
                <div key={title} className="border-t border-border pt-5">
                  <Icon aria-hidden="true" className="h-7 w-7 text-primary-text" />
                  <h3 className="mt-4 font-display text-xl font-semibold">{title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      </main>

      <footer id="contact" className="flex min-h-[calc(100svh-4.25rem)] scroll-mt-[var(--header-height,72px)] items-center bg-primary py-16 text-primary-foreground">
        <div className="mx-auto w-full max-w-6xl px-6">
          <h2 tabIndex={-1} className="font-display text-6xl font-extralight tracking-tight md:text-8xl">Contact</h2>
          <div className="mt-12 grid gap-12 md:grid-cols-12">
            <div className="space-y-8 md:col-span-4">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.18em]">Email</div>
                <a href="mailto:me@lenperez.com" className="mt-2 block text-2xl font-light hover:underline">me@lenperez.com</a>
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.18em]">Phone</div>
                <a href="tel:7739916149" className="mt-2 block text-2xl font-light hover:underline">773.991.6149</a>
              </div>
            </div>
            <div className="md:col-span-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </footer>

      {hasOpenedImage && (
        <Suspense fallback={null}>
          <EnlargedImage image={zoom} onClose={() => setZoom(null)} returnFocus={zoomReturnFocusRef} />
        </Suspense>
      )}
    </div>
  );
}
