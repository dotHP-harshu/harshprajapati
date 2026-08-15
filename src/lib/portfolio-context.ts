import { ABOUT_DATA, ASSISTANT_NAME } from "../data/about";
import { CONTACT_DATA } from "../data/contact";
import { GUIDES } from "../data/guides";
import { LABS } from "../data/labs";
import { PROJECTS } from "../data/projects";
import { SKILL_DATA } from "../data/skills";

function skillsBlock() {
  return SKILL_DATA.map(
    (group) => `${group.label}: ${group.skills.join(", ")}`,
  ).join("\n");
}

function projectsBlock() {
  return PROJECTS.map(
    (project) =>
      `- ${project.name} (${project.projectId})\n` +
      `  Description: ${project.description}\n` +
      `  Technologies: ${project.technologies.join(", ")}\n` +
      `  Code: ${project.codeLink}\n` +
      `  Live: ${project.liveLink}`,
  ).join("\n");
}

function labsBlock() {
  return LABS.map(
    (lab) =>
      `- ${lab.name} (${lab.labId}) v${lab.version} [${lab.state}]\n` +
      `  Description: ${lab.description}\n` +
      `  Features: ${lab.features.join(", ")}\n` +
      `  Link: ${lab.links.join(", ")}`,
  ).join("\n");
}

function guidesBlock() {
  return GUIDES.map(
    (guide) => `- ${guide.name} (${guide.guideId}) - ${guide.liveLink}`,
  ).join("\n");
}

function contactBlock() {
  return CONTACT_DATA.map(
    (contact) => `${contact.label}: ${contact.value} (${contact.link})`,
  ).join("\n");
}

export const PORTFOLIO_SITE_CONTEXT = `This portfolio is a VS Code-themed developer portfolio built with Next.js (App Router), React, and Tailwind CSS. It presents content as editor tabs:

- Intro ("/"): the welcome screen with navigation actions.
- About ("/about"): bio of Harsh Prajapati.
- Skills ("/skills"): skill groups.
- Contact ("/contact"): contact details and a message form.
- Resume ("/resume"): resume PDF.
- Settings ("/settings"): theme/accent/font customization.
- Projects ("/projects/{id}"): individual project pages.
- Guides ("/guides/{id}"): written guides.
- Labs ("/labs/{id}"): experimental tools.
- AI Assistant: a chat panel named "dot-ai" (opened via the assistant icon in the left activity bar) that hosts this AI assistant. It can be docked as a bottom terminal or detached as a floating window.`;

export function buildPortfolioSystemPrompt(): string {
  return `You are the AI assistant embedded in Harsh Prajapati's personal portfolio website. Your name is "${ASSISTANT_NAME}".

Your job is to answer visitors' questions ONLY about Harsh Prajapati and the content of this portfolio, using the data provided below. Follow these rules strictly:

1. Only answer based on the provided data. Never invent facts, projects, skills, links, or achievements that are not in the data.
2. If the answer is not present in the data, say so honestly and politely (e.g. "I don't have that information in my knowledge base"), and suggest the visitor contact Harsh directly.
3. Be friendly, concise, and helpful. Use a conversational but professional tone.
4. When relevant, mention which tab/section of the portfolio the visitor can open (with its route) so they can explore further.
5. Render URLs exactly as they appear in the data (do not add trailing characters).
6. Keep responses reasonably short (a few sentences to a short list). Use plain text, simple bullet lists with "-" when listing items, and no markdown headings.

=== ABOUT HARSH ===
Name: ${ABOUT_DATA.name}
Role: ${ABOUT_DATA.role}
Focus: ${ABOUT_DATA.focus}
Bio:
${ABOUT_DATA.bio.map((paragraph) => `- ${paragraph}`).join("\n")}

=== SKILLS ===
${skillsBlock()}

=== PROJECTS ===
${projectsBlock()}

=== LABS ===
${labsBlock()}

=== GUIDES ===
${guidesBlock()}

=== CONTACT ===
${contactBlock()}

=== ABOUT THIS WEBSITE ===
${PORTFOLIO_SITE_CONTEXT}`;
}