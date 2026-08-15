import type { TabObjectInterface, FolderInterface } from "../types/types";
import { GUIDES } from "./guides";
import { LABS } from "./labs";
import { PROJECTS } from "./projects";

export const INTRO_TAB: TabObjectInterface = {
  tab: "intro",
  title: "intro.ts",
  icon: "codicon-file-code",
  color: "var(--syntax-type)",
};

export const SETTINGS_TAB: TabObjectInterface = {
  tab: "settings",
  title: "Settings",
  icon: "codicon-settings-gear",
  color: "var(--vsc-text-dim)",
};

export const RESUME_TAB: TabObjectInterface = {
  tab: "resume",
  title: "resume.pdf",
  icon: "/icons/pdf.png",
  color: "var(--vsc-text-dim)",
};

export const ABOUT_TAB: TabObjectInterface = {
  tab: "about",
  title: "about.md",
  icon: "/icons/markdown.svg",
  color: "var(--syntax-keyword)",
};

export const CONTACT_TAB: TabObjectInterface = {
  tab: "contact",
  title: "contact.sh",
  icon: "/icons/terminal.svg",
  color: "var(--syntax-function)",
};

export const SKILLS_TAB: TabObjectInterface = {
  tab: "skills",
  title: "skills.json",
  icon: "/icons/json.svg",
  color: "var(--syntax-string)",
};

export const CHAT_TAB: TabObjectInterface = {
  tab: "chat",
  title: "assistant.terminal",
  icon: "/icons/terminal.svg",
  color: "var(--syntax-keyword)",
};

export const TABS: TabObjectInterface[] = [
  ABOUT_TAB,
  SKILLS_TAB,
  CONTACT_TAB,
  RESUME_TAB,
  SETTINGS_TAB,
  CHAT_TAB,
];

export const PROJECT_TABS: TabObjectInterface[] = PROJECTS.map((_, index) => ({
  tab: `project${index + 1}` as TabObjectInterface["tab"],
  title: `Project-${index + 1}.ts`,
  icon: "/icons/typescript.svg",
  color: "var(--syntax-type)",
  folder: "projects",
}));

export const GUIDE_TABS: TabObjectInterface[] = GUIDES.map((_, index) => ({
  tab: `guide${index + 1}` as TabObjectInterface["tab"],
  title: `Guide-${index + 1}.web`,
  icon: "/icons/guide.png",
  color: "var(--syntax-type)",
  folder: "guides",
}));

export const LAB_TABS: TabObjectInterface[] = LABS.map((_, index) => ({
  tab: `lab${index + 1}` as TabObjectInterface["tab"],
  title: `Lab-${index + 1}.tool`,
  icon: "/icons/lab.png",
  color: "var(--syntax-type)",
  folder: "labs",
}));

export const EXPLORER_STRUCTURE: (TabObjectInterface | FolderInterface)[] = [
  { name: "projects", children: PROJECT_TABS },
  { name: "guides", children: GUIDE_TABS },
  { name: "labs", children: LAB_TABS },
  ABOUT_TAB,
  SKILLS_TAB,
  RESUME_TAB,
  CONTACT_TAB,
  CHAT_TAB,
];

export const TAB_TO_PATH: Record<TabObjectInterface["tab"], string> = {
  intro: "/",
  about: "/about",
  skills: "/skills",
  contact: "/contact",
  settings: "/settings",
  resume: "/resume",
  chat: "/chat",
  ...Object.fromEntries(
    PROJECTS.map((project, index) => [
      `project${index + 1}`,
      `/projects/${project.projectId}`,
    ]),
  ),
  ...Object.fromEntries(
    GUIDES.map((guide, index) => [
      `guide${index + 1}`,
      `/guides/${guide.guideId}`,
    ]),
  ),
  ...Object.fromEntries(
    LABS.map((lab, index) => [`lab${index + 1}`, `/labs/${lab.labId}`]),
  ),
} as Record<TabObjectInterface["tab"], string>;

const PATH_TO_TAB: Record<string, TabObjectInterface> = Object.fromEntries(
  [INTRO_TAB, ...TABS, ...PROJECT_TABS, ...GUIDE_TABS, ...LAB_TABS].map(
    (tab) => [TAB_TO_PATH[tab.tab], tab],
  ),
);

export function getTabForPath(pathname: string): TabObjectInterface {
  return PATH_TO_TAB[pathname] ?? INTRO_TAB;
}
