"use client";

import { useRef, useState } from "react";
import CodeEditor, {
  Function,
  Indent,
  Keyword,
  Line,
  String,
  Tag,
  Variable,
} from "../components/CodeEditor";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import TextPlugin from "gsap/TextPlugin";

gsap.registerPlugin(TextPlugin);

interface Props {
  labId: string;
  labName: string;
  version: string;
  description: string;
  features: string[];
  status: string;
  links: string[];
}

function LabTab({
  labId,
  labName,
  version,
  description,
  features,
  status,
  links,
}: Props) {
  const [isTerminalOpen, setIsTerminalOpen] = useState(true);
  const labRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!labRef.current) return;

      const terminal = labRef.current.querySelector(".terminal");

      if (!terminal) return;

      gsap.set(terminal, { opacity: 0 });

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
      };

      const lines = labRef.current.querySelectorAll(".project-code-lines");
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
    { scope: labRef },
  );
  return (
    <div ref={labRef} className="flex-1 flex flex-col h-full overflow-hidden">
      <div className="flex-1 flex overflow-hidden">
        <div className="w-full flex flex-col border-r border-vsc-border bg-vsc-editor overflow-hidden">
          <CodeEditor>
            <Line className="project-code-lines">
              <Keyword>tool</Keyword> <Function>"{labName}"</Function>{" "}
              <Tag>&#123;</Tag>
            </Line>

            <Line className="project-code-lines">
              <Indent level={1}>
                <Variable>id </Variable> <String>"{labId}"</String>
              </Indent>
            </Line>

            <Line className="project-code-lines">
              <Indent level={1}>
                <Variable>version </Variable> <String>"{version}"</String>
              </Indent>
            </Line>

            <Line className="project-code-lines">
              <Indent level={1}>
                <Variable>description </Variable>
              </Indent>
            </Line>

            <Line className="project-code-lines">
              <Indent level={2}>
                <div className="max-w-[60vw] whitespace-normal">
                  <String>{description}</String>
                </div>
              </Indent>
            </Line>

            <Line className="project-code-lines">
              <Indent level={1}>
                <Variable>features </Variable> <Tag>&#123;</Tag>
              </Indent>
            </Line>

            {features.map((feature, index) => (
              <Line key={`feature-00${index}`} className="project-code-lines">
                <Indent level={2}>
                  <Variable>{index + 1}. </Variable>
                  <Keyword>{feature}</Keyword>
                </Indent>
              </Line>
            ))}

            <Line className="project-code-lines">
              <Indent level={1}>
                <Tag>&#125;</Tag>
              </Indent>
            </Line>

            <Line className="project-code-lines">
              <Indent level={1}>
                <Variable>links</Variable> <Tag>&#123;</Tag>
              </Indent>
            </Line>

            {links.map((link, index) => (
              <Line key={`link-00${index}`} className="project-code-lines">
                <Indent level={2}>
                  <Variable>Live </Variable>{" "}
                  <String>
                    <a href={link} className="underline" target="_blank">
                      "{link}"
                    </a>
                  </String>
                </Indent>
              </Line>
            ))}

            <Line className="project-code-lines">
              <Indent level={1}>
                <Tag>&#125;</Tag>
              </Indent>
            </Line>

            <Line className="project-code-lines">
              <Indent level={1}>
                <Variable>status </Variable> <Keyword>{status}</Keyword>
              </Indent>
            </Line>

            <Line className="project-code-lines">
              <Tag>&#125;</Tag>
            </Line>
          </CodeEditor>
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
                ~/harshPortfolio/src/labs/{labName.split(" ").join("_")}
              </span>
            </div>
            <div className="mt-4 text-vsc-text-dim space-y-1 pl-4 border-l-2 border-vsc-border">
              <p className="mt-4 flex items-center gap-2 terminal-line whitespace-nowrap">
                <i className="codicon codicon-pass-filled text-green-500 text-[14px]"></i>
                <span className="text-green-500 font-bold terminal-text">
                  [SUCCESS]
                </span>{" "}
                <span className="terminal-text">Tool initialized.</span>
              </p>
              <p className="flex items-center gap-2 terminal-line whitespace-nowrap">
                <i className="codicon codicon-pass-filled text-green-500 text-[14px]"></i>
                <span className="text-green-500 font-bold terminal-text">
                  [SUCCESS]
                </span>{" "}
                <span className="terminal-text">Workspace ready.</span>
              </p>
              <p className="text-vsc-text italic opacity-60 flex items-center gap-2 terminal-line whitespace-nowrap">
                <i className="codicon codicon-zap text-[14px]"></i>
                <span className="terminal-text">Running...</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default LabTab;
