import { allProjects } from "./projects";
import type { NavigationGroup } from "@/types/portfolio";

export const comingSoon = ["CDK Global (Customer Details)", "CDK Global (Messaging)"];
export const groups: NavigationGroup[] = [
  { label: "Case Studies", items: allProjects.filter((project) => project.group === "UX") },
  { label: "UX/UI Design", items: allProjects.filter((project) => project.group === "UI") },
];

export const navigationPanelId = (label: NavigationGroup["label"]) =>
  `navigation-${label === "Case Studies" ? "case-studies" : "design"}`;
