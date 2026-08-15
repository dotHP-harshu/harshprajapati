"use client";

import React from "react";

function renderLinks(text: string, key: string): React.ReactNode[] {
  const parts = text.split(/(https?:\/\/[^\s)]+)/g);
  return parts.map((part, index) =>
    /^https?:\/\//.test(part) ? (
      <a
        key={`${key}-l-${index}`}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        className="text-syntax-string underline decoration-white/20 hover:decoration-primary hover:text-primary transition-colors break-all"
      >
        {part}
      </a>
    ) : (
      <span key={`${key}-l-${index}`}>{part}</span>
    ),
  );
}

function renderInline(text: string, key: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  let k = 0;

  const codeParts = text.split(/(`[^`]+`)/g);
  codeParts.forEach((part) => {
    if (/^`[^`]+`$/.test(part)) {
      out.push(
        <code
          key={`${key}-c-${k++}`}
          className="bg-surface-container-low text-syntax-type px-1 py-0.5 rounded-sm font-mono text-[0.92em]"
        >
          {part.slice(1, -1)}
        </code>,
      );
      return;
    }

    const boldParts = part.split(/(\*\*[^*]+\*\*)/g);
    boldParts.forEach((bp) => {
      if (/^\*\*[^*]+\*\*$/.test(bp)) {
        out.push(
          <strong key={`${key}-b-${k++}`} className="text-on-surface font-semibold">
            {renderInline(bp.slice(2, -2), `${key}-b-${k}`)}
          </strong>,
        );
        return;
      }

      const italicParts = bp.split(/(\*[^*]+\*)/g);
      italicParts.forEach((ip) => {
        if (/^\*[^*]+\*$/.test(ip)) {
          out.push(
            <em key={`${key}-i-${k++}`} className="italic">
              {ip.slice(1, -1)}
            </em>,
          );
          return;
        }
        out.push(...renderLinks(ip, `${key}-t-${k++}`));
      });
    });
  });

  return out;
}

interface MarkdownProps {
  text: string;
}

function Markdown({ text }: MarkdownProps) {
  const lines = text.split("\n");

  const blocks: React.ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (key: number) => {
    if (listItems.length === 0) return;
    blocks.push(
      <ul key={`list-${key}`} className="list-disc pl-5 space-y-1 my-1">
        {listItems.map((item, i) => (
          <li key={i} className="whitespace-pre-wrap break-words">
            {renderInline(item, `li-${key}-${i}`)}
          </li>
        ))}
      </ul>,
    );
    listItems = [];
  };

  lines.forEach((line, index) => {
    const trimmed = line.trim();
    const listMatch = trimmed.match(/^[-*]\s+(.*)$/);
    if (listMatch) {
      listItems.push(listMatch[1]);
      return;
    }
    flushList(index);
    if (trimmed.length === 0) {
      blocks.push(<div key={`sp-${index}`} className="h-2" />);
      return;
    }
    blocks.push(
      <p key={`p-${index}`} className="whitespace-pre-wrap break-words">
        {renderInline(trimmed, `p-${index}`)}
      </p>,
    );
  });
  flushList(lines.length + 1);

  return <div>{blocks}</div>;
}

export default Markdown;
