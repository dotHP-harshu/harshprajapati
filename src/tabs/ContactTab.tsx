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

      // Create a master timeline for the step-by-step reveal
      const tl = gsap.timeline({
        defaults: { ease: "power3.out", duration: 0.4 },
      });

      // 1. Start the sequence with snappier transitions
      tl.fromTo(
        ".terminal-header",
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.3 },
      ).fromTo(
        ".terminal-title",
        { text: "" },
        {
          text: "TERMINAL",
          duration: 0.4,
          ease: "none",
        },
      );

      // Step 2: Show the main command line
      tl.fromTo(
        ".command-block",
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0 },
        "+=0.1",
      ).fromTo(
        ".main-command-text",
        { text: "" },
        {
          text: "contact --all",
          duration: 0.5,
          ease: "none",
        },
      );

      // Step 3: Reveal command output lines faster
      tl.fromTo(
        ".command-line",
        { opacity: 0, y: 5 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          duration: 0.3,
        },
        "+=0.1",
      );

      // Step 4: Reveal the external links section
      tl.fromTo(
        ".links-section",
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0 },
        "+=0.2",
      ).fromTo(
        ".external-comment",
        { text: "" },
        {
          text: "// External Links",
          duration: 0.6,
          ease: "none",
        },
      );

      // Step 5: Reveal contact items
      tl.fromTo(
        ".contact-item",
        { opacity: 0, x: -10 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.05,
          duration: 0.3,
        },
        "-=0.2",
      );

      // Step 6: Reveal form section with a smooth slide-in
      tl.fromTo(
        ".form-section",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power3.out",
        },
        "+=0.1",
      );

      // Step 7: Reveal footer section
      tl.fromTo(
        ".footer-section",
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.4,
        },
        "-=0.2",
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
          <div className="terminal-header mb-6 max-sm:text-sm">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <i className="codicon codicon-terminal text-syntax-type text-[18px]"></i>
                <span className="text-syntax-type font-bold terminal-title">
                  portfolio-terminal
                </span>
              </div>
            </div>
          </div>

          {/* COMMAND BLOCK */}
          <div className="command-block mb-6 space-y-1 max-sm:text-sm">
            <div className="flex items-center gap-2 main-command-line whitespace-nowrap">
              <span className="text-syntax-type font-bold">➜</span>
              <span className="text-syntax-tag font-bold">~/contact</span>
              <span className="text-syntax-string font-bold">git:(</span>
              <span className="text-red-500 font-bold">main</span>
              <span className="text-syntax-string font-bold">)</span>
              <span className="text-on-surface main-command-text">
                npm run build:secure
              </span>
            </div>
            <div className="text-vsc-text-dim mt-4 space-y-1 pl-4 border-l-2 border-vsc-border">
              <p className="flex items-center gap-2 command-line whitespace-nowrap">
                <i className="codicon codicon-check text-green-500 text-[14px]"></i>
                <span>portfolio-contact@1.0.0 build</span>
              </p>
              <p className="flex items-center gap-2 command-line whitespace-nowrap">
                <i className="codicon codicon-check text-green-400 text-[14px]"></i>
                <span>node scripts/connect.js --secure-mode</span>
              </p>
              <p className="mt-4 text-blue-400 font-bold tracking-widest flex items-center gap-2 command-line whitespace-nowrap">
                <i className="codicon codicon-shield text-[16px]"></i>
                <span> --- SECURE CONNECTION ESTABLISHED ---</span>
              </p>
              <p className="text-syntax-string flex items-center gap-2 command-line whitespace-nowrap">
                <i className="codicon codicon-pass text-[14px]"></i>
                <span>Authentication successful. Welcome, user.</span>
              </p>
              <p className="text-vsc-text-dim flex items-center gap-2 command-line whitespace-nowrap">
                <i className="codicon codicon-info text-[14px]"></i>
                <span className="w-full whitespace-nowrap">
                  Available for: Full-time roles, Freelance projects, and
                  Collaborations.
                </span>
              </p>
              <p className="text-vsc-text-dim flex items-center gap-2 italic command-line whitespace-nowrap">
                <i className="codicon codicon-terminal text-[14px]"></i>
                <span>Current status: Open to new opportunities.</span>
              </p>
            </div>
          </div>

          {/* EXTERNAL LINKS  */}
          <div className="links-section mt-12 space-y-6">
            <div className="flex flex-col gap-2 pl-4 mb-4">
              <p className="text-syntax-comment italic text-[13px] external-comment">
                // You can reach me through any of these channels or use the
                form below.
              </p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border-l-2 border-primary">
              <i className="codicon codicon-terminal text-primary text-[16px]"></i>
              <span className="text-syntax-type font-bold text-[13px] tracking-wider uppercase">
                external_resources.sh --list
              </span>
            </div>

            <div className="space-y-3 pl-4">
              {CONTACT_DATA.map((contact) => (
                <div
                  key={contact.label}
                  className="contact-item group flex items-center gap-3 font-mono"
                >
                  <span className="text-syntax-keyword font-bold shrink-0">
                    -
                  </span>
                  <span className="text-vsc-text-dim uppercase text-[12px] shrink-0">
                    GET_{contact.label}_LINK:
                  </span>
                  <div className="h-px flex-1 border-t border-dashed border-white/10 group-hover:border-white/20 transition-colors"></div>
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
          <div className="form-section">
            <form className="space-y-6 mt-8 pl-4" onSubmit={handleFormSubmit}>
              <div className="group transition-all">
                <div className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0">
                  <label className="text-syntax-type font-bold mr-3 shrink-0 flex items-center gap-2">
                    <i className="codicon codicon-symbol-field text-[14px]"></i>
                    enter_name:
                  </label>
                  <input
                    type="text"
                    placeholder="Your Full Name"
                    className="bg-surface-container-low border border-vsc-border rounded-sm outline-none focus:border-primary text-syntax-string px-3 py-1.5 font-mono w-full md:max-w-md transition-colors shadow-inner"
                  />
                </div>
              </div>
              <div className="group transition-all">
                <div className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0">
                  <label className="text-syntax-type font-bold mr-3 shrink-0 flex items-center gap-2">
                    <i className="codicon codicon-mail text-[14px]"></i>
                    enter_email:
                  </label>
                  <input
                    type="email"
                    placeholder="email@example.com"
                    className="bg-surface-container-low border border-vsc-border rounded-sm outline-none focus:border-primary text-syntax-string px-3 py-1.5 font-mono w-full md:max-w-md transition-colors shadow-inner"
                  />
                </div>
              </div>
              <div className="group transition-all">
                <div className="flex flex-col space-y-3">
                  <label className="text-syntax-type font-bold flex items-center gap-2">
                    <i className="codicon codicon-comment-discussion text-[14px]"></i>
                    enter_message:
                  </label>
                  <textarea
                    rows={6}
                    placeholder="Type your message or project inquiry here..."
                    className="bg-surface-container-low border border-vsc-border rounded-sm outline-none focus:border-primary text-syntax-string p-4 font-mono w-full max-w-2xl resize-none block transition-colors shadow-inner"
                  ></textarea>
                </div>
              </div>
              <div className="pt-6 flex items-center space-x-6">
                <button
                  type="submit"
                  className="group flex items-center gap-2 bg-primary text-on-surface px-6 py-2.5 font-mono text-[13px] font-bold hover:bg-primary-dim transition-all focus:outline-none rounded-sm shadow-lg active:scale-95"
                >
                  <i className="codicon codicon-send group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"></i>
                  EXECUTE_SEND.SH
                </button>
              </div>
            </form>
          </div>

          {/* FOOTER */}
          <div className="footer-section">
            <div className="mt-6 text-[12px] opacity-40 border-t border-vsc-border pt-6 text-on-surface font-mono space-y-1">
              <p className="flex items-center gap-2">
                <i className="codicon codicon-info"></i>
                <span className="whitespace-nowrap">
                  // End of transmission script
                </span>
              </p>
              <p className="flex items-center gap-2">
                <i className="codicon codicon-lock"></i>
                <span className="whitespace-nowrap">
                  // All data is processed via secure handshake
                </span>
              </p>
            </div>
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
