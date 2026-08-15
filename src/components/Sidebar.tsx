"use client";

import Image from "next/image";
import { useState } from "react";
import { EXPLORER_STRUCTURE } from "../data/tabs";
import type { TabObjectInterface, FolderInterface } from "../types/types";
import { useEditor } from "../context/EditorContext";

interface SideBarProps {
  isMobile: boolean;
  setIsOpenSidebar: (isOpenSidebar: boolean) => void;
  activeTab: TabObjectInterface;
  isOpenSidebar: boolean;
}

interface SidebarItemProps {
  item: TabObjectInterface | FolderInterface;
  activeTab: TabObjectInterface;
  handleTabClick: (tab: TabObjectInterface) => void;
  depth?: number;
}

function SidebarItem({
  item,
  activeTab,
  handleTabClick,
  depth = 0,
}: SidebarItemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const isFolder = "children" in item;

  if (isFolder) {
    return (
      <div className="flex flex-col">
        <div
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center py-0.5 hover:bg-surface-container cursor-pointer text-vsc-text text-[13px] transition-colors"
          style={{ paddingLeft: `${depth * 12 + 20}px` }}
        >
          <i
            className={`codicon ${isOpen ? "codicon-chevron-down" : "codicon-chevron-right"} mr-1 text-[16px]`}
          ></i>
          <i className="codicon codicon-folder mr-1.5 text-syntax-string text-[16px]"></i>
          <span className="truncate">{item.name}</span>
        </div>
        {isOpen && (
          <div className="flex flex-col">
            {item.children.map((child, index) => (
              <SidebarItem
                key={"name" in child ? child.name : child.tab + index}
                item={child}
                activeTab={activeTab}
                handleTabClick={handleTabClick}
                depth={depth + 1}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  const tab = item as TabObjectInterface;
  return (
    <div
      onClick={() => handleTabClick(tab)}
      className={`flex items-center gap-2 py-0.5 cursor-pointer text-[13px] transition-all duration-150 ${
        activeTab.tab === tab.tab
          ? "bg-surface-container text-on-surface shadow-[inset_2px_0_0_0_var(--primary-color)]"
          : "hover:bg-surface-container text-vsc-text"
      }`}
      style={{ paddingLeft: `${depth * 12 + 24}px` }}
    >
      <span className="inline-block aspect-square w-3">
        <Image
          src={tab.icon}
          alt={tab.title}
          width={16}
          height={16}
          loading="lazy"
        />
      </span>
      <span className="truncate">{tab.title}</span>
    </div>
  );
}

function Sidebar({
  setIsOpenSidebar,
  isMobile,
  isOpenSidebar,
  activeTab,
}: SideBarProps) {
  const { openTab } = useEditor();
  const [isOpen, setIsOpen] = useState(true);

  const handleTabClick = (tab: TabObjectInterface) => {
    openTab(tab);
    if (isMobile) {
      setIsOpenSidebar(false);
    }
  };

  return (
    <div
      className={`w-64 bg-vsc-sidebar flex-col shrink-0 select-none border-r border-vsc-border max-md:absolute max-md:left-12 max-md:z-50 max-md:h-full ${isOpenSidebar ? "flex" : "hidden"}  `}
    >
      <div className="h-9 px-4 flex justify-between items-center text-vsc-text-dim text-[11px] font-bold tracking-wider uppercase">
        <span>EXPLORER</span>
      </div>
      <div className="flex flex-col">
        <div
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center px-1 py-1 bg-surface-container/30 hover:bg-surface-container/50 cursor-pointer text-on-surface font-bold text-[11px] transition-colors"
        >
          <i
            className={`codicon ${isOpen ? "codicon-chevron-down" : "codicon-chevron-right"} mr-1 transition-transform duration-150`}
          ></i>
          <span>PORTFOLIO</span>
        </div>
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-250 opacity-100" : "max-h-0 opacity-0"}`}
        >
          <div className="flex flex-col py-0.5">
            {EXPLORER_STRUCTURE.map((item, index) => (
              <SidebarItem
                key={"name" in item ? item.name : item.tab + index}
                item={item}
                activeTab={activeTab}
                handleTabClick={handleTabClick}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
