"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import TextPlugin from "gsap/TextPlugin";
import { useRef, useState } from "react";

gsap.registerPlugin(TextPlugin);

import { CONTACT_DATA } from "../data/contact";

function ContactTab() {
  const contactRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [showModal, setShowModal] = useState(false);

  useGSAP(
    () => {
      if (!contactRef.current) return;

      // Hide animated blocks before the reveal starts.
      gsap.set([".header", ".links-section", ".form-section"], {
        autoAlpha: 0,
        y: 16,
      });

      // Master timeline for the step-by-step reveal.
      const tl = gsap.timeline({
        defaults: { ease: "power3.out", duration: 0.45 },
      });

      // 1. Header: slide in, then type the name
      tl.fromTo(
        ".header",
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.45 },
      ).fromTo(
        ".header-title",
        { text: "" },
        {
          text: "Harsh Prajapati",
          duration: 0.5,
          ease: "none",
        },
        "-=0.25",
      );

      // 2. Links section: slide in, then stagger the contact items
      tl.fromTo(
        ".links-section",
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.45 },
        "+=0.2",
      ).fromTo(
        ".contact-item",
        { autoAlpha: 0, x: -14 },
        {
          autoAlpha: 1,
          x: 0,
          stagger: 0.08,
          duration: 0.35,
        },
        "-=0.3",
      );

      // 3. Form section: slide in, then stagger the fields
      tl.fromTo(
        ".form-section",
        { autoAlpha: 0, y: 20 },
        { autoAlpha: 1, y: 0, duration: 0.45 },
        "+=0.2",
      ).fromTo(
        ".form-group",
        { autoAlpha: 0, y: 10 },
        {
          autoAlpha: 1,
          y: 0,
          stagger: 0.07,
          duration: 0.35,
        },
        "-=0.35",
      );
    },
    { scope: contactRef },
  );

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowModal(true);
  };

  return (
    <div
      ref={contactRef}
      className="flex-1 bg-vsc-editor w-full flex flex-col h-full overflow-hidden"
    >
      {/* COMING SOON MODAL */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-[#1e1e1e] border border-[#3c3c3c] rounded-md shadow-2xl w-[90%] max-w-md font-mono overflow-hidden animate-[fadeScaleIn_0.2s_ease-out]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Title Bar */}
            <div className="flex items-center justify-between px-4 py-2 bg-[#252526] border-b border-[#3c3c3c]">
              <div className="flex items-center gap-2">
                <i className="codicon codicon-info text-[#3794ff] text-[14px]"></i>
                <span className="text-[#cccccc] text-[13px] font-medium">
                  Service Notice
                </span>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="text-[#cccccc] hover:text-white hover:bg-[#3c3c3c] rounded-sm w-6 h-6 flex items-center justify-center transition-colors"
              >
                <i className="codicon codicon-close text-[14px]"></i>
              </button>
            </div>

            {/* Modal Body */}
            <div className="px-5 py-5 space-y-4">
              {/* Status Badge */}
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#c3a21c]/15 border border-[#c3a21c]/30 text-[#c3a21c] text-[11px] font-bold uppercase tracking-wider">
                  <i className="codicon codicon-tools text-[11px]"></i>
                  Coming Soon
                </span>
              </div>

              {/* Message */}
              <p className="text-[#cccccc] text-[13px] leading-relaxed">
                The contact form submission service is currently under
                development and not yet available. I sincerely apologize for any
                inconvenience this may cause.
              </p>

              {/* Alternative */}
              <div className="bg-[#252526] border border-[#3c3c3c] rounded-sm px-4 py-3">
                <p className="text-[#9cdcfe] text-[12px] mb-2.5 flex items-center gap-1.5">
                  <i className="codicon codicon-arrow-right text-[11px]"></i>
                  In the meantime, please feel free to connect via:
                </p>
                <div className="space-y-1.5 pl-4">
                  {CONTACT_DATA.map((contact) => (
                    <a
                      key={contact.label}
                      href={contact.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-[#4ec9b0] hover:text-[#3794ff] text-[12px] transition-colors group"
                    >
                      <i className="codicon codicon-link-external text-[10px] opacity-50 group-hover:opacity-100 transition-opacity"></i>
                      <span className="capitalize">{contact.label}</span>
                    </a>
                  ))}
                </div>
              </div>

              <p className="text-[#6a9955] text-[11px] italic">
                // Thank you for your patience — this feature is actively being
                worked on.
              </p>
            </div>

            {/* Modal Footer */}
            <div className="px-5 py-3 border-t border-[#3c3c3c] flex justify-end">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-1.5 bg-[#0e639c] hover:bg-[#1177bb] text-white text-[12px] font-medium rounded-sm transition-colors focus:outline-none"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}

      <div
        ref={scrollerRef}
        className="p-4 md:p-12 font-mono overflow-auto custom-scrollbar w-full h-full flex-1"
      >
        <div className="">
          {/* HEADER */}
          <div className="header">
            <p className="text-syntax-comment text-lg external-comment">
              // Contact
            </p>
            <h2 className="text-xl mt-4 mb-2 header-title">Harsh Prajapati</h2>
            <p className="text-base text-vsc-text-dim">
              Open to Full-time, freelance, and collaborations.
            </p>
          </div>

          {/* EXTERNAL LINKS  */}
          <div className="links-section mt-12 space-y-6">
            <div className="flex flex-col gap-2 mb-4">
              <p className="text-syntax-comment  text-lg external-comment">
                $ Links
              </p>
            </div>

            <div className="space-y-3 pl-4">
              {CONTACT_DATA.map((contact) => (
                <div
                  key={contact.label}
                  className="contact-item group flex items-center gap-3 font-mono"
                >
                  <span className="uppercase text-base shrink-0">
                    {contact.label}:
                  </span>
                  {/* <div className="h-px flex-1 border-t border-dashed border-white/10 group-hover:border-white/20 transition-colors"></div> */}
                  <a
                    href={contact.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-syntax-string hover:text-primary transition-all cursor-pointer flex items-center gap-2 group/link"
                  >
                    <span className="underline decoration-white/20 group-hover/link:decoration-primary/40 max-sm:hidden">
                      {contact.value}
                    </span>
                    <i className="codicon codicon-link-external text-[12px] opacity-40 group-hover/link:opacity-100 transition-opacity"></i>
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* FORM */}
          <div className="form-section mt-12">
            <p className="text-syntax-comment text-lg external-comment">
              $ Send Message
            </p>
            <form className="space-y-6 mt-8 pl-4" onSubmit={handleFormSubmit}>
              <div className="group form-group transition-all">
                <div className="flex flex-col space-y-1">
                  <label className="text-syntax-type mr-3 shrink-0 flex items-center gap-2">
                    enter_name:
                  </label>
                  <input
                    type="text"
                    placeholder="Your Full Name"
                    className="bg-surface-container-low border border-vsc-border rounded-sm outline-none focus:border-primary text-vsc-text-dim px-3 py-1.5 font-mono w-full md:max-w-md transition-colors shadow-inner"
                  />
                </div>
              </div>
              <div className="group form-group transition-all">
                <div className="flex flex-col space-y-1">
                  <label className="text-syntax-type block">enter_email:</label>
                  <input
                    type="email"
                    placeholder="email@example.com"
                    className="bg-surface-container-low border border-vsc-border rounded-sm outline-none focus:border-primary text-vsc-text-dim px-3 py-1.5 font-mono w-full md:max-w-md transition-colors shadow-inner"
                  />
                </div>
              </div>
              <div className="group form-group transition-all">
                <div className="flex flex-col space-y-1">
                  <label className="text-syntax-type block">
                    enter_message:
                  </label>
                  <textarea
                    rows={6}
                    placeholder="Type your message or project inquiry here..."
                    className="bg-surface-container-low border border-vsc-border rounded-sm outline-none focus:border-primary text-vsc-text-dim p-4 font-mono w-full max-w-2xl resize-none block transition-colors shadow-inner"
                  ></textarea>
                </div>
              </div>
              <div className="pt-2 form-group flex items-center space-x-6">
                <button
                  type="submit"
                  className="group flex items-center gap-2 bg-primary text-on-surface px-6 py-2.5 font-mono text-[13px] hover:bg-primary-dim transition-all focus:outline-none rounded-sm shadow-lg active:scale-95"
                >
                  [ Send Message]
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Modal animation keyframes */}
      <style>{`
        @keyframes fadeScaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}

export default ContactTab;
