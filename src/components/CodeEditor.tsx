import React from "react";

export const Keyword = ({ children }: { children: React.ReactNode }) => (
  <span className="text-syntax-keyword">{children}</span>
);

export const Variable = ({ children }: { children: React.ReactNode }) => (
  <span className="text-syntax-variable">{children}</span>
);

export const String = ({ children }: { children: React.ReactNode }) => (
  <span className="text-syntax-string">{children}</span>
);

export const Function = ({ children }: { children: React.ReactNode }) => (
  <span className="text-syntax-function">{children}</span>
);

export const Type = ({ children }: { children: React.ReactNode }) => (
  <span className="text-syntax-type">{children}</span>
);

export const Number = ({ children }: { children: React.ReactNode }) => (
  <span className="text-syntax-number">{children}</span>
);

export const Comment = ({ children }: { children: React.ReactNode }) => (
  <span className="text-syntax-comment italic">
    {"//"}
    {children}
  </span>
);

export const Tag = ({ children }: { children: React.ReactNode }) => (
  <span className="text-syntax-tag">{children}</span>
);

export const Indent = ({
  level = 1,
  children,
}: {
  level?: number;
  children: React.ReactNode;
}) => (
  <div style={{ paddingLeft: `${level * 24}px` }} className="flex">
    {children}
  </div>
);

export const Line = ({
  number,
  children,
  className = "",
}: {
  number?: number;
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={`group flex hover:bg-white/5 transition-colors ${className}`}
    >
      {/* Line Number */}
      <div className="w-12 h-6 shrink-0 flex items-center justify-end pr-4 text-vsc-text-dim select-none border-r border-white/5  group-hover:text-vsc-text">
        {number}
      </div>

      {/* Code Content */}
      <div className="flex-1 px-4 whitespace-pre font-mono">{children}</div>
    </div>
  );
};

interface CodeEditorProps {
  children: React.ReactNode;
  className?: string;
}

const CodeEditor = ({ children, className = "" }: CodeEditorProps) => {
  const linesWithNumbers = React.Children.map(children, (child, index) => {
    if (React.isValidElement(child) && child.type === Line) {
      return React.cloneElement(child as React.ReactElement<{ number?: number }>, {
        number: index + 1,
      });
    }
    return child;
  });

  return (
    <div
      className={`flex flex-col w-full h-full bg-vsc-editor text-vsc-text font-mono text-[14px] leading-relaxed py-4 overflow-hidden ${className}`}
    >
      <div className="flex-1 overflow-auto custom-scrollbar">
        <div className="min-w-max">{linesWithNumbers}</div>
      </div>
    </div>
  );
};

export default CodeEditor;
