"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { EditorProvider, useEditor } from "@/context/EditorContext";
import PreLoader from "@/components/PreLoader";
import MobileWarning from "@/components/MobileWarning";
import TitleBar from "@/components/TitleBar";
import NavigationBar from "@/components/NavigationBar";
import TabBar from "@/components/TabBar";
import Breadcrum from "@/components/Breadcrum";
import StatusBar from "@/components/StatusBar";
import AssistantToast from "@/components/AssistantToast";
import TerminalPanel from "@/components/TerminalPanel";

function ShellChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { isTerminalOpen } = useEditor();
  const [isLoading, setIsLoading] = useState(true);
  const [isShowingMobileWarning, setIsShowingMobileWarning] =
    useState<boolean>(false);

  useEffect(() => {
    function checkMobile() {
      const isMobile = window.innerWidth <= 768;
      const isDismissed =
        sessionStorage.getItem("isMobileShownInHarshPortfolio") === "true";

      setIsShowingMobileWarning(isMobile && !isDismissed);
    }

    checkMobile();

    const handleResize = () => {
      checkMobile();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleDismissMobileWarning = () => {
    setIsShowingMobileWarning(false);
    sessionStorage.setItem("isMobileShownInHarshPortfolio", "true");
  };

  if (isShowingMobileWarning) {
    return <MobileWarning onDismiss={handleDismissMobileWarning} />;
  }

  const isIntro = pathname === "/";

  return (
    <>
      {isLoading && <PreLoader hideLoader={() => setIsLoading(false)} />}
      <div className="flex flex-col h-screen bg-vsc-editor text-vsc-text font-sans overflow-hidden">
        <TitleBar />
        <section className="flex flex-1 overflow-hidden relative">
          <NavigationBar />
          <main className="flex-1 flex flex-col min-w-0 bg-vsc-editor">
            {!isIntro && (
              <div className="flex justify-between items-center px-4">
                <TabBar />
              </div>
            )}
            {!isIntro && <Breadcrum />}
            {children}
          </main>
        </section>
        <>{isTerminalOpen && <TerminalPanel />}</>
        <StatusBar />
        <AssistantToast />
      </div>
    </>
  );
}

export default function ShellLayout({ children }: { children: ReactNode }) {
  return (
    <EditorProvider>
      <ShellChrome>{children}</ShellChrome>
    </EditorProvider>
  );
}