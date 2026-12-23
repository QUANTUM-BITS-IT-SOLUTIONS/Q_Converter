import { ArrowRight, AudioLines, FileSpreadsheet, FileText, Film, Image as ImageIcon } from 'lucide-react';
import { CATEGORIES, type ToolCategoryId } from '../data/qbitsData';

interface BentoWorkspaceProps {
  onSelectCategory: (id: ToolCategoryId) => void;
}

function categoryIcon(id: ToolCategoryId) {
  const cls = 'w-4 h-4 shrink-0';
  switch (id) {
    case 'image':
      return <ImageIcon className={cls} />;
    case 'pdf':
      return <FileText className={cls} />;
    case 'document':
      return <FileSpreadsheet className={cls} />;
    case 'video':
      return <Film className={cls} />;
    case 'audio':
      return <AudioLines className={cls} />;
  }
}

function MiniVisual({ id }: { id: ToolCategoryId }) {
  if (id === 'image') {
    return (
      <div className="mt-4 p-3 rounded-[8px] border border-[#e5e9f0] dark:border-[#1f2734] bg-[#f8f9fb] dark:bg-[#0d1117] flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[11.5px] font-mono text-[#475569] dark:text-[#9aa5b5]">
          <span>HEIC</span>
          <span aria-hidden="true">→</span>
          <span className="text-[#111827] dark:text-[#eef2f6] font-medium">JPG / PNG / AVIF</span>
        </div>
        <div className="w-12 h-8 rounded-[5px] checkerboard-bg border border-[#d6dbe3] dark:border-[#2a3342] flex items-center justify-center shrink-0" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="9" r="3.5" fill="#e5484d" />
            <path d="M6.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    );
  }
  if (id === 'pdf') {
    return (
      <div className="mt-4 p-3 rounded-[8px] border border-[#e5e9f0] dark:border-[#1f2734] bg-[#f8f9fb] dark:bg-[#0d1117] flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[11.5px] font-mono text-[#475569] dark:text-[#9aa5b5]">
          <span>PDF</span>
          <span aria-hidden="true">→</span>
          <span className="text-[#111827] dark:text-[#eef2f6] font-medium">Merge · Split · OCR</span>
        </div>
        <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
          <span className="w-4 h-5 rounded-[3px] border border-[#cbd5e1] dark:border-[#2e3848] bg-[#ffffff] dark:bg-[#141a24]" />
          <span className="w-4 h-5 rounded-[3px] border border-[#cbd5e1] dark:border-[#2e3848] bg-[#ffffff] dark:bg-[#141a24]" />
          <span className="text-[#e5484d] text-[10px] font-mono">+</span>
        </div>
      </div>
    );
  }
  if (id === 'document') {
    return (
      <div className="mt-4 p-2.5 rounded-[8px] border border-[#e5e9f0] dark:border-[#1f2734] bg-[#f8f9fb] dark:bg-[#0d1117] font-mono text-[11px] text-[#475569] dark:text-[#9aa5b5] flex items-center justify-between">
        <span>DOCX · XLSX · PPTX · MD</span>
        <span className="text-[#111827] dark:text-[#eef2f6]">→ PDF / CSV</span>
      </div>
    );
  }
  if (id === 'video') {
    return (
      <div className="mt-4 p-2.5 rounded-[8px] border border-[#e5e9f0] dark:border-[#1f2734] bg-[#f8f9fb] dark:bg-[#0d1117] flex items-center justify-between gap-2" aria-hidden="true">
        <span className="font-mono text-[11px] text-[#475569] dark:text-[#9aa5b5]">FFmpeg · 30 fps</span>
        <div className="flex-1 max-w-[110px] h-2 rounded-full bg-[#e2e6ed] dark:bg-[#1f2734] overflow-hidden relative">
          <div className="absolute left-[18%] right-[22%] top-0 bottom-0 bg-[#e5484d] rounded-full" />
        </div>
      </div>
    );
  }
  return (
    <div className="mt-4 p-2.5 rounded-[8px] border border-[#e5e9f0] dark:border-[#1f2734] bg-[#f8f9fb] dark:bg-[#0d1117] flex items-center justify-between gap-3" aria-hidden="true">
      <span className="font-mono text-[11px] text-[#475569] dark:text-[#9aa5b5]">Trim · 192 kbps</span>
      <div className="flex items-end gap-[3px] h-4">
        {[5, 11, 16, 9, 14, 12, 7, 15, 10, 6].map((h, i) => (
          <span
            key={i}
            style={{ height: `${h}px` }}
            className={`w-[3px] rounded-full ${i >= 2 && i <= 7 ? 'bg-[#e5484d]' : 'bg-[#cbd5e1] dark:bg-[#2c3647]'}`}
          />
        ))}
      </div>
    </div>
  );
}

export function BentoWorkspace({ onSelectCategory }: BentoWorkspaceProps) {
  const imageCat = CATEGORIES.find((c) => c.id === 'image')!;
  const pdfCat = CATEGORIES.find((c) => c.id === 'pdf')!;
  const restCats = CATEGORIES.filter((c) => c.id === 'document' || c.id === 'video' || c.id === 'audio');

  return (
    <div className="mt-8 space-y-4">
      {/* Top Marquee Row: Image + PDF (2-column asymmetric prominence) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {[imageCat, pdfCat].map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => onSelectCategory(cat.id)}
            className="group text-left p-6 rounded-[10px] border border-[#e2e6ed] dark:border-[#212835] bg-[#ffffff] dark:bg-[#12161d] hover:border-[#e5484d]/60 transition-colors cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2.5 text-[17px] font-semibold text-[#111827] dark:text-[#eef2f6]">
                  <span className="p-2 rounded-[7px] border border-[#e5e9f0] dark:border-[#222a38] bg-[#f8f9fb] dark:bg-[#161c26] text-[#e5484d]">
                    {categoryIcon(cat.id)}
                  </span>
                  {cat.shortTitle}
                </span>
                <ArrowRight className="w-4 h-4 text-[#64748b] dark:text-[#7f8b9c] transition-transform duration-200 group-hover:translate-x-0.5" />
              </div>
              <p className="mt-3 text-[14px] text-[#475569] dark:text-[#9aa5b5] leading-relaxed">
                {cat.description}
              </p>
              <MiniVisual id={cat.id} />
            </div>

            <ul className="mt-4 pt-3.5 border-t border-[#eef1f5] dark:border-[#1c232e] grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-[13px] text-[#334155] dark:text-[#cbd5e1]">
              {cat.examples.map((ex) => (
                <li key={ex} className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-[#e5484d] shrink-0" aria-hidden="true" />
                  <span className="truncate">{ex}</span>
                </li>
              ))}
            </ul>
          </button>
        ))}
      </div>

      {/* Bottom Row: Document, Video, Audio */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {restCats.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => onSelectCategory(cat.id)}
            className="group text-left p-5 rounded-[10px] border border-[#e2e6ed] dark:border-[#212835] bg-[#ffffff] dark:bg-[#12161d] hover:border-[#e5484d]/60 transition-colors cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-[16px] font-semibold text-[#111827] dark:text-[#eef2f6]">
                  <span className="text-[#e5484d]">{categoryIcon(cat.id)}</span>
                  {cat.shortTitle}
                </span>
                <ArrowRight className="w-4 h-4 text-[#64748b] dark:text-[#7f8b9c] transition-transform duration-200 group-hover:translate-x-0.5" />
              </div>
              <p className="mt-2.5 text-[13.5px] text-[#475569] dark:text-[#9aa5b5] leading-relaxed">
                {cat.description}
              </p>
              <MiniVisual id={cat.id} />
            </div>

            <ul className="mt-4 pt-3.5 border-t border-[#eef1f5] dark:border-[#1c232e] space-y-1.5 text-[13px] text-[#334155] dark:text-[#cbd5e1]">
              {cat.examples.map((ex) => (
                <li key={ex} className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-[#e5484d] shrink-0" aria-hidden="true" />
                  <span>{ex}</span>
                </li>
              ))}
            </ul>
          </button>
        ))}
      </div>
    </div>
  );
}
