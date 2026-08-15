"use client";

import Image from "next/image";
import { useEditor } from "../context/EditorContext";

function Breadcrum() {
  const { activeTab } = useEditor();
  return (
    <div className="h-6 flex items-center px-4 bg-vsc-editor text-[13px] text-vsc-text-dim shrink-0 select-none">
      <div className="flex items-center gap-1 hover:bg-white/5 px-1 cursor-pointer rounded">
        <span>src</span>
      </div>
      <i className="codicon codicon-chevron-right text-[12px] mx-0.5"></i>
      {activeTab.folder && (
        <>
          <div className="flex items-center gap-1 hover:bg-white/5 px-1 cursor-pointer rounded">
            <span>{activeTab.folder}</span>
          </div>
          <i className="codicon codicon-chevron-right text-[12px] mx-0.5"></i>
        </>
      )}
      <div className="flex items-center gap-1 hover:bg-white/5 px-1 cursor-pointer rounded text-vsc-text">
        {activeTab && (
          <span className="inline-block aspect-square w-3">
            <Image
              src={activeTab.icon}
              alt={activeTab.title}
              width={16}
              height={16}
              loading="lazy"
            />
          </span>
        )}
        <span>{activeTab.title}</span>
      </div>
    </div>
  );
}

export default Breadcrum;
