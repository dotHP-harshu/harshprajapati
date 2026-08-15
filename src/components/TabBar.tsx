"use client";

import Image from "next/image";
import type { TabObjectInterface } from "../types/types";
import { useEditor } from "../context/EditorContext";

function TabBar() {
  const { openedTabs, activeTab, openTab, closeTab } = useEditor();

  const handleCloseClick = (e: React.MouseEvent, tab: TabObjectInterface) => {
    e.stopPropagation();
    closeTab(tab);
  };
  return (
    <nav className="w-full flex h-9 bg-vsc-sidebar overflow-x-auto shrink-0 scrollbar-hide select-none">
      {openedTabs.map((tab) => (
        <div
          key={tab.tab}
          onClick={() => openTab(tab)}
          className={`px-3 py-2 text-[13px] cursor-pointer flex items-center gap-2 h-full min-w-30 max-w-50 border-r border-vsc-border group relative transition-all duration-150 ${
            activeTab.tab === tab.tab
              ? "bg-vsc-editor text-on-surface"
              : "bg-vsc-tab-inactive text-vsc-text-dim hover:bg-surface-container hover:text-on-surface-variant"
          }`}
        >
          {activeTab.tab === tab.tab && (
            <div className="absolute top-0 left-0 w-full h-px bg-primary animate-in fade-in slide-in-from-top-1 duration-300"></div>
          )}
          <span className="inline-block aspect-square w-3">
            <Image
              src={tab.icon}
              alt={tab.title}
              width={16}
              height={16}
              loading="lazy"
            />
          </span>
          <span className="truncate flex-1">{tab.title}</span>
          <div
            onClick={(e) => handleCloseClick(e, tab)}
            className="flex items-center ml-2"
          >
            <i
              className={`codicon codicon-close opacity-0 group-hover:opacity-100 hover:bg-white/10 rounded p-0.5 text-[10px] transition-all duration-150 ${activeTab.tab === tab.tab ? "opacity-100" : ""}`}
            ></i>
          </div>
        </div>
      ))}
    </nav>
  );
}

export default TabBar;
