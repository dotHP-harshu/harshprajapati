"use client";

import Image from "next/image";

import { useRef, useState } from "react";
import CodeEditor, {
  Line,
  Indent,
  Variable,
  Keyword,
  String,
  Tag,
} from "../components/CodeEditor";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import TextPlugin from "gsap/TextPlugin";
import { FaGithub } from "react-icons/fa";
import { IoCodeSlashOutline } from "react-icons/io5";

gsap.registerPlugin(TextPlugin);

interface ProjectTabProps {
  banner: string;
  projectId: string;
  name: string;
  description: string;
  technologies: string[];
  codeLink: string;
  liveLink: string;
}

function ProjectTab({
  banner,
  projectId,
  name,
  description,
  technologies,
  codeLink,
  liveLink,
}: ProjectTabProps) {
  const [isTerminalOpen, setIsTerminalOpen] = useState(true);
  const projectRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!projectRef.current) return;

      const previewSection =
        projectRef.current.querySelector(".preview-section");
      const terminal = projectRef.current.querySelector(".terminal");

      if (!terminal) return;

      gsap.set(terminal, { opacity: 0 });
      gsap.set(previewSection, { opacity: 0, scale: 0.9, y: 20 });

      const showPreview = () => {
        gsap.to(previewSection, {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.4,
          ease: "back.out(1.2)",
        });
      };

      const terminalAnimation = () => {
        const timeline = gsap.timeline({
          defaults: { ease: "power3.out" },
        });

        const terminalHead = terminal.querySelector(".terminal-head");
        const terminalLines = terminal.querySelectorAll(".terminal-line");

        gsap.set(terminalHead, {
          clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)",
        });

        timeline
          .to(terminal, {
            opacity: 1,
            duration: 0.3,
          })
          .to(terminalHead, {
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
            duration: 0.4,
          });

        terminalLines.forEach((line) => {
          const textElements = line.querySelectorAll(".terminal-text");
          const icon = line.querySelector("i");

          timeline.from(
            line,
            {
              opacity: 0,
              y: 5,
              duration: 0.2,
            },
            "-=0.1",
          );

          if (icon) {
            timeline.from(
              icon,
              {
                scale: 0.5,
                opacity: 0,
                duration: 0.2,
              },
              "<",
            );
          }

          textElements.forEach((el) => {
            timeline.from(
              el,
              {
                text: "",
                duration: 0.15,
                ease: "none",
              },
              "-=0.05",
            );
          });
        });
        timeline.call(showPreview);
      };

      const lines = projectRef.current.querySelectorAll(".project-code-lines");
      gsap.fromTo(
        lines,
        {
          opacity: 0,
          y: 5,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.3,
          stagger: 0.05,
          ease: "power2.out",
          onComplete: terminalAnimation,
        },
      );
    },
    { scope: projectRef },
  );

  return (
    <div
      ref={projectRef}
      className="flex-1 flex flex-col h-full overflow-hidden"
    >
      <h1 className="sr-only">Project: {name} - Harsh Prajapati Portfolio</h1>
      <div className="flex-1 flex overflow-hidden">
        <div className="w-1/2 flex flex-col border-r border-vsc-border bg-vsc-editor overflow-hidden">
          <CodeEditor>
            <CodeEditor>
              <Line className="project-code-lines">
                <Keyword>import</Keyword> {"{"} <Variable>Project</Variable>{" "}
                {"}"} <Keyword>from</Keyword> <String>"./types"</String>;
              </Line>

              <Line className="project-code-lines">
                <Keyword>export</Keyword> <Keyword>const</Keyword>{" "}
                <Variable>projectOne</Variable>: <Variable>Project</Variable> ={" "}
                <Tag>&#123;</Tag>
              </Line>

              <Line className="project-code-lines">
                <Indent level={1}>
                  <Variable>id</Variable>: <String>"{projectId}"</String>,
                </Indent>
              </Line>

              <Line className="project-code-lines">
                <Indent level={1}>
                  <Variable>name</Variable>: <String>"{name}"</String>,
                </Indent>
              </Line>

              <Line className="project-code-lines">
                <Indent level={1}>
                  <Variable>status</Variable>: <String>"stable"</String>,
                </Indent>
              </Line>

              <Line className="project-code-lines">
                <Indent level={1}>
                  <Variable>techStack</Variable>: <Tag>[</Tag>
                </Indent>
              </Line>

              <Line className="project-code-lines">
                <Indent level={2}>
                  <div className="flex flex-wrap gap-2 py-1 max-w-100">
                    {technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 bg-white/5 rounded text-syntax-string text-xs border border-white/5 italic"
                      >
                        "{tech}"
                      </span>
                    ))}
                  </div>
                </Indent>
              </Line>

              <Line className="project-code-lines">
                <Indent level={1}>
                  <Tag>]</Tag>,
                </Indent>
              </Line>

              <Line className="project-code-lines">
                <Indent level={1}>
                  <Variable>description</Variable>:{" "}
                  <div className="max-w-80 whitespace-normal ">
                    <String>"{description}"</String>
                  </div>
                  <span className="text-vsc-text-dim self-end">,</span>
                </Indent>
              </Line>

              <Line className="project-code-lines">
                <Indent level={1}>
                  <Tag>&#125;</Tag>,
                </Indent>
              </Line>

              <Line className="project-code-lines">
                <Indent level={1}>
                  <Variable>deploy</Variable>: <Tag>() =&gt; &#123;</Tag>
                </Indent>
              </Line>

              <Line className="project-code-lines">
                <Indent level={2}>
                  <Variable>console</Variable>.<Variable>log</Variable>(
                  <String>"Initializing deployment sequence..."</String>
                  );
                </Indent>
              </Line>

              <Line className="project-code-lines">
                <Indent level={2}>
                  <Keyword>return </Keyword> <String>"{liveLink}"</String>;
                </Indent>
              </Line>

              <Line className="project-code-lines">
                <Indent level={1}>
                  <Tag>&#125;</Tag>
                </Indent>
              </Line>

              <Line className="project-code-lines">
                <Tag>&#125;</Tag>;
              </Line>
            </CodeEditor>
          </CodeEditor>
        </div>

        {/* PREVIEW SECTION  */}
        <div className="w-1/2 flex flex-col bg-surface-container-low preview-section">
          <div className="h-9 bg-vsc-editor border-b border-vsc-border flex items-center px-4 justify-between shrink-0 select-none">
            <div className="flex items-center gap-4">
              <a
                href={liveLink}
                target="_blank"
                className="flex items-center gap-2 bg-vsc-editor border border-vsc-border px-3 py-1 rounded-sm text-[12px] text-vsc-text-dim truncate"
              >
                <i className="codicon codicon-globe text-[14px] text-vsc-text-dim cursor-pointer hover:text-on-surface transition-colors"></i>
                <span className="font-mono">{liveLink}</span>
              </a>
            </div>
            <div className="flex items-center gap-3 pr-4">
              <a href={codeLink} target="_blank">
                <FaGithub className="codicon codicon-link-external text-[14px] text-vsc-text-dim cursor-pointer hover:text-on-surface transition-colors" />
              </a>
            </div>
          </div>
          <div className="flex-1 p-6 h-full flex justify-center items-center overflow-auto custom-scrollbar">
            <div className="w-full h-fit bg-vsc-editor border border-vsc-border relative group rounded-sm shadow-2xl overflow-hidden">
