"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import TextPlugin from "gsap/TextPlugin";
import { useRef, useState } from "react";

gsap.registerPlugin(TextPlugin);

import { CONTACT_DATA } from "../data/contact";

type FormStatus = "idle" | "sending" | "success" | "error";

const initialForm = { name: "", email: "", message: "", website: "" };

function ContactTab() {
  const contactRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [lastName, setLastName] = useState("");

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

  const updateField = (
    field: keyof typeof initialForm,
    value: string,
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;

    const submittedName = form.name;
    setLastName(submittedName);
    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as {
        success?: boolean;
        error?: string;
      };

      if (!response.ok || !data.success) {
        setErrorMessage(data.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      setForm(initialForm);
      setStatus("success");
    } catch {
      setErrorMessage("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  };

  const closeModal = () => {
    setStatus("idle");
    setErrorMessage("");
  };

  return (
    <div
      ref={contactRef}
      className="flex-1 bg-vsc-editor w-full flex flex-col h-full overflow-hidden"
    >
      {/* STATUS MODAL */}
      {status !== "idle" && status !== "sending" && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            className="bg-[#1e1e1e] border border-[#3c3c3c] rounded-md shadow-2xl w-[90%] max-w-md font-mono overflow-hidden animate-[fadeScaleIn_0.2s_ease-out]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Title Bar */}
            <div className="flex items-center justify-between px-4 py-2 bg-[#252526] border-b border-[#3c3c3c]">
              <div className="flex items-center gap-2">
                <i
                  className={`codicon text-[14px] ${
                    status === "success"
                      ? "codicon-check text-[#4ec9b0]"
                      : "codicon-error text-[#f14c4c]"
                  }`}
                ></i>
                <span className="text-[#cccccc] text-[13px] font-medium">
                  {status === "success" ? "Message Sent" : "Send Failed"}
                </span>
              </div>
              <button
                onClick={closeModal}
                className="text-[#cccccc] hover:text-white hover:bg-[#3c3c3c] rounded-sm w-6 h-6 flex items-center justify-center transition-colors"
              >
                <i className="codicon codicon-close text-[14px]"></i>
              </button>
            </div>

            {/* Modal Body */}
            <div className="px-5 py-5 space-y-4">
              {/* Status Badge */}
              <div className="flex items-center gap-2">
                {status === "success" ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#4ec9b0]/15 border border-[#4ec9b0]/30 text-[#4ec9b0] text-[11px] font-bold uppercase tracking-wider">
                    <i className="codicon codicon-check text-[11px]"></i>
                    Delivered
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#f14c4c]/15 border border-[#f14c4c]/30 text-[#f14c4c] text-[11px] font-bold uppercase tracking-wider">
                    <i className="codicon codicon-error text-[11px]"></i>
                    Error
                  </span>
                )}
              </div>

              {/* Message */}
              {status === "success" ? (
                <p className="text-[#cccccc] text-[13px] leading-relaxed">
                  Thank you{lastName ? `, ${lastName}` : ""}! Your message
                  has been delivered. I will get back to you as soon as
                  possible.
                </p>
              ) : (
                <p className="text-[#cccccc] text-[13px] leading-relaxed">
                  {errorMessage || "Something went wrong. Please try again."}
                </p>
              )}

              {/* Alternative links on failure */}
              {status === "error" && (
                <div className="bg-[#252526] border border-[#3c3c3c] rounded-sm px-4 py-3">
                  <p className="text-[#9cdcfe] text-[12px] mb-2.5 flex items-center gap-1.5">
                    <i className="codicon codicon-arrow-right text-[11px]"></i>
                    Or reach out directly via:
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
              )}

              <p className="text-[#6a9955] text-[11px] italic">
                {status === "success"
                  ? "// Message logged. Response time typically within 24-48 hours."
                  : "// Please verify your details and try again, or use the links above."}
              </p>
            </div>

            {/* Modal Footer */}
            <div className="px-5 py-3 border-t border-[#3c3c3c] flex justify-end">
              <button
                onClick={closeModal}
                className="px-4 py-1.5 bg-[#0e639c] hover:bg-[#1177bb] text-white text-[12px] font-medium rounded-sm transition-colors focus:outline-none"
              >
                {status === "error" ? "Try Again" : "Done"}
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
              <div
                className="hidden"
                aria-hidden="true"
              >
                <label>
                  Leave this field empty
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) => updateField("website", e.target.value)}
                  />
                </label>
              </div>
              <div className="group form-group transition-all">
                <div className="flex flex-col space-y-1">
                  <label className="text-syntax-type mr-3 shrink-0 flex items-center gap-2">
                    enter_name:
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    minLength={2}
                    maxLength={80}
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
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
                    name="email"
                    required
                    maxLength={120}
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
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
                    name="message"
                    required
                    minLength={10}
                    maxLength={4000}
                    rows={6}
                    value={form.message}
                    onChange={(e) => updateField("message", e.target.value)}
                    placeholder="Type your message or project inquiry here..."
                    className="bg-surface-container-low border border-vsc-border rounded-sm outline-none focus:border-primary text-vsc-text-dim p-4 font-mono w-full max-w-2xl resize-none block transition-colors shadow-inner"
                  ></textarea>
                </div>
              </div>
              <div className="pt-2 form-group flex items-center space-x-6">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group flex items-center gap-2 bg-primary text-on-surface px-6 py-2.5 font-mono text-[13px] hover:bg-primary-dim transition-all focus:outline-none rounded-sm shadow-lg active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100"
                >
                  {status === "sending" ? (
                    <>
                      <i className="codicon codicon-loading codicon-modifier-spin text-[13px]"></i>
                      [ Sending... ]
                    </>
                  ) : (
                    "[ Send Message]"
                  )}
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