"use client";

import { useEffect, useState } from "react";
import { ASSISTANT_NAME } from "../data/about";
import { useEditor } from "../context/EditorContext";

const TOAST_KEY = "harshPortfolioAssistantNotified";

function AssistantToast() {
  const { openTerminal } = useEditor();
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(TOAST_KEY) === "true") return;
    const showTimer = setTimeout(() => setVisible(true), 900);
    return () => clearTimeout(showTimer);
  }, []);

  const dismiss = () => {
    setLeaving(true);
    setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem(TOAST_KEY, "true");
    }, 300);
  };

  const handleClick = () => {
    openTerminal();
    dismiss();
  };

  if (!visible) return null;

  return (
    <div
      className={`fixed bottom-14 left-14 z-40 flex items-stretch bg-vsc-sidebar border border-vsc-border rounded-sm shadow-2xl overflow-hidden transition-all duration-300 ${
        leaving
          ? "opacity-0 translate-x-1 pointer-events-none"
          : "opacity-100 translate-x-0"
      }`}
    >
      <button
        onClick={handleClick}
        className="group flex items-center gap-3 pl-3 pr-4 py-2.5 cursor-pointer text-left hover:bg-surface-container/50 transition-colors"
      >
        <span className="absolute left-0 top-0 bottom-0 w-0.5 bg-primary"></span>
        <i className="codicon codicon-copilot text-lg text-primary shrink-0"></i>
        <span className="flex flex-col">
          <span className="text-[12px] font-semibold text-on-surface leading-tight">
            {ASSISTANT_NAME} is ready
          </span>
          <span className="text-[11px] text-vsc-text-dim leading-tight">
            Click to chat with Harsh's assistant
          </span>
        </span>
      </button>
      <button
        onClick={dismiss}
        title="Dismiss"
        className="w-7 flex items-center justify-center text-vsc-text-dim hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer shrink-0"
      >
        <i className="codicon codicon-close text-[13px]"></i>
      </button>
    </div>
  );
}

export default AssistantToast;