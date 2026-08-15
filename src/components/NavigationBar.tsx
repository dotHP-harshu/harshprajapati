"use client";

import { useEffect, useState } from "react";
import ActivityBar from "./ActivityBar";
import Sidebar from "./Sidebar";
import { useEditor } from "../context/EditorContext";

function NavigationBar() {
  const { activeTab } = useEditor();
  const [isOpenSidebar, setIsOpenSidebar] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const checkMobile = () => {
      setIsOpenSidebar(window.innerWidth > 768);
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  return (
    <>
      <ActivityBar
        isOpenSidebar={isOpenSidebar}
        setIsOpenSideBar={setIsOpenSidebar}
      />
      <Sidebar
        isMobile={isMobile}
        isOpenSidebar={isOpenSidebar}
        activeTab={activeTab}
        setIsOpenSidebar={setIsOpenSidebar}
      />
    </>
  );
}

export default NavigationBar;
