"use client";

import { TABS, ABOUT_TAB } from "../data/tabs";
import Logo from "../components/Logo";
import { useEditor } from "../context/EditorContext";

function IntroTab() {
  const { openTab } = useEditor();

  const handleNavigate = (tabId: string) => {
    const targetTab = TABS.find((t) => t.tab === tabId) || ABOUT_TAB;
    openTab(targetTab);
  };

  return (
    <div className="flex-1 bg-vsc-editor r p-8 overflow-y-auto custom-scrollbar h-full">
      <h1 className="sr-only">Harsh Prajapati - Web Developer Portfolio</h1>
      <div className="relative z-10 max-w-4xl w-full h-full px-8 flex flex-col items-center justify-center text-center mx-auto">
        {/* Hero Typography */}
        <div className="max-w-xs w-1/2 mx-auto grayscale-100 opacity-25">
          <Logo />
        </div>
        {/* Action Cluster */}
        <div className="mt-16 flex flex-wrap justify-center gap-6">
          {[
            { label: "About", tabId: "about" },
            { label: "Resume", tabId: "resume" },
            { label: "Skills", tabId: "skills" },
            { label: "Contact", tabId: "contact" },
          ].map((btn) => (
            <button
              key={btn.label}
              onClick={() => handleNavigate(btn.tabId)}
              className="action-btn group relative px-8 py-3 bg-transparent text-primary font-label text-sm tracking-widest uppercase ghost-border hover:bg-primary/5 transition-all duration-300 cursor-pointer"
            >
              <span className="relative z-10">{btn.label}</span>
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-500"></div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default IntroTab;
