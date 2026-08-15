import type { GuideDataInterface } from "../types/types";

export const GUIDES: GuideDataInterface[] = [
  {
    liveLink: "https://terminal-customization.vercel.app",
    guideId: "guide-001",
    name: "Terminal Customization",
    summary:
      "A practical guide to customizing your terminal for a modern, efficient developer workflow — covering shell setup, prompts, themes, plugins, and productivity tips.",
    topics: [
      "Shell choice (zsh, fish, etc.) and configuration",
      "Prompt customization (starship, powerlevel10k)",
      "Themes and color schemes",
      "Plugins and productivity aliases",
      "Keeping a fast, minimal setup",
    ],
  },
];
