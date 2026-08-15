"use client";

import { useRef } from "react";
import CodeEditor, { Line, Indent, Variable } from "../components/CodeEditor";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SKILL_DATA } from "../data/skills";

import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiCplusplus,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiRedux,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiRedis,
  SiGit,
  SiGithub,
  SiDocker,
  // SiVisualstudiocode,
  SiPostman,
  SiVercel,
  SiNetlify,
  // SiAmazonwebservices,
  SiRender,
} from "react-icons/si";

import { FaBrain } from "react-icons/fa";
import { TbApi } from "react-icons/tb";

const skillIcons = [
  SiJavascript,
  SiTypescript,
  SiPython,
  SiCplusplus,

  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiRedux,

  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiRedis,

  SiGit,
  SiGithub,
  SiDocker,
  // SiVisualstudiocode,
  SiPostman,

  SiVercel,
  SiNetlify,
  // SiAmazonwebservices,
  SiRender,

  TbApi, // OpenRouter API
  FaBrain, // Prompt Engineering
  FaBrain, // LLMs
];


const SkillsTab = () => {
  const skillRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!skillRef.current) return;

      const lines = skillRef.current.querySelectorAll(".skill-code-lines");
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
        },
      );

      // Infinite scroll for skill icons
      const slider = skillRef.current.querySelector(".icon-slider");
      if (slider) {
        const sliderWidth = (slider as HTMLElement).offsetWidth / 2;
        gsap.set(slider, { x: 0 });
        gsap.to(slider, {
          x: -sliderWidth,
          duration: 30, // Faster scroll for a more dynamic feel
          ease: "none",
          repeat: -1,
        });
      }
    },
    { scope: skillRef },
  );

  return (
    <div ref={skillRef} className="w-full h-full overflow-hidden relative z-10">
      <h1 className="sr-only">Technical Skills - Harsh Prajapati</h1>
      <div className="w-full h-full overflow-auto custom-scrollbar pb-12">
        <CodeEditor>
          <Line className="skill-code-lines">
            <span className="text-syntax-string">&#123;</span>
          </Line>

          {SKILL_DATA.map((skill, skillIndex) => [
            <Line className="skill-code-lines" key={skill.label}>
              <Indent level={1}>
                <Variable>"{skill.label}"</Variable>:{" "}
                <span className="text-syntax-variable">{"["}</span>
              </Indent>
            </Line>,

            <Line className="skill-code-lines" key={`${skill.label}-skills`}>
              <Indent level={2}>
                <div className="flex flex-wrap gap-2 py-1">
                  {skill.skills.map((lang) => (
                    <span
                      key={lang}
                      className="px-2 py-0.5 bg-white/5 rounded text-syntax-string text-xs border border-white/5 hover:bg-white/10 transition-all cursor-default shadow-sm italic"
                    >
                      "{lang}"
                    </span>
                  ))}
                </div>
              </Indent>
            </Line>,
            <Line className="skill-code-lines" key={`${skill.label}-close`}>
              <Indent level={1}>
                <span className="text-syntax-variable">{"]"}</span>
                {skillIndex < SKILL_DATA.length - 1 && ","}
              </Indent>
            </Line>,
          ])}
          <Line className="skill-code-lines">
            <span className="text-syntax-string">{"}"}</span>
          </Line>
        </CodeEditor>
      </div>

      {/* Skill Icon Slider */}
      <div className="absolute bottom-0 left-0 w-full h-12 overflow-hidden bg-editor-bg/80 backdrop-blur-sm border-t border-white/5 pointer-events-none">
        <div className="icon-slider flex w-max absolute top-0 left-0 items-center h-full">
          {[...skillIcons, ...skillIcons].map((Icon, index) => (
            <div
              key={index}
              className="shrink-0 w-14 h-12 flex items-center justify-center"
            >
              <Icon size={18} className="text-vsc-text" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SkillsTab;
