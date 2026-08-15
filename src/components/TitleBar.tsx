"use client";

import { useRouter } from "next/navigation";
import Logo from "./Logo";

function TitleBar() {
  const router = useRouter();

  return (
    <header className="flex items-center w-full h-9 bg-vsc-title-bar text-vsc-text text-[12px] select-none px-4 shrink-0">
      <div className="flex items-center gap-2 w-5">
        <Logo/>
      </div>
      <h2 className="flex-1 font-mono text-center font-normal">Harsh Prajapati-Portfolio</h2>
      <div className="flex items-center gap-4">
        <i className="codicon codicon-chrome-minimize hover:bg-white/10 p-1 cursor-pointer"></i>
        <i className="codicon codicon-chrome-maximize hover:bg-white/10 p-1 cursor-pointer"></i>
        <i onClick={() => router.push("/closed")} className="codicon codicon-chrome-close hover:bg-[#e81123] p-1 cursor-pointer"></i>
      </div>
    </header>
  );
}

export default TitleBar;
