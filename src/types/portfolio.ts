export type ProjectVisibility = "public" | "private";

export interface ProjectScreen {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  isSplashPlaceholder?: boolean;
}

export interface FeaturedProject {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  roleLabel: string;
  visibility: ProjectVisibility;
  liveUrl?: string;
  summary: string;
  tags: string[];
  heroImage: ProjectScreen;
  gallery: ProjectScreen[];
  caseStudy: {
    problem: string;
    whatWasBuilt: string[];
    myContribution: string;
    contributionNote?: string;
    stack: string[];
    stackNote?: string;
    outcome: string;
  };
}

export interface PersonalProject {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  year: string;
  liveUrl: string;
  image: ProjectScreen;
  tags: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  span: "wide" | "standard";
  items: string[];
}

export interface ExperienceItem {
  id: string;
  type: "work" | "education";
  role: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
}
