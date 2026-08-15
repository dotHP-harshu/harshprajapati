"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import type { TabObjectInterface } from "../types/types";
import { TAB_TO_PATH, getTabForPath } from "../data/tabs";

export const DEFAULT_TERMINAL_HEIGHT = 500;
export const MIN_TERMINAL_HEIGHT = 300;
const TERMINAL_HEIGHT_KEY = "harshPortfolioTerminalHeight";

interface EditorContextType {
  openedTabs: TabObjectInterface[];
  activeTab: TabObjectInterface;
  openTab: (tab: TabObjectInterface) => void;
  closeTab: (tab: TabObjectInterface) => void;
  isTerminalOpen: boolean;
  terminalHeight: number;
  toggleTerminal: () => void;
  openTerminal: () => void;
  closeTerminal: () => void;
  setTerminalHeight: (height: number) => void;
}

const EditorContext = createContext<EditorContextType | undefined>(undefined);

function readStoredTerminalHeight(): number {
  if (typeof window === "undefined") return DEFAULT_TERMINAL_HEIGHT;
  const stored = sessionStorage.getItem(TERMINAL_HEIGHT_KEY);
  const parsed = stored ? Number(stored) : NaN;
  return Number.isFinite(parsed) && parsed >= MIN_TERMINAL_HEIGHT
    ? parsed
    : DEFAULT_TERMINAL_HEIGHT;
}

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
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [terminalHeight, setTerminalHeightState] = useState(
    DEFAULT_TERMINAL_HEIGHT,
  );

  useEffect(() => {
    setTerminalHeightState(readStoredTerminalHeight());
  }, []);

  const setTerminalHeight = useCallback((height: number) => {
    setTerminalHeightState(height);
    sessionStorage.setItem(TERMINAL_HEIGHT_KEY, String(height));
  }, []);

  const toggleTerminal = useCallback(() => {
    setIsTerminalOpen((prev) => !prev);
  }, []);

  const openTerminal = useCallback(() => {
    setIsTerminalOpen(true);
  }, []);

  const closeTerminal = useCallback(() => {
    setIsTerminalOpen(false);
  }, []);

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
      const tabIndex = openedTabs.findIndex((t) => t.tab === tab.tab);
      if (tabIndex === -1) return;

      const newTabs = openedTabs.filter((t) => t.tab !== tab.tab);
      setOpenedTabs(newTabs);

      if (activeTab.tab === tab.tab) {
        if (newTabs.length > 0) {
          const nextTab = newTabs[tabIndex] || newTabs[tabIndex - 1];
          router.push(TAB_TO_PATH[nextTab.tab]);
        } else {
          router.push("/");
        }
      }
    },
    [openedTabs, activeTab.tab, router],
  );

  return (
    <EditorContext.Provider
      value={{
        openedTabs,
        activeTab,
        openTab,
        closeTab,
        isTerminalOpen,
        terminalHeight,
        toggleTerminal,
        openTerminal,
        closeTerminal,
        setTerminalHeight,
      }}
    >
      {children}
    </EditorContext.Provider>
  );
};
