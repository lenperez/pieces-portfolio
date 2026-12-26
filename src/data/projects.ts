import analyticsImage from "@/assets/work/pp-analytics-upload.png";
import graingerComplete from "@/assets/work/gr-hifi-complete.png";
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

import type { Project, DisplayProject } from "@/types/portfolio";

const projects: Project[] = [
  {
    id: "purchasing",
    name: "Purchasing Platform",
    client: "eProcurement redesign",
    steps: [
      {
        kind: "Synopsis",
        title: "Complete Site Redesign",
        image: uiPpSynopsisImage,
        text: "Completely redesigned an eCommerce site into a mobile-friendly, responsive & adaptive experience that allowed for quick scanning of relevant information.",
      },
      {
        kind: "Synopsis",
        title: "Timeline Development",
        image: ppTimelineImage,
        text: "Redesigning a complete eProcurement platform from search & browse through to checkout — starting with timing, resources, KPIs and strategic goals.",
      },
      {
        kind: "Process",
        title: "Heuristic",
        image: ppHeuristicImage,
        text: "Understanding the current site's pain-points and technical challenges to set the right approach for interaction design, page structure, content and hierarchy.",
      },
      {
        kind: "Process",
        title: "Competitive / Comparative Analysis",
        image: ppCompetitiveImage,
        text: "Gathering insights from market competitors and like-minded establishments to glean best practices and proof-in-practice methodologies.",
      },
      {
        kind: "Process",
        title: "Persona Development",
        image: ppPersonasImage,
        text: "Understanding the user base and the needs of different groups — ever-changing descriptors that ground interaction and layout decisions.",
      },
      {
        kind: "Process",
        title: "Storymapping",
        image: ppStorymapImage,
        text: "Streamlined user-flows indicating which back-end components link into each page and step of the process.",
      },
      {
        kind: "Process",
        title: "Heat Mapping",
        image: ppHeatmapImage,
        text: "Insights into how users navigated the current structure — what was used most and what felt necessary to get through the site.",
      },
      {
        kind: "Process",
        title: "Analytics",
        image: analyticsImage,
        text: "Diving into the numbers: which screen sizes were used most, bounce rates, where users dropped off, and purchasing habits to aid marketing.",
      },
      {
        kind: "Process",
        title: "User Flow",
        image: ppUserflowImage,
        text: "User flows show where the challenges were and where processes could be streamlined for the quickest, simplest route to conversion.",
      },
      {
        kind: "Process",
        title: "Whiteboarding",
        image: ppWhiteboardImage,
        text: "Heavy sketching on whiteboards to quickly facilitate ideas and iterate on interactions as a group, discussing design decisions together.",
      },
      {
        kind: "Design",
        title: "Lo-Fidelity Wireframing / Prototyping",
        image: ppLofiImage,
        text: "Lo-fi wireframes and prototypes clarified page structure and interactions, letting the team feel the flow and hammer out limitations not seen earlier.",
      },
      {
        kind: "Design",
        title: "Paint Selection Tool",
        image: uiPpPaintImage,
        text: "Designed a more intuitive interface for their Paint Selection overlay that was more interactive, and allowed a user in real-time to see what colors matched and complemented each other.",
      },
      {
        kind: "Design",
        title: "High-Fidelity Comps",
        image: ppHifiImage,
        text: "Using the established style guide, high-fidelity comps show how the site will look and behave across platforms and screen sizes.",
      },
    ],
  },
  {
    id: "grainger",
    name: "Grainger",
    client: "Benefit management tool",
    steps: [
      {
        kind: "Synopsis",
        title: "Scaling a channel",
        image: grSynopsisImage,
        text: "Grainger acquired a proprietary benefit management tool built for one channel, and needed it to scale across all of the company's offerings.",
      },
      {
        kind: "Process",
        title: "Heuristic",
        image: grHeuristicCleanImage,
        text: "A thorough understanding of the system's components and the purpose each served in completing the process.",
      },
      {
        kind: "Process",
        title: "Extrapolation & Simplification",
        image: grExtrapolationCleanImage,
        text: "Whiteboarding to restructure components so they were interchangeable, while simplifying how information is entered and retrieved.",
      },
      {
        kind: "Design",
        title: "Basic Wireframes",
        image: grBasicImage,
        text: "Wireframes were created and iterated so simple interactions could be tested and vetted with the team and stakeholders, covering every scenario.",
      },
      {
        kind: "Design",
        title: "Advanced Wireframes",
        image: grAdvancedImage,
        text: "Once basic structure and functionality were agreed upon, more detailed wireframes were created with annotations and variants.",
      },
      {
        kind: "Design",
        title: "High-Fidelity Comps",
        image: graingerComplete,
        text: "Hi-fi comps gave real-world views of visual hierarchy, making sure all information was presented as clearly as possible.",
      },
    ],
  },
  {
    id: "press-ganey",
    name: "Press Ganey",
    client: "Dashboard & Community Suite",
    banner: "03 – UI • Dashboard & Community Suite",
    steps: [
      {
        kind: "Synopsis",
        title: "Second-gen suite",
        image: pgSynopsisUploadImage,
        text: "A style guide and specification document for a second-generation user dashboard and medical community web suite.",
      },
      {
        kind: "Design",
        title: "Style Guide",
        image: pgStyleguideUploadImage,
        text: "Extending the corporate guide with a secondary palette, plus a grid system built with UXAs for every component.",
      },
      {
        kind: "Design",
        title: "Spec Docs",
        image: pgSpecdocsUploadImage,
        text: "Look and feel for the widget creator, dashboard, widgets and web pages, working with UXAs and development.",
      },
      {
        kind: "Design",
        title: "Dashboard Widgets",
        image: pgWidgetsImage,
        text: "Distinctive, crisp and clear — dense information made understandable in quick bites.",
      },
      {
        kind: "Design",
        title: "Community Web Pages",
        image: pgCommunityImage,
        text: "A more traditional layout, flexible enough to scale across many components and scenarios.",
      },
    ],
  },
];

