import type { LabDataInterface } from "../types/types";

export const LABS: LabDataInterface[] = [
  {
    name: "zipScribe",
    description:
      "A tool that collects data from files and generates a single file (text file and markdown). Supports smart code export, large repo handling, and file filtering capabilities.",
    version: "1.0.0",
    features: [
      "Collect data from files in archives",
      "Generate single text and markdown files",
      "Smart Code Export System (txt, md, json formats)",
      "Large Repo Handling with streaming",
      "Ignore System like .gitignore",
      "Search and Filter Engine",
      "Repo Insights Dashboard",
      "Visual Architecture Map",
      "Code Cleaning Mode",
    ],
    state: "ready",
    links: [
      "https://zipscribe.vercel.app",
      // "https://github.com/dotHP-harshu/zipScribe/blob/main/README.md"
    ],
    labId: "lab-001",
  },
];
