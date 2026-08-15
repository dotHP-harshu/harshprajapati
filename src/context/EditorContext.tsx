"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import type { TabObjectInterface } from "../types/types";
import { TAB_TO_PATH, getTabForPath } from "../data/tabs";

interface EditorContextType {
  openedTabs: TabObjectInterface[];
  activeTab: TabObjectInterface;
  openTab: (tab: TabObjectInterface) => void;
  closeTab: (tab: TabObjectInterface) => void;
}

const EditorContext = createContext<EditorContextType | undefined>(undefined);

export const useEditor = () => {
  const context = useContext(EditorContext);
  if (!context) {
    throw new Error("useEditor must be used within an EditorProvider");
  }
  return context;
};

export const EditorProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const pathname = usePathname();
  const router = useRouter();

  const activeTab = getTabForPath(pathname);
  const [openedTabs, setOpenedTabs] = useState<TabObjectInterface[]>(() =>
    pathname === "/" ? [] : [activeTab],
  );

  const openTab = useCallback(
    (tab: TabObjectInterface) => {
      const path = TAB_TO_PATH[tab.tab];
      setOpenedTabs((prev) =>
        prev.some((t) => t.tab === tab.tab) ? prev : [...prev, tab],
      );
      if (pathname !== path) {
        router.push(path);
      }
    },
    [pathname, router],
  );

  const closeTab = useCallback(
    (tab: TabObjectInterface) => {
      setOpenedTabs((prev) => {
        const tabIndex = prev.findIndex((t) => t.tab === tab.tab);
        if (tabIndex === -1) return prev;

        const newTabs = prev.filter((t) => t.tab !== tab.tab);

        if (activeTab.tab === tab.tab) {
          if (newTabs.length > 0) {
            const nextTab = newTabs[tabIndex] || newTabs[tabIndex - 1];
            router.push(TAB_TO_PATH[nextTab.tab]);
          } else {
            router.push("/");
          }
        }

        return newTabs;
      });
    },
    [activeTab.tab, router],
  );

  return (
    <EditorContext.Provider
      value={{ openedTabs, activeTab, openTab, closeTab }}
    >
      {children}
    </EditorContext.Provider>
  );
};