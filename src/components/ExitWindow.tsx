"use client";

import { useRouter } from "next/navigation";
import Logo from "./Logo";

function ExitWindow() {
  const router = useRouter();

  return (
    <div className="w-screen h-screen flex items-center justify-center bg-vsc-editor text-vsc-text overflow-y-auto custom-scrollbar p-4">
      <div className="relative z-10 max-w-4xl w-full h-full flex flex-col items-center justify-center text-center mx-auto">
        {/* Hero Typography */}
        <div className="max-w-xs w-1/2 mx-auto grayscale-100 opacity-25">
          <Logo />
        </div>
        {/* content  */}
        <div className="mt-6 text-center">
          <h2 className="text-xl font-bold">You closed the workspace</h2>
          <p className="max-w-md text-vsc-text-dim mt-4 leading-none">
            You exited the portfolio earlier. Click below to reopen the
            developer environment.
          </p>
        </div>
        {/* action */}
        <div className="mt-6 text-center">
          <button onClick={() => router.push("/")} className="action-btn group relative px-8 py-3 bg-transparent text-primary font-label text-sm tracking-widest uppercase ghost-border hover:bg-primary/5 transition-all duration-300 cursor-pointer">
            <span className="relative z-10">Reopen</span>
            <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-500"></div>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ExitWindow;