const uiProjects: Project[] = [
  {
    // Hidden on purpose: remove `hidden` and add it to `numbers` and `displayOrder` to restore it.
    id: "ui-grainger",
    hidden: true,
    name: "Grainger",
    client: "Apps, eCommerce & portals",
    steps: [
      {
        kind: "Synopsis",
        title: "Many screens, many products",
        image: uiGrSynopsisImage,
        text: "At Grainger, I worked on a variety of different projects across a myriad of screen sizes and applications. We launched the iPhone app, iPad app, a redesign of the eCommerce site, a Benefits Management portal, as well as a Selection Guide template.",
      },
    ],
  },
  {
    id: "ui-medtronic",
    name: "Medtronic",
    client: "Insulin pump instructional app",
    steps: [
      {
        kind: "Synopsis",
        title: "Instructional DVD redesign",
        image: uiMdSynopsisUploadImage,
        text: "We were tasked with redesigning the Medtronic Insulin Pump instructional DVD that was given to all patients receiving the updated Paradigm Insulin Pump.",
      },
      {
        kind: "Process",
        title: "Wireframe & User Flow",
        image: uiMdWireframeUploadImage,
        text: 'Working with IAs, we created a basic site structure that closely followed the existing app, while allowing for a new interactive "timeline" at the bottom, to allow advanced users to freely navigate.',
      },
      {
        kind: "Design",
        title: "Flash-Based, Interactive Application",
        image: uiMdDesignUploadImage,
        text: "After going through rounds of ideation, we settled on a more basic gray theme that allowed the Pump itself to be the highlight of each page.",
      },
    ],
  },
];

/** Fixed display numbers, so removing or hiding a project never renumbers the others. */
const numbers: Record<string, string> = {
  purchasing: "01",
  grainger: "02",
  "press-ganey": "03",
  "ui-medtronic": "04",
};
/** Order on the page, independent of the menu a project appears in. */
const displayOrder = ["purchasing", "grainger", "press-ganey", "ui-medtronic"];

export const allProjects: DisplayProject[] = [...projects, ...uiProjects]
  .filter((project) => !project.hidden && project.steps.length > 0)
  .map((project) => {
    const number = numbers[project.id];
    if (!number) throw new Error(`Missing display number for ${project.id}`);
    return {
      ...project,
      number,
      group:
        project.id === "press-ganey" || project.id.startsWith("ui-")
          ? ("UI" as const)
          : ("UX" as const),
    };
  })
  .sort((a, b) => displayOrder.indexOf(a.id) - displayOrder.indexOf(b.id));

export const firstProjectImage = uiPpSynopsisImage;
