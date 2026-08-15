"use client";

import { SETTINGS_TAB } from "../data/tabs";
import { useEditor } from "../context/EditorContext";

interface ActivityBarProps {
  setIsOpenSideBar: (value: boolean) => void;
  isOpenSidebar: boolean;
}

function ActivityBar({ setIsOpenSideBar, isOpenSidebar }: ActivityBarProps) {
  const { openTab, isTerminalOpen, toggleTerminal } = useEditor();
  const items = [
    { id: "search", icon: "codicon-search", label: "Search" },
    { id: "source", icon: "codicon-source-control", label: "Source Control" },
    { id: "debug", icon: "codicon-debug-alt", label: "Run and Debug" },
    { id: "extensions", icon: "codicon-extensions", label: "Extensions" },
  ];

  // Opens the Settings tab: activates it and adds it to the opened-tabs list only if it is not already open.
  const handleSettingsClick = () => {
    openTab(SETTINGS_TAB);
  };

  const handleChatClick = () => {
    toggleTerminal();
  };

  return (
    <aside className="w-12 flex flex-col items-center bg-vsc-activity-bar shrink-0 select-none">
      <div className="flex flex-col items-center w-full">
        <div onClick={()=>setIsOpenSideBar(!isOpenSidebar)} className="w-full h-12 flex justify-center items-center cursor-pointer relative group transition-colors duration-200 text-white border-l-2 border-white">
          <i
            className={`codicon codicon-files text-2xl transition-transform duration-200 group-active:scale-90`}
          ></i>
          <span className="absolute left-12 ml-2 px-2 py-1 bg-surface-container text-on-surface text-[12px] rounded border border-outline-variant opacity-0 group-hover:opacity-100 pointer-events-none z-50 whitespace-nowrap shadow-xl transition-opacity duration-150 delay-500">
            Explorer
          </span>
        </div>
        {items.map((item) => (
          <div
            key={item.id}
            className="w-full h-12 flex justify-center items-center cursor-pointer relative group transition-colors duration-200 text-vsc-text-dim hover:text-on-surface"
          >
            <i
              className={`codicon ${item.icon} text-2xl transition-transform duration-200 group-active:scale-90`}
            ></i>
            <span className="absolute left-12 ml-2 px-2 py-1 bg-surface-container text-on-surface text-[12px] rounded border border-outline-variant opacity-0 group-hover:opacity-100 pointer-events-none z-50 whitespace-nowrap shadow-xl transition-opacity duration-150 delay-500">
              {item.label}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-auto flex flex-col items-center w-full pb-2">
        {/* <div className="w-full h-12 flex justify-center items-center cursor-pointer text-vsc-text-dim hover:text-on-surface group relative transition-colors duration-200">
          <i className="codicon codicon-account text-2xl transition-transform duration-200 group-active:scale-90"></i>
          <span className="absolute left-12 ml-2 px-2 py-1 bg-surface-container text-on-surface text-[12px] rounded border border-outline-variant opacity-0 group-hover:opacity-100 pointer-events-none z-50 whitespace-nowrap shadow-xl transition-opacity duration-150 delay-500">
            Accounts
          </span>
        </div> */}
        <div onClick={handleChatClick} className={`w-full h-12 flex justify-center items-center cursor-pointer group relative transition-colors duration-200 ${isTerminalOpen ? "text-white border-l-2 border-white" : "text-vsc-text-dim hover:text-on-surface"}`}>
          <i className="codicon codicon-copilot text-2xl transition-transform duration-200 group-active:scale-90"></i>
          <span className="absolute left-12 ml-2 px-2 py-1 bg-surface-container text-on-surface text-[12px] rounded border border-outline-variant opacity-0 group-hover:opacity-100 pointer-events-none z-50 whitespace-nowrap shadow-xl transition-opacity duration-150 delay-500">
            dot-ai
          </span>
        </div>
        <div onClick={handleSettingsClick} className="w-full h-12 flex justify-center items-center cursor-pointer text-vsc-text-dim hover:text-on-surface group relative transition-colors duration-200">
          <i className="codicon codicon-settings-gear text-2xl transition-transform duration-200 group-active:scale-90"></i>
          <span className="absolute left-12 ml-2 px-2 py-1 bg-surface-container text-on-surface text-[12px] rounded border border-outline-variant opacity-0 group-hover:opacity-100 pointer-events-none z-50 whitespace-nowrap shadow-xl transition-opacity duration-150 delay-500">
            Settings
          </span>
        </div>
      </div>
    </aside>
  );
}

export default ActivityBar;
