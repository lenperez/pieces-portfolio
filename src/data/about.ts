import photo0 from "@/assets/about/0_grade.jpg";
import photo1 from "@/assets/about/1st_grade.jpg";
import photo2 from "@/assets/about/2nd_grade.jpg";
import photo3 from "@/assets/about/4th_grade.jpg";
import photo4 from "@/assets/about/5th_grade.jpg";
import photo5 from "@/assets/about/6th_grade.jpg";
import photo6 from "@/assets/about/7th_grade.jpg";

export const aboutPhotos = [photo0, photo1, photo2, photo3, photo4, photo5, photo6];
export const about = {
  title: "About me...",
  photoAlt: "Len Perez as a kid, school photo",
  subtitle: "Designing human-centered experiences to make lives easier.",
  paragraphs: [
    "I'm a UX designer with a process-first approach — every decision is grounded in research, validated through data, and refined through collaboration.",
    "From redesigning enterprise eProcurement platforms to building style guides for medical community dashboards, I thrive where complexity meets clarity.",
  ],
  skills: [
    {
      title: "User Research",
      text: "Persona development, heat mapping, user flows",
      icon: "research",
    },
    {
      title: "UX Strategy",
      text: "Heuristic analysis, storymapping, competitive research",
      icon: "strategy",
    },
    { title: "Design", text: "Lo-fi wireframes, hi-fi comps, style guides", icon: "design" },
    {
      title: "Analytics",
      text: "Data-driven decisions, bounce rate analysis, screen sizing",
      icon: "analytics",
    },
  ] as const,
};
