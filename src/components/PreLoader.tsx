"use client";

import { useRef } from "react";
import AnimatedLogo from "./AnimatedLogo";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import TextPlugin from "gsap/TextPlugin";

gsap.registerPlugin(TextPlugin);

interface PreLoaderProps {
  hideLoader: () => void;
}

const loaderHeading = "Harsh Prajapati";

function PreLoader({ hideLoader }: PreLoaderProps) {
  const preloaderRef = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (!preloaderRef.current) return;
      gsap.set(preloaderRef.current, {
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
      });
      const timeline = gsap.timeline({ delay: 0.3 });
      timeline.to(".heading-cursor", {
        opacity: 1,
        repeat: -1,
        duration: 0.5,
        ease: "power1.out",
      });
      timeline.from(".loader-heading", {
        text: "",
        duration: 0.4,
        ease: `steps(${loaderHeading.length})`,
      });
      timeline.to(preloaderRef.current, {
        clipPath: "polygon(0 50%, 100% 50%, 100% 50%, 0 50%)",
        // y: "-100%",
        // opacity: 0,
        delay: 0.8,
        duration: 0.5,
        ease: "power1.out",
        onComplete: () => {
          hideLoader();
        },
      });
    },
    { scope: preloaderRef },
  );

  return (
    <div
      ref={preloaderRef}
      className="fixed inset-0 p-10 flex justify-center items-center flex-col z-100 bg-vsc-editor"
    >
      <div className="max-w-xs w-1/2">
        <AnimatedLogo />
      </div>
      <div className="w-full text-vsc-text text-center flex justify-center items-center">
        <h2 className="loader-heading w-fit text-lg">{loaderHeading}</h2>
        <span className="inline-block w-2 h-1 bg-primary self-end heading-cursor opacity-0"></span>
      </div>
    </div>
  );
}

export default PreLoader;
