import { useState } from 'react';
import { AI_MODELS } from '../data/qbitsData';

export function AiCutoutPreview() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [showCutout, setShowCutout] = useState(true);
  const selected = AI_MODELS[selectedIdx];

  return (
    <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      {/* Interactive Visual Cutout Preview */}
      <div className="lg:col-span-5 p-5 rounded-[10px] border border-[#e2e6ed] dark:border-[#212835] bg-[#ffffff] dark:bg-[#12161d] flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-[13px] font-semibold text-[#111827] dark:text-[#eef2f6]">
              Local PNG cutout preview
            </span>
            <div className="inline-flex p-0.5 rounded-[7px] border border-[#d6dbe3] dark:border-[#262e3b] bg-[#f8f9fb] dark:bg-[#0d1117]">
              <button
                type="button"
                onClick={() => setShowCutout(false)}
                className={`px-2.5 py-1 rounded-[5px] text-[11px] font-medium cursor-pointer transition-colors ${
                  !showCutout
                    ? 'bg-[#e5484d] text-white'
                    : 'text-[#475569] dark:text-[#9aa5b5]'
                }`}
              >
                Original
              </button>
              <button
                type="button"
                onClick={() => setShowCutout(true)}
                className={`px-2.5 py-1 rounded-[5px] text-[11px] font-medium cursor-pointer transition-colors ${
                  showCutout
                    ? 'bg-[#e5484d] text-white'
                    : 'text-[#475569] dark:text-[#9aa5b5]'
                }`}
              >
                Transparent PNG
              </button>
            </div>
          </div>

          {/* Pure CSS/SVG Visual Stage */}
          <div
            className={`h-[190px] rounded-[8px] border border-[#e2e6ed] dark:border-[#212835] flex items-center justify-center relative overflow-hidden transition-colors ${
              showCutout
                ? 'checkerboard-bg'
                : 'bg-gradient-to-br from-[#cbd5e1] via-[#94a3b8] to-[#64748b] dark:from-[#1e293b] dark:via-[#334155] dark:to-[#0f172a]'
            }`}
          >
            {!showCutout && (
              <svg
                className="absolute inset-0 w-full h-full opacity-45"
                viewBox="0 0 320 190"
                fill="none"
                aria-hidden="true"
              >
                <rect x="20" y="24" width="76" height="96" rx="4" fill="#475569" />
                <rect x="218" y="34" width="84" height="86" rx="4" fill="#334155" />
                <path d="M0 148 H320 V190 H0 Z" fill="#1e293b" />
              </svg>
            )}

            {/* Crisp Subject Silhouette */}
            <svg width="112" height="128" viewBox="0 0 112 128" fill="none" aria-hidden="true" className="relative z-10">
              <circle cx="56" cy="40" r="21" fill="#6366f1" />
              <path
                d="M20 114C20 88.5949 36.1177 68 56 68C75.8823 68 92 88.5949 92 114V118H20V114Z"
                fill="#4f46e5"
              />
              <circle cx="56" cy="40" r="21" stroke={showCutout ? '#e5484d' : 'transparent'} strokeWidth="1.5" strokeDasharray="3 3" />
            </svg>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-[#eef1f5] dark:border-[#1c232e] flex items-center justify-between text-[12px] text-[#64748b] dark:text-[#8b96a7] tabular-nums">
          <span>Active model: {selected.name} ({selected.size})</span>
          <span>Processed on PC</span>
        </div>
      </div>

      {/* 3 Selectable Model Cards */}
      <div className="lg:col-span-7 grid grid-cols-1 gap-3">
        {AI_MODELS.map((model, idx) => {
          const active = idx === selectedIdx;
          return (
            <button
              key={model.name}
              type="button"
              onClick={() => {
                setSelectedIdx(idx);
                setShowCutout(true);
              }}
              className={`text-left p-5 rounded-[10px] border transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                active
                  ? 'border-[#e5484d]/60 bg-[#ffffff] dark:bg-[#12161d]'
                  : 'border-[#e2e6ed] dark:border-[#212835] bg-[#ffffff] dark:bg-[#12161d] hover:border-[#94a3b8] dark:hover:border-[#374357]'
              }`}
            >
              <div className="max-w-[460px]">
                <div className="flex items-baseline gap-3">
                  <h3 className="text-[16px] font-semibold text-[#111827] dark:text-[#eef2f6]">
                    {model.name}
                  </h3>
                  <span className="text-[13px] font-mono tabular-nums font-semibold text-[#e5484d]">
                    {model.size}
                  </span>
                </div>
                <p className="mt-1.5 text-[13.5px] text-[#475569] dark:text-[#9aa5b5] leading-relaxed">
                  {model.detail}
                </p>
              </div>
              <div className="text-[12px] text-[#64748b] dark:text-[#8f9bad] whitespace-nowrap shrink-0">
                {model.badge}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
