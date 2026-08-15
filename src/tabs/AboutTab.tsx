"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import TextPlugin from "gsap/TextPlugin";
import { ABOUT_DATA } from "../data/about";

gsap.registerPlugin(TextPlugin);

const AboutTab = () => {
  const aboutRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Animation 1: Header (Runs once on mount)
  useGSAP(
    () => {
      if (!aboutRef.current || !scrollerRef.current) return;

      // Initial Setup: Use fromTo for better reliability in React
      const tl = gsap.timeline({
        defaults: { ease: "power3.out", duration: 0.6 },
      });

      // 1. Reveal the Heading (Snappier)
      tl.fromTo(
        ".about-heading",
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.4 },
      ).fromTo(
        ".about-heading",
        { text: "" },
        { text: "WHO_I_AM", duration: 0.4, ease: "none" },
        "<",
      );
    },
    { scope: aboutRef },
  );

  // Animation 2: Image & Bio (Runs only when image is actually ready)
  useGSAP(
    () => {
      if (imageLoaded) {
        const tl = gsap.timeline();
        // 1. Reveal the Image with faster grid effect
        tl.to(
          ".image-container",
          { opacity: 1, scale: 1, duration: 0.5 },
          "+=0.1",
        ).to(
          ".grid-box",
          {
            opacity: 0,
            scale: 0.5,
            duration: 0.6,
            stagger: { amount: 0.4, from: "random" },
            ease: "power2.inOut",
          },
          "<",
        );

        // 2. Reveal Bio Paragraphs (Fading in with a typing effect)
        const paragraphs = gsap.utils.toArray(".about-para");
        tl.to(
          paragraphs,
          {
            opacity: 1,
            y: 0,
            stagger: 0.2,
            duration: 0.5,
          },
          "-=0.2",
        ).from(
          paragraphs,
          {
            text: "",
            stagger: 0.2,
            duration: 1.5,
            ease: "none",
          },
          "<",
        );
      }
    },
    { scope: aboutRef, dependencies: [imageLoaded] },
  );

  return (
    <div
      ref={aboutRef}
      className="flex-1 bg-vsc-editor overflow-hidden w-full flex flex-col h-full"
    >
      <div
        ref={scrollerRef}
        className="flex-1 p-8 md:p-12 font-sans overflow-y-auto custom-scrollbar"
      >
        <div className="max-w-4xl">
          {/* Heading */}
          <h1 className="about-heading font-headline font-bold text-5xl md:text-[64px] leading-none tracking-tight mb-12 text-on-surface">
            WHO_I_AM
          </h1>

          {/* Image and Bio Layout */}
          <div className="flex flex-col md:flex-row gap-12 mb-16">
            {/* Image  */}
            <div className="w-full md:w-1/3 max-w-70">
              <div className="relative overflow-hidden image-container rounded-sm border border-vsc-border shadow-2xl opacity-0 scale-95">
                <Image
                  src={ABOUT_DATA.heroImage}
                  alt={`${ABOUT_DATA.name} - Web Developer`}
                  width={3002}
                  height={4096}
                  priority
                  className="w-full h-auto object-center object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  onLoad={() => setImageLoaded(true)}
                />

                <div className="absolute inset-0 grid grid-cols-8 grid-rows-8 pointer-events-none">
                  {Array.from({ length: 64 }).map((_, i) => (
                    <div key={i} className="grid-box bg-vsc-editor" />
                  ))}
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="flex-1 space-y-6">
              <p className="about-para text-lg md:text-xl leading-relaxed text-on-surface-variant font-light opacity-0 translate-y-5">
                I’m{" "}
                <span className="text-primary font-medium">
                  Harsh Prajapati
                </span>{" "}
                a self-motivated Full-stack developer focused on building
                reliable and user-friendly digital products. The work centers on
                creating fast, responsive, and well-structured interfaces, with
                a strong foundation in frontend development and growing
                experience in full-stack technologies.
              </p>
              <p className="about-para text-lg md:text-xl leading-relaxed text-on-surface-variant font-light opacity-0 translate-y-5">
                {/* <span className="text-syntax-type italic">
                  clean architecture
                </span>{" "} */}
                Alongside web development, there is a strong interest in
                learning and experimenting with{" "}
                <span className="text-syntax-string italic">
                  {" "}
                  AI features and integrations
                </span>
                . The goal is to combine clean architecture, interactive design,
                and modern technologies to turn complex ideas into simple and
                intuitive experiences that deliver real value to users.
              </p>
            </div>
          </div>

          {/* Technical Info (Commented out) */}
          {/* 
          <div className="code-section mt-12">
            <div className="flex items-center gap-2 mb-4 px-4 py-2 bg-white/5 border-l-2 border-primary w-fit">
              <i className="codicon codicon-json text-primary text-[16px]"></i>
              <span className="text-syntax-type font-bold text-[12px] tracking-wider uppercase">
                developer_profile.json
              </span>
            </div>
            
            <CodeEditor>
              <Line>
                <span className="text-syntax-string">&#123;</span>
              </Line>

              <Line>
                <Indent level={1}>
                  <Variable>"name"</Variable>:{" "}
                  <span className="text-syntax-string">"Harsh Prajapati"</span>,
                </Indent>
              </Line>

              <Line>
                <Indent level={1}>
                  <Variable>"role"</Variable>:{" "}
                  <span className="text-syntax-string">"Frontend Developer"</span>,
                </Indent>
              </Line>

              <Line className="mt-2">
                <Indent level={1}>
                  <Variable>"focus"</Variable>:{" "}
                  <span className="text-syntax-variable">[</span>
                </Indent>
              </Line>

              <Line>
                <Indent level={2}>
                  <div className="flex flex-wrap gap-2 py-1">
                    {["UI/UX", "Performance", "Clean Code"].map((item) => (
                      <span
                        key={item}
                        className="px-2 py-0.5 bg-white/5 rounded text-syntax-string text-xs border border-white/5 hover:bg-white/10 transition-all cursor-default shadow-sm italic"
                      >
                        "{item}"
                      </span>
                    ))}
                  </div>
                </Indent>
              </Line>

              <Line>
                <Indent level={1}>
                  <span className="text-syntax-variable">]</span>
                </Indent>
              </Line>

              <Line>
                <span className="text-syntax-string">&#125;</span>
              </Line>
            </CodeEditor>
          </div>
          */}
        </div>
      </div>
    </div>
  );
};

export default AboutTab;
