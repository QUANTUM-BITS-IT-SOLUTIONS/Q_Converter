import { ArrowRight, FolderCheck, HardDrive, KeyRound, Laptop, ShieldCheck } from 'lucide-react';

export function PrivacyArchitectureDiagram() {
  return (
    <div className="surface-elevated mt-8 rounded-[10px] border border-[#d0d6e0] dark:border-[#242c38] bg-[#ffffff] dark:bg-[#12161d] overflow-hidden">
      {/* Top Blueprint Header */}
      <div className="px-5 py-3 border-b border-[#e5e9f0] dark:border-[#1e2530] bg-[#f8f9fb] dark:bg-[#141923] flex flex-wrap items-center justify-between gap-2 text-[12px]">
        <span className="inline-flex items-center gap-2 font-semibold text-[#111827] dark:text-[#eef2f6]">
          <ShieldCheck className="w-4 h-4 text-[#16a34a] dark:text-[#4ade80]" />
          <span>Execution boundary overview</span>
        </span>
        <span className="font-mono text-[11px] text-[#64748b] dark:text-[#8b96a7]">
          Local Windows PC vs. Licensing Check
        </span>
      </div>

      <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Local File Boundary */}
        <div className="lg:col-span-8 p-4 rounded-[9px] border border-[#16a34a]/25 bg-[#f8fbf9] dark:bg-[#0e1512]">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-[12px] font-semibold text-[#111827] dark:text-[#eef2f6]">
              On your Windows PC (offline-capable)
            </span>
            <span className="font-mono text-[11px] text-[#16a34a] dark:text-[#4ade80] tabular-nums">
              0 bytes uploaded
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-11 gap-2.5 items-center">
            <div className="sm:col-span-3 p-3.5 rounded-[8px] border border-[#d6dbe3] dark:border-[#222d27] bg-[#ffffff] dark:bg-[#121815]">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-[#111827] dark:text-[#eef2f6]">
                <Laptop className="w-4 h-4 text-[#6366f1] shrink-0" />
                <span>Source files</span>
              </div>
              <p className="mt-1 text-[11.5px] text-[#64748b] dark:text-[#8b96a7]">
                Images, PDFs, Office docs, video, audio
              </p>
            </div>

            <div className="hidden sm:flex sm:col-span-1 justify-center text-[#16a34a] dark:text-[#4ade80]">
              <ArrowRight className="w-4 h-4" />
            </div>

            <div className="sm:col-span-3 p-3.5 rounded-[8px] border border-[#16a34a]/40 bg-[#ffffff] dark:bg-[#121c17]">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-[#111827] dark:text-[#eef2f6]">
                <HardDrive className="w-4 h-4 text-[#16a34a] dark:text-[#4ade80] shrink-0" />
                <span>Local engine</span>
              </div>
              <p className="mt-1 text-[11.5px] text-[#475569] dark:text-[#9aa5b5]">
                FFmpeg, OCR &amp; optional AI models on CPU
              </p>
            </div>

            <div className="hidden sm:flex sm:col-span-1 justify-center text-[#16a34a] dark:text-[#4ade80]">
              <ArrowRight className="w-4 h-4" />
            </div>

            <div className="sm:col-span-3 p-3.5 rounded-[8px] border border-[#d6dbe3] dark:border-[#222d27] bg-[#ffffff] dark:bg-[#121815]">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-[#111827] dark:text-[#eef2f6]">
                <FolderCheck className="w-4 h-4 text-[#16a34a] dark:text-[#4ade80] shrink-0" />
                <span>Output folder</span>
              </div>
              <p className="mt-1 text-[11.5px] text-[#64748b] dark:text-[#8b96a7]">
                Written directly to your chosen folder
              </p>
            </div>
          </div>
        </div>

        {/* Separate License Verification */}
        <div className="lg:col-span-4 p-4 rounded-[9px] border border-dashed border-[#cbd5e1] dark:border-[#2c3647] bg-[#f8f9fb] dark:bg-[#141923] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-[12px] font-semibold text-[#111827] dark:text-[#eef2f6]">
                Separate license check
              </span>
              <span className="font-mono text-[11px] text-[#64748b] dark:text-[#8b96a7] tabular-nums">
                15-day grace
              </span>
            </div>
            <div className="flex items-center gap-2 text-[13px] font-semibold text-[#111827] dark:text-[#eef2f6]">
              <KeyRound className="w-4 h-4 text-[#e5484d] shrink-0" />
              <span>Qbits Licensing Service</span>
            </div>
            <p className="mt-2 text-[12px] text-[#475569] dark:text-[#9aa5b5] leading-relaxed">
              Verifies license status and stores a local session with Windows or macOS. Never receives files, file contents, or PDF passwords.
            </p>
          </div>
          <div className="mt-3 pt-2.5 border-t border-[#e2e6ed] dark:border-[#212936] text-[11px] font-mono text-[#64748b] dark:text-[#8b96a7]">
            Offline window: up to 15 days
          </div>
        </div>
      </div>
    </div>
  );
}
