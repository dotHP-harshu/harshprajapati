"use client";

import { useGSAP } from "@gsap/react";
import { useRef, useState } from "react";
import { BiSolidZoomIn, BiSolidZoomOut } from "react-icons/bi";
import { FaDownload } from "react-icons/fa";
// import { GoLinkExternal } from "react-icons/go";
import { pdfjs, Document, Page } from "react-pdf";
import gsap from "gsap";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = "/pdf/pdf.worker.min.mjs";

const RESUME_URL = "/resume/resume.pdf";

function ResumeTab() {
  const pageNumber = 1;
  const [pdfScale, setPdfScale] = useState(1);
  const [hideOverlay, setHideOverlay] = useState(false);

  const resumeElemRef = useRef<HTMLDivElement>(null);
  const resumeTabRef = useRef<HTMLDivElement>(null);

  const handleZoomIn = () => {
    if (!resumeElemRef.current) return;

    setPdfScale((prev) => {
      const next = prev >= 2 ? 2 : prev + 0.2;

      gsap.to(resumeElemRef.current, {
        scale: next,
        duration: 0.3,
        ease: "power2.out",
      });

      return next;
    });
  };
  const handleZoomOut = () => {
    if (!resumeElemRef.current) return;

    setPdfScale((prev) => {
      const next = prev <= 1 ? 1 : prev - 0.2;

      gsap.to(resumeElemRef.current, {
        scale: next,
        duration: 0.3,
        ease: "power2.out",
      });

      return next;
    });
  };

  useGSAP(
    () => {
      if (!resumeTabRef.current) return;
      const pdfControllers =
        resumeTabRef.current.querySelectorAll(".pdf-controllers");

      gsap.set(pdfControllers, { opacity: 0, scale: 0, y: 20 });

      // animations
      const timeline = gsap.timeline();

      timeline.to(pdfControllers, {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.3,
        stagger: 0.05,
      });
      timeline.to(".tile-overlay", {
        opacity: 0,
        delay: 0.7,
        translateX: "-100%",
        stagger: 0.05,
        duration: 1,
        onComplete: () => {
          setHideOverlay(true);
        },
      });
    },
    { scope: resumeTabRef },
  );

  return (
    <div ref={resumeTabRef} className="overflow-auto custom-scrollbar relative">
      {/* controllers */}
      <div className="w-full flex justify-between items-center px-4 py-6 sticky top-0 left-0 z-20 bg-vsc-editor select-none">
        <div className="w-fit grid grid-cols-2 gap-6">
          <span
            onClick={handleZoomIn}
            className="pdf-controllers cursor-pointer text-xl hover:scale-150 transition-transform text-vsc-text"
          >
            <BiSolidZoomIn />
          </span>
          <span
            onClick={handleZoomOut}
            className="pdf-controllers cursor-pointer text-xl hover:scale-115 transition-transform text-vsc-text"
          >
            <BiSolidZoomOut />
          </span>
        </div>
        <div className="w-fit grid grid-cols-2 gap-6">
          <a
            href={RESUME_URL}
            download
            className="pdf-controllers cursor-pointer text-lg hover:scale-115 transition-transform text-primary-dim"
          >
            <FaDownload />
          </a>
          {/* <a
            className="pdf-controllers cursor-pointer text-lg hover:scale-115 transition-transform text-vsc-text"
            href={RESUME_URL}
            target="_blank"
          >
            <GoLinkExternal />
          </a> */}
        </div>
      </div>
      {/* pdf element */}
      <div ref={resumeElemRef} className="w-fit mx-auto p-4 relative">
        <Document className="w-fit" file="/resume/resume.pdf">
          <Page scale={pdfScale} pageNumber={pageNumber} />
        </Document>
        {!hideOverlay && (
          <div className="w-full h-full absolute top-0 left-0 z-20 overflow-hidden grid grid-cols-1 grid-rows-[repeat(1fr)]">
            {Array.from({ length: 50 }, (_, i) => (
              <span
                key={i}
                className="block w-full bg-vsc-editor tile-overlay"
              ></span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ResumeTab;
