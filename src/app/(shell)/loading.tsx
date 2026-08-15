export default function ShellLoading() {
  return (
    <div className="flex-1 flex items-center justify-center h-full bg-vsc-editor">
      <div className="flex flex-col items-center gap-4 text-vsc-text-dim">
        <i className="codicon codicon-loading text-[28px] text-primary animate-spin" />
        <span className="flex items-center gap-2 text-[12px] font-mono tracking-wider">
          <span className="text-syntax-comment">▸</span>
          <span>loading file…</span>
        </span>
      </div>
    </div>
  );
}
