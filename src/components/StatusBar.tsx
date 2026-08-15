"use client";

function StatusBar() {
  return (
    <footer className="h-6 flex justify-between items-center bg-vsc-status-bar text-white px-3 text-[12px] select-none shrink-0">
      <div className="flex items-center h-full">
        <div className="px-2 flex items-center h-full hover:bg-[#1f8ad2] cursor-pointer gap-1.5">
          <i className="codicon codicon-source-control text-[14px]"></i> main*
        </div>
        <div className="px-2 flex items-center h-full hover:bg-[#1f8ad2] cursor-pointer gap-1.5">
          <i className="codicon codicon-sync text-[14px]"></i>
        </div>
        <div className="px-2 flex items-center h-full hover:bg-[#1f8ad2] cursor-pointer gap-1.5">
          <i className="codicon codicon-error text-[14px]"></i> 0
          <i className="codicon codicon-warning text-[14px]"></i> 0
        </div>
      </div>
      <div className="flex items-center h-full">
        <div className="px-3 flex items-center h-full hover:bg-[#1f8ad2] cursor-pointer max-sm:hidden">
          Ln 1, Col 1
        </div>
        <div className="px-3 flex items-center h-full hover:bg-[#1f8ad2] cursor-pointer max-sm:hidden">
          Spaces: 2
        </div>
        <div className="px-3 flex items-center h-full hover:bg-[#1f8ad2] cursor-pointer max-sm:hidden">
          UTF-8
        </div>
        <div className="px-3 flex items-center h-full hover:bg-[#1f8ad2] cursor-pointer gap-1">
          <i className="codicon codicon-bracket-dot text-[14px]"></i> TypeScript
        </div>
        <div className="px-3 flex items-center h-full hover:bg-[#1f8ad2] cursor-pointer">
          <i className="codicon codicon-feedback text-[14px]"></i>
        </div>
        <div className="px-3 flex items-center h-full hover:bg-[#1f8ad2] cursor-pointer">
          <i className="codicon codicon-bell text-[14px]"></i>
        </div>
      </div>
    </footer>
  );
}

export default StatusBar;
