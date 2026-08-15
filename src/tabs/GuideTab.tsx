"use client";

interface GuideProps {
  guideId: string;
  guideName: string;
  url: string;
}

function GuideTab({ url, guideName }: GuideProps) {
  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      {/* PREVIEW SECTION  */}
      <div className="w-full mt-4 h-9 bg-vsc-editor flex items-center px-4 justify-between shrink-0 select-none">
        <div className="flex items-center gap-4">
          <a
            href={url}
            target="_blank"
            className="flex items-center gap-2 bg-vsc-editor border border-vsc-border px-3 py-1 rounded-sm text-[12px] text-vsc-text-dim truncate"
          >
            <i className="codicon codicon-globe text-[14px] text-vsc-text-dim cursor-pointer hover:text-on-surface transition-colors"></i>
            <span className="font-mono">{url}</span>
          </a>
        </div>
      </div>
      <div className="p-2 h-full min-h-[60dvh]">
        <iframe
          src={url}
          title={guideName}
          width="100%"
          height="100%"
          style={{
            border: "none",
            borderRadius: "12px",
          }}
        />
      </div>
    </div>
  );
}

export default GuideTab;
