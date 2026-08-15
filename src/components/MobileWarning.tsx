"use client";

interface MobileWarningProps {
  onDismiss: () => void;
}

function MobileWarning({
  onDismiss,
}: MobileWarningProps) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-vsc-editor/50 z-500 select-none p-6">
      <div className="w-full max-w-sm bg-vsc-editor border border-vsc-border flex flex-col font-body">
        {/* Header */}
        <div className="bg-surface-container px-3 py-1.5 border-b border-outline-variant flex justify-between items-center font-label">
          <span className="text-[10px] font-bold tracking-widest text-vsc-text-dim uppercase">
            SYSTEM_ALERT_DIALOG
          </span>

          <div className="flex gap-1.5">
            <div className="w-2 h-2 bg-outline-variant"></div>
            <div className="w-2 h-2 bg-outline"></div>
            <div className="w-2 h-2 bg-primary"></div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          {/* Title */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-primary font-headline font-bold tracking-tight">
              <span className="font-mono">&gt;</span>
              <span className="uppercase">system_warning</span>
            </div>

            {/* Content */}
            <div className="flex items-start gap-3 mt-4">
              <span className="codicon codicon-warning text-primary text-xl"></span>

              <div className="space-y-2 text-sm leading-relaxed tracking-tight text-on-surface font-body">
                <p className="font-medium capitalize">desktop environment recommended</p>

                <p className="text-on-surface-variant">
                  this interface is optimized for larger screens. mobile
                  experience may be limited.
                </p>
              </div>
            </div>
          </div>

          {/* Terminal Prompt */}
          <div className="pt-4 border-t border-outline-variant font-mono">
            <div className="text-primary font-medium flex items-center">
              <span>&gt; continue anyway</span>
              <span className="terminal-cursor ml-1"></span>
            </div>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-3 mt-6 font-label">
            <button
              onClick={onDismiss}
              className="bg-primary text-white font-bold py-3 text-xs tracking-[0.2em] transition-all duration-100 hover:bg-primary-dim active:scale-95 flex items-center justify-center gap-2"
            >
              [Y] CONTINUE
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 pb-4 flex justify-between items-center opacity-50 font-mono text-vsc-text-dim">
          <span className="text-[8px] tracking-[0.3em]">REF_ID: 0092-AX</span>
          <span className="text-[8px] tracking-[0.3em]">SECURE_LINK: YES</span>
        </div>
      </div>
    </div>
  );
}

export default MobileWarning;
