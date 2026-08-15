import type { ProjectDataInterface } from "../types/types";

export const PROJECTS: ProjectDataInterface[] = [
  {
    projectId: "P-001",
    banner: "/images/brainio.png",
    name: "Brainio",
    description:
      "An AI-powered personalized online test platform where users can generate quizzes, take tests, receive AI insights, and track their learning progress. Features real-time test evaluation, MongoDB persistence, OAuth authentication, and deployment-ready architecture.",
    technologies: [
      "React",
      "TypeScript",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Passport.js",
      "OpenAI API",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Axios",
    ],
    codeLink: "https://github.com/dotHP-harshu/brainio",
    liveLink: "https://brainio-v1.vercel.app",
  },
  {
    projectId: "P-002",
    banner: "/images/readme-dothp.png",
    name: "Readme-DotHP",
    description:
      "A RAG-based tool that lets developers chat with any public GitHub repo's source code in natural language ",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "AI/LLM Integration",
      "Node.js",
      "GitHub API",
    ],
    codeLink: "https://github.com/dotHP-harshu/readme.hp",
    liveLink: "https://readme-dot-hp.vercel.app/",
  },
  {
    projectId: "P-003",
    banner: "/images/popmart.png",
    name: "Popmart",
    description:
      "A 3-role marketplace (Admin/Seller/Buyer) with a strict order state machine (pending → approved → shipped → delivered), enforcing valid transitions at the controller level ", technologies: [
     "React", "TypeScript", "Tailwind CSS", "Express.js", "MongoDB", "Zustand" 
    ],
    codeLink: "https://github.com/dotHP-harshu/popmart",
    liveLink: "https://popmart-v1.vercel.app/",
  }
];
