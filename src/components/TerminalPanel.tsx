"use client";

import { useEffect, useRef, useState } from "react";
import { ABOUT_DATA, ASSISTANT_NAME } from "../data/about";
import { useEditor, MIN_TERMINAL_HEIGHT } from "../context/EditorContext";
import Markdown from "./Markdown";

interface ChatEntry {
  role: "user" | "assistant";
  content: string;
}

interface FloatRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

const SUGGESTIONS = [
  "What projects has Harsh built?",
  "How can I contact him?",
  "What are his skills?",
  "Tell me about yourself",
];

const FLOAT_MODE_KEY = "harshPortfolioAssistantFloatMode";
const FLOAT_RECT_KEY = "harshPortfolioAssistantFloatRect";
const HISTORY_KEY = "harshPortfolioAssistantHistory";
const MIN_FLOAT_W = 320;
const MIN_FLOAT_H = 240;
const HEADER_H = 36;

function defaultGreeting(): ChatEntry {
  return {
    role: "assistant",
    content: `Hello! I'm ${ASSISTANT_NAME}, the assistant for Harsh Prajapati's portfolio. Ask me about his projects, skills, experience, or how to get in touch. Try the suggestions below, or type /clear to reset the session.`,
  };
}

function readHistory(): ChatEntry[] {
  if (typeof window === "undefined") return [defaultGreeting()];
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as ChatEntry[];
      if (
        Array.isArray(parsed) &&
        parsed.every(
          (e) =>
            e &&
            (e.role === "user" || e.role === "assistant") &&
            typeof e.content === "string",
        )
      ) {
        return parsed.slice(-40);
      }
    }
  } catch {
    /* ignore malformed data */
  }
  return [defaultGreeting()];
}

function defaultFloatRect(): FloatRect {
  if (typeof window === "undefined") return { x: 16, y: 16, w: 480, h: 420 };
  const w = 480;
  const h = 420;
  return { x: window.innerWidth - w - 16, y: window.innerHeight - h - 24 - 16, w, h };
}

function readFloatMode(): boolean {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(FLOAT_MODE_KEY) === "true";
}

function readFloatRect(): FloatRect {
  if (typeof window === "undefined") return defaultFloatRect();
  const stored = sessionStorage.getItem(FLOAT_RECT_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored) as FloatRect;
      if (
        parsed &&
        [parsed.x, parsed.y, parsed.w, parsed.h].every(
          (n) => typeof n === "number" && Number.isFinite(n),
        )
      ) {
        return parsed;
      }
    } catch {
      /* ignore malformed data */
    }
  }
  return defaultFloatRect();
}

