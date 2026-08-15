"use client";

import { useEffect, useRef, useState } from "react";
import { ABOUT_DATA } from "../data/about";

interface ChatEntry {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTIONS = [
  "What projects has Harsh built?",
  "How can I contact him?",
  "What are his skills?",
  "Tell me about yourself",
];

function formatLinks(text: string) {
  const parts = text.split(/(https?:\/\/[^\s)]+)/g);
  return parts.map((part, index) =>
    part.startsWith("http://") || part.startsWith("https://") ? (
      <a
        key={index}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        className="text-syntax-string underline decoration-white/20 hover:decoration-primary hover:text-primary transition-colors break-all"
      >
        {part}
      </a>
    ) : (
      <span key={index}>{part}</span>
    ),
  );
}

function ChatTab() {
  const [entries, setEntries] = useState<ChatEntry[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setEntries([
      {
        role: "assistant",
        content:
          "Hello! I'm dothp-ai, the assistant for Harsh Prajapati's portfolio. Ask me about his projects, skills, experience, or how to get in touch. Try the suggestions below, or type /clear to reset the session.",
      },
    ]);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries, isLoading]);

  const sendMessage = async (raw?: string) => {
    const message = (raw ?? input).trim();
    if (!message || isLoading) return;

    if (message === "/clear") {
      setEntries([]);
      setError(null);
      setInput("");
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

  return (
    <div className="flex-1 bg-vsc-editor text-vsc-text font-mono flex flex-col h-full overflow-hidden">
      {/* Terminal Header */}
      <div className="h-9 shrink-0 bg-vsc-sidebar border-b border-vsc-border flex items-center justify-between px-4 select-none">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#ff5f56]"></span>
            <span className="w-3 h-3 rounded-full bg-[#ffbd2e]"></span>
            <span className="w-3 h-3 rounded-full bg-[#27c93f]"></span>
          </div>
          <span className="ml-3 text-vsc-text-dim text-[12px] flex items-center gap-1.5">
            <i className="codicon codicon-terminal text-[13px]"></i>
            dothp-ai — assistant.terminal
          </span>
        </div>
        <span className="text-syntax-comment text-[12px] hidden md:inline">
          {ABOUT_DATA.name}
        </span>
      </div>

      {/* Transcript */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto custom-scrollbar p-4 md:p-6 space-y-4"
      >
        <p className="text-syntax-comment text-[12px]">
          $ dothp-ai --version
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
                  dothp-ai:
                </span>
                <span className="text-vsc-text whitespace-pre-wrap break-words">
                  {formatLinks(entry.content)}
                </span>
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-2">
            <span className="text-syntax-keyword shrink-0 select-none">
              dothp-ai:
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
        <div className="px-4 pb-3 flex flex-wrap gap-2">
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
      <div className="shrink-0 border-t border-vsc-border bg-vsc-editor flex items-center gap-2 px-4 py-3">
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
    </div>
  );
}

export default ChatTab;