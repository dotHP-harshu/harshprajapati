import { GUIDES } from "../data/guides";
import { LABS } from "../data/labs";
import { PROJECTS } from "../data/projects";

const tabs = [
  "intro",
  "about",
  "skills",
  "contact",
  "settings",
  "resume",
  ...PROJECTS.map((_, index) => `project${index + 1}`),
  ...GUIDES.map((_, index) => `guide${index + 1}`),
  ...LABS.map((_, index) => `lab${index + 1}`),
] as const;

export type TabType = (typeof tabs)[number];

export interface TabObjectInterface {
  tab: TabType;
  title: string;
  icon: string;
  color: string;
  folder?: string;
}

export interface FolderInterface {
  name: string;
  isOpen?: boolean;
  children: (TabObjectInterface | FolderInterface)[];
}

export interface ProjectDataInterface {
  projectId: string;
  banner: string;
  name: string;
  description: string;
  technologies: string[];
  codeLink: string;
  liveLink: string;
}

export interface LabDataInterface {
  name: string;
  description: string;
  version: string;
  features: string[];
  state: "ready";
  links: string[];
  labId: string;
}

export interface GuideDataInterface {
  guideId: string;
  liveLink: string;
  name: string;
  summary?: string;
  topics?: string[];
}

export interface ExperienceDataInterface {
  role: string;
  company: string;
  start: string;
  end: string;
  summary: string;
  highlights: string[];
}

export interface EducationDataInterface {
  degree: string;
  institution: string;
  year: string;
  details?: string[];
}

export interface FaqDataInterface {
  question: string;
  answer: string;
}

export interface AchievementDataInterface {
  title: string;
  category: "certification" | "award" | "recognition";
  issuer?: string;
  year?: string;
  description?: string;
}
