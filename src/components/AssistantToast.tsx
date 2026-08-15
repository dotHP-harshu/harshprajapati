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

  useEffect(() => {
    if (!visible) return;
    const hideTimer = setTimeout(dismiss, 4500);
    return () => clearTimeout(hideTimer);
  }, [visible]);

  const handleClick = () => {
    openTerminal();
    dismiss();
  };

  if (!visible) return null;

  return (
    <button
      onClick={handleClick}
      className={`fixed bottom-14 left-14 z-40 group flex items-center gap-3 bg-vsc-sidebar border border-vsc-border rounded-sm shadow-2xl pl-3 pr-4 py-2.5 cursor-pointer text-left transition-all duration-300 ${
        leaving
          ? "opacity-0 translate-x-1 pointer-events-none"
          : "opacity-100 translate-x-0"
      }`}
    >
      <span className="absolute -left-px top-0 bottom-0 w-0.5 bg-primary"></span>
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
  );
}

export default AssistantToast;