function TerminalPanel() {
  const { isTerminalOpen, terminalHeight, closeTerminal, setTerminalHeight } =
    useEditor();

  const [entries, setEntries] = useState<ChatEntry[]>([defaultGreeting()]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [isFloating, setIsFloating] = useState(readFloatMode);
  const [floatRect, setFloatRect] = useState<FloatRect>(readFloatRect);
  const [isDockDragging, setIsDockDragging] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const dockPrevRef = useRef<number | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const dockDragRef = useRef<{ startY: number; startHeight: number } | null>(
    null,
  );
  const moveRef = useRef<{
    startX: number;
    startY: number;
    rect: FloatRect;
  } | null>(null);
  const resizeRef = useRef<{
    startX: number;
    startY: number;
    rect: FloatRect;
  } | null>(null);

  useEffect(() => {
    setEntries(readHistory());
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(entries.slice(-40)));
    } catch {
      /* ignore quota/availability errors */
    }
  }, [entries]);

  useEffect(() => {
    if (!isTerminalOpen) return;
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
    inputRef.current?.focus();
  }, [entries, isLoading, isTerminalOpen]);

  useEffect(() => {
    sessionStorage.setItem(FLOAT_MODE_KEY, String(isFloating));
  }, [isFloating]);

  useEffect(() => {
    sessionStorage.setItem(FLOAT_RECT_KEY, JSON.stringify(floatRect));
  }, [floatRect]);

  // Docked panel: resize via the top handle
  const handleDockPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    dockDragRef.current = { startY: e.clientY, startHeight: terminalHeight };
    setIsDockDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleDockPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dockDragRef.current) return;
    const { startY, startHeight } = dockDragRef.current;
    const maxHeight = Math.max(window.innerHeight - 80, MIN_TERMINAL_HEIGHT);
    const nextHeight = Math.min(
      Math.max(startHeight + (startY - e.clientY), MIN_TERMINAL_HEIGHT),
      maxHeight,
    );
    setTerminalHeight(Math.round(nextHeight));
  };

  const handleDockPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    dockDragRef.current = null;
    setIsDockDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  // Floating window: move via the title bar
  const handleMoveDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    moveRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      rect: { ...floatRect },
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleMoveMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!moveRef.current) return;
    const { startX, startY, rect } = moveRef.current;
    const nx = Math.round(rect.x + (e.clientX - startX));
    const ny = Math.round(rect.y + (e.clientY - startY));
    const minX = -(rect.w - 80);
    const maxX = window.innerWidth - 80;
    const maxY = window.innerHeight - 80;
    setFloatRect((prev) => ({
      ...prev,
      x: Math.min(Math.max(nx, minX), maxX),
      y: Math.min(Math.max(ny, 0), maxY),
    }));
  };

  const handleMoveUp = (e: React.PointerEvent<HTMLDivElement>) => {
    moveRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  // Floating window: resize via the corner handle
  const handleResizeDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    resizeRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      rect: { ...floatRect },
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleResizeMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!resizeRef.current) return;
    const { startX, startY, rect } = resizeRef.current;
    const w = Math.min(
      Math.max(rect.w + (e.clientX - startX), MIN_FLOAT_W),
      window.innerWidth - rect.x,
    );
    const h = Math.min(
      Math.max(rect.h + (e.clientY - startY), MIN_FLOAT_H),
      window.innerHeight - rect.y - 24,
    );
    setFloatRect((prev) => ({ ...prev, w: Math.round(w), h: Math.round(h) }));
  };

  const handleResizeUp = (e: React.PointerEvent<HTMLDivElement>) => {
    resizeRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  // Window controls
  const handleMinimize = () => {
    setIsMinimized(true);
    setIsMaximized(false);
  };

  const handleRestore = () => {
    setIsMinimized(false);
    setIsMaximized(false);
  };

  const handleFloat = () => {
    setIsFloating(true);
    setIsMinimized(false);
    setIsMaximized(false);
  };

  const handleDock = () => {
    setIsFloating(false);
    setIsMinimized(false);
    setIsMaximized(false);
  };

  const handleFloatingMaximize = () => {
    setIsMinimized(false);
    setIsMaximized(true);
  };

  const handleDockMaximize = () => {
    if (isMaximized) {
      if (dockPrevRef.current != null) setTerminalHeight(dockPrevRef.current);
      dockPrevRef.current = null;
      setIsMaximized(false);
    } else {
      dockPrevRef.current = terminalHeight;
      setTerminalHeight(
        Math.max(window.innerHeight - 80, MIN_TERMINAL_HEIGHT),
      );
      setIsMaximized(true);
    }
  };

  const sendMessage = async (raw?: string) => {
    const message = (raw ?? input).trim();
    if (!message || isLoading) return;

    if (message === "/clear") {
      setEntries([defaultGreeting()]);
      setError(null);
      setInput("");
      try {
        localStorage.removeItem(HISTORY_KEY);
      } catch {
        /* ignore */
      }
      inputRef.current?.focus();
      return;
    }

    const nextEntries: ChatEntry[] = [
      ...entries,
      { role: "user", content: message },
    ];
    setEntries(nextEntries);
    setInput("");
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextEntries }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to get a response.");
      }

      setEntries((prev) => [
        ...prev,
        { role: "assistant", content: data.reply },
      ]);
    } catch (err) {
      const messageText =
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.";
      setError(messageText);
      setEntries((prev) => [
        ...prev,
        { role: "assistant", content: `[error] ${messageText}` },
      ]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const chatBody = (
    <>
      {/* Transcript */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto custom-scrollbar p-4 md:p-5 space-y-4 min-h-0"
      >
        <p className="text-syntax-comment text-[12px]">
          $ {ASSISTANT_NAME} --version
          <span className="ml-2 text-vsc-text-dim">v1.0.0 (groq-powered)</span>
        </p>
        <p className="text-syntax-comment text-[12px]">
          $ &#123; ask anything about Harsh &#125;
        </p>

        {entries.map((entry, index) => (
          <div key={index} className="leading-relaxed text-[13px] md:text-sm">
            {entry.role === "user" ? (
              <div className="flex gap-2">
                <span className="text-syntax-tag shrink-0 select-none">
                  ➜
                </span>
                <span className="text-syntax-variable select-none">you:~$</span>
                <span className="text-on-surface whitespace-pre-wrap break-words">
                  {entry.content}
                </span>
              </div>
            ) : (
              <div className="flex gap-2">
                <span className="text-syntax-keyword shrink-0 select-none">
                  {ASSISTANT_NAME}:
                </span>
                <span className="text-vsc-text whitespace-pre-wrap break-words">
                  <Markdown text={entry.content} />
                </span>
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-2">
            <span className="text-syntax-keyword shrink-0 select-none">
              {ASSISTANT_NAME}:
            </span>
            <span className="text-vsc-text animate-pulse">thinking…</span>
          </div>
        )}

        {error && (
          <p className="text-syntax-string text-[12px]">[error] {error}</p>
        )}
      </div>

      {/* Suggestions */}
      {entries.length <= 1 && !isLoading && (
        <div className="px-4 pb-3 flex flex-wrap gap-2 shrink-0">
          {SUGGESTIONS.map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => sendMessage(suggestion)}
              className="text-[12px] px-3 py-1.5 bg-surface-container-low border border-vsc-border rounded-sm text-syntax-type hover:border-primary hover:text-primary transition-colors cursor-pointer"
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="shrink-0 border-t border-vsc-border bg-vsc-editor flex items-center gap-2 px-4 py-2.5">
        <span className="text-syntax-tag select-none">➜</span>
        <span className="text-syntax-variable select-none">~</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
          placeholder="type a question or command…"
          disabled={isLoading}
          className="flex-1 bg-transparent outline-none text-vsc-text placeholder:text-vsc-text-dim caret-primary disabled:opacity-50"
        />
        <span className="text-syntax-comment text-[12px] select-none">
          Enter ↵
        </span>
      </div>
    </>
  );

  if (isFloating) {
    if (!isTerminalOpen) return null;
    const viewW = typeof window !== "undefined" ? window.innerWidth : 0;
    const viewH = typeof window !== "undefined" ? window.innerHeight : 0;
    const rect =
      isMaximized
        ? { left: 0, top: 0, width: viewW, height: viewH }
        : isMinimized
          ? {
              left: floatRect.x,
              top: floatRect.y,
              width: floatRect.w,
              height: HEADER_H,
            }
          : {
              left: floatRect.x,
              top: floatRect.y,
              width: floatRect.w,
              height: floatRect.h,
            };
    return (
      <div
        className="fixed z-50 flex flex-col overflow-hidden bg-vsc-editor border border-vsc-border rounded-sm shadow-2xl font-mono text-vsc-text"
        style={rect}
      >
        {/* Title bar (drag to move) */}
        <div
          onPointerDown={handleMoveDown}
          onPointerMove={handleMoveMove}
          onPointerUp={handleMoveUp}
          className="h-9 shrink-0 bg-vsc-sidebar border-b border-vsc-border flex items-center justify-between px-3 cursor-move select-none touch-none"
        >
          <div className="flex items-center gap-2 min-w-0">
            <i className="codicon codicon-copilot text-[14px] text-primary shrink-0"></i>
            <span className="text-vsc-text-dim text-[12px] truncate">
              {ASSISTANT_NAME} — assistant
            </span>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <span className="text-syntax-comment text-[11px] hidden sm:inline mr-1">
              {isMaximized ? "maximized" : `${floatRect.w}×${floatRect.h}`}
            </span>
            {!isMinimized && (
              <button
                onClick={handleMinimize}
                title="Minimize"
                className="w-6 h-6 flex items-center justify-center rounded-sm text-vsc-text-dim hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
              >
                <i className="codicon codicon-chrome-minimize text-[14px]"></i>
              </button>
            )}
            <button
              onClick={() =>
                isMinimized || isMaximized
                  ? handleRestore()
                  : handleFloatingMaximize()
              }
              title={isMinimized || isMaximized ? "Restore" : "Maximize"}
              className="w-6 h-6 flex items-center justify-center rounded-sm text-vsc-text-dim hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
            >
              <i
                className={`codicon ${
                  isMinimized || isMaximized
                    ? "codicon-chrome-restore"
                    : "codicon-chrome-maximize"
                } text-[14px]`}
              ></i>
            </button>
            <button
              onClick={handleDock}
              title="Dock to bottom panel"
              className="w-6 h-6 flex items-center justify-center rounded-sm text-vsc-text-dim hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
            >
              <i className="codicon codicon-arrow-down text-[14px]"></i>
            </button>
            <button
              onClick={closeTerminal}
              title="Close panel"
              className="w-6 h-6 flex items-center justify-center rounded-sm text-vsc-text-dim hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
            >
              <i className="codicon codicon-close text-[14px]"></i>
            </button>
          </div>
        </div>

        {!isMinimized && (
          <div className="flex-1 flex flex-col min-h-0">{chatBody}</div>
        )}

        {/* Resize corner */}
        {!isMinimized && !isMaximized && (
          <div
            onPointerDown={handleResizeDown}
            onPointerMove={handleResizeMove}
            onPointerUp={handleResizeUp}
            className="absolute bottom-0 right-0 w-5 h-5 cursor-nwse-resize touch-none"
            title="Drag to resize"
          ></div>
        )}
      </div>
    );
  }

  return (
    <div
      aria-hidden={!isTerminalOpen}
      className={`w-full bg-vsc-editor text-vsc-text font-mono flex flex-col overflow-hidden border-t border-vsc-border shrink-0 ${
        isTerminalOpen ? "" : "pointer-events-none"
      } ${
        isDockDragging
          ? "transition-none"
          : "transition-[height] duration-300 ease-in-out"
      }`}
      style={{
        height: isMinimized ? HEADER_H : isTerminalOpen ? terminalHeight : 0,
      }}
    >
      {/* Resize Handle */}
      {!isMinimized && (
        <div
          onPointerDown={handleDockPointerDown}
          onPointerMove={handleDockPointerMove}
          onPointerUp={handleDockPointerUp}
          className={`h-1 shrink-0 cursor-row-resize select-none touch-none ${
            isDockDragging
              ? "bg-primary"
              : "bg-transparent hover:bg-primary/60 active:bg-primary transition-colors"
          }`}
          title="Drag to resize"
        ></div>
      )}

      {/* Panel Header */}
      <div className="h-9 shrink-0 bg-vsc-sidebar border-b border-vsc-border flex items-center justify-between px-3 select-none">
        <div className="flex items-center gap-2 min-w-0">
          <i className="codicon codicon-copilot text-[14px] text-primary shrink-0"></i>
          <span className="text-vsc-text-dim text-[12px] truncate">
            {ASSISTANT_NAME} — assistant.terminal
          </span>
          <span className="text-syntax-comment text-[11px] hidden md:inline truncate">
            {ABOUT_DATA.name}
          </span>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <span className="text-syntax-comment text-[11px] hidden sm:inline mr-1">
            {terminalHeight}px
          </span>
          {!isMinimized && (
            <button
              onClick={handleMinimize}
              title="Minimize"
              className="w-6 h-6 flex items-center justify-center rounded-sm text-vsc-text-dim hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
            >
              <i className="codicon codicon-chrome-minimize text-[14px]"></i>
            </button>
          )}
          <button
            onClick={() =>
              isMinimized ? handleRestore() : handleDockMaximize()
            }
            title={isMinimized || isMaximized ? "Restore" : "Maximize"}
            className="w-6 h-6 flex items-center justify-center rounded-sm text-vsc-text-dim hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
          >
            <i
              className={`codicon ${
                isMinimized || isMaximized
                  ? "codicon-chrome-restore"
                  : "codicon-chrome-maximize"
              } text-[14px]`}
            ></i>
          </button>
          <button
            onClick={handleFloat}
            title="Float as window"
            className="w-6 h-6 flex items-center justify-center rounded-sm text-vsc-text-dim hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
          >
            <i className="codicon codicon-arrow-up text-[14px]"></i>
          </button>
          <button
            onClick={closeTerminal}
            title="Close panel"
            className="w-6 h-6 flex items-center justify-center rounded-sm text-vsc-text-dim hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
          >
            <i className="codicon codicon-close text-[14px]"></i>
          </button>
        </div>
      </div>

      {!isMinimized && (
        <div className="flex-1 flex flex-col min-h-0">{chatBody}</div>
      )}
    </div>
  );
}

export default TerminalPanel;