<Image
              src={banner}
              alt={`${name} Banner`}
              width={1901}
              height={911}
              className="w-full h-auto object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-500"
              placeholder="blur"
              blurDataURL="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 225'%3E%3C/svg%3E"
              loading="lazy"
            />
              <div className="absolute inset-0 bg-linear-to-b from-transparent to-black/40 pointer-events-none"></div>
              <div className="absolute inset-0 flex flex-col gap-4 items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 backdrop-blur-[1px]">
                <a
                  href={liveLink}
                  target="_blank"
                  className="bg-primary text-on-surface px-6 py-2.5 rounded-sm font-bold text-[13px] shadow-2xl flex items-center gap-2 active:scale-95 transition-all"
                >
                  <i className="codicon codicon-eye"></i>
                  View Live Site
                </a>
                <a
                  href={codeLink}
                  target="_blank"
                  className="bg-vsc-editor border border-vsc-border text-on-surface px-6 py-2.5 rounded-sm font-bold text-[13px] shadow-2xl flex items-center gap-2 active:scale-95 transition-all"
                >
                  <IoCodeSlashOutline />
                  View Code
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Terminal  */}
      {isTerminalOpen && (
        <div className="h-48 terminal bg-vsc-editor border-t border-vsc-border flex flex-col shrink-0">
          <div className="h-9 border-b border-vsc-border flex items-center px-4 gap-6 text-[11px] font-bold shrink-0 select-none">
            <div className="text-on-surface border-b-2 border-primary h-full flex items-center cursor-pointer px-1">
              TERMINAL
            </div>
            <div className="grow"></div>
            <div className="flex items-center gap-4 text-vsc-text-dim">
              <i className="codicon codicon-add cursor-pointer hover:text-on-surface transition-colors"></i>
              <i className="codicon codicon-trash cursor-pointer hover:text-on-surface transition-colors"></i>
              <i
                onClick={() => setIsTerminalOpen(false)}
                className="codicon codicon-close cursor-pointer hover:text-on-surface transition-colors"
              ></i>
            </div>
          </div>
          <div className="flex-1 p-5 font-mono text-[13px] overflow-auto custom-scrollbar">
            <div className="terminal-head flex items-center gap-2 whitespace-nowrap">
              <span className="text-syntax-type font-bold tracking-tight">
                ➜
              </span>
              <span className="text-syntax-tag font-bold">
                ~/harshPortfolio/src/projects
              </span>
            </div>
            <div className="mt-4 text-vsc-text-dim space-y-1 pl-4 border-l-2 border-vsc-border">
              <p className="mt-4 flex items-center gap-2 terminal-line whitespace-nowrap">
                <i className="codicon codicon-pass-filled text-green-500 text-[14px]"></i>
                <span className="text-green-500 font-bold terminal-text">
                  [SUCCESS]
                </span>{" "}
                <span className="terminal-text">
                  Build optimized for production.
                </span>
              </p>
              <p className="flex items-center gap-2 terminal-line whitespace-nowrap">
                <i className="codicon codicon-pass-filled text-green-500 text-[14px]"></i>
                <span className="text-green-500 font-bold terminal-text">
                  [SUCCESS]
                </span>{" "}
                <span className="terminal-text">
                  Static assets uploaded to Edge CDN.
                </span>
              </p>
              <p className=" text-vsc-text flex items-center gap-2 terminal-line whitespace-nowrap">
                <i className="codicon codicon-link text-primary text-[14px]"></i>
                <span className="text-syntax-number terminal-text">
                  Project deployed successfully at
                </span>
              </p>
              <p className="text-vsc-text italic opacity-60 flex items-center gap-2 terminal-line whitespace-nowrap">
                <i className="codicon codicon-zap text-[14px]"></i>
                <span className="terminal-text">Ready for live preview.</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProjectTab;
