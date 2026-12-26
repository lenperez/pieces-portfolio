export interface ProjectImage {
  src: string;
  title: string;
}

export interface EnlargedImageSelection {
  image: string;
  title: string;
}

export interface PortfolioStep extends EnlargedImageSelection {
  kind: string;
  text: string;
  images?: ProjectImage[];
}

export interface Project {
  id: string;
  name: string;
  client: string;
  steps: PortfolioStep[];
  banner?: string;
  hidden?: boolean;
}

export type ProjectCategory = "UX" | "UI";
export interface DisplayProject extends Project {
  number: string;
  group: ProjectCategory;
}

export interface NavigationGroup {
  label: "Case Studies" | "UX/UI Design";
  items: DisplayProject[];
}
