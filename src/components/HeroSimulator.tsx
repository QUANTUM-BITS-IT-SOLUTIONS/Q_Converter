import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  FileText,
  Film,
  FolderOutput,
  GripVertical,
  HardDrive,
  Image as ImageIcon,
  Music,
  RotateCcw,
  Upload,
} from 'lucide-react';
import type { ToolCategoryId } from '../data/qbitsData';

interface SampleFile {
  id: string;
  category: ToolCategoryId;
  fileName: string;
  sizeLabel: string;
  defaultTarget: string;
  targets: string[];
  simDurationMs: number;
}

const SAMPLE_FILES: SampleFile[] = [
  {
    id: 'heic',
    category: 'image',
    fileName: 'IMG_4821.HEIC',
    sizeLabel: '3.8 MB',
    defaultTarget: 'JPG',
    targets: ['JPG', 'PNG', 'WebP', 'AVIF'],
    simDurationMs: 380,
  },
  {
    id: 'pdf',
    category: 'pdf',
    fileName: 'Report_2026.pdf',
    sizeLabel: '6.4 MB',
    defaultTarget: 'Searchable PDF',
    targets: ['Searchable PDF', 'Word (.docx)', 'Compress PDF', 'TXT'],
    simDurationMs: 520,
  },
  {
    id: 'video',
    category: 'video',
    fileName: 'Demo_Clip.mov',
    sizeLabel: '24.5 MB',
    defaultTarget: 'MP4',
    targets: ['MP4', 'WebM', 'GIF', 'MP3'],
    simDurationMs: 640,
  },
  {
    id: 'audio',
    category: 'audio',
    fileName: 'Take_02.wav',
    sizeLabel: '14.2 MB',
    defaultTarget: 'MP3',
    targets: ['MP3', 'FLAC', 'AAC', 'M4A'],
    simDurationMs: 420,
  },
];

interface ActiveJob {
  fileName: string;
  sizeLabel: string;
  category: ToolCategoryId;
  target: string;
  targets: string[];
  simDurationMs: number;
}

interface HeroSimulatorProps {
  onInspectCategory: (category: ToolCategoryId) => void;
}

function fileIcon(category: ToolCategoryId) {
  const cls = 'w-3.5 h-3.5 shrink-0';
  switch (category) {
    case 'image':
      return <ImageIcon className={cls} />;
    case 'pdf':
    case 'document':
      return <FileText className={cls} />;
    case 'video':
      return <Film className={cls} />;
    case 'audio':
      return <Music className={cls} />;
  }
}

function buildOutputFilename(fileName: string, target: string): string {
  const base = fileName.includes('.') ? fileName.slice(0, fileName.lastIndexOf('.')) : fileName;
  const t = target.toLowerCase();
  if (t.includes('word')) return `${base}.docx`;
  if (t.includes('searchable')) return `${base}_ocr.pdf`;
  if (t.includes('compress')) return `${base}_compressed.pdf`;
  return `${base}.${t.replace(/[^a-z0-9]/g, '') || 'out'}`;
}

function inferFromLocalFile(file: File): ActiveJob {
  const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
  const sizeMB = file.size >= 1024 * 1024
    ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
    : `${Math.max(1, Math.round(file.size / 1024))} KB`;

  if (['heic', 'heif', 'jpg', 'jpeg', 'png', 'webp', 'avif', 'svg'].includes(ext)) {
    return {
      fileName: file.name,
      sizeLabel: sizeMB,
      category: 'image',
      target: ext === 'png' ? 'WebP' : 'PNG',
      targets: ['JPG', 'PNG', 'WebP', 'AVIF'],
      simDurationMs: 390,
    };
  }
  if (ext === 'pdf') {
    return {
      fileName: file.name,
      sizeLabel: sizeMB,
      category: 'pdf',
      target: 'Compress PDF',
      targets: ['Searchable PDF', 'Word (.docx)', 'Compress PDF', 'TXT'],
      simDurationMs: 500,
    };
  }
  if (['mp4', 'mov', 'webm', 'mkv', 'avi', 'html'].includes(ext)) {
    return {
      fileName: file.name,
      sizeLabel: sizeMB,
      category: 'video',
      target: 'MP4',
      targets: ['MP4', 'WebM', 'GIF', 'MP3'],
      simDurationMs: 620,
    };
  }
  if (['mp3', 'wav', 'aac', 'flac', 'ogg', 'm4a'].includes(ext)) {
    return {
      fileName: file.name,
      sizeLabel: sizeMB,
      category: 'audio',
      target: ext === 'mp3' ? 'WAV' : 'MP3',
      targets: ['MP3', 'WAV', 'FLAC', 'AAC'],
      simDurationMs: 410,
    };
  }
  return {
    fileName: file.name,
    sizeLabel: sizeMB,
    category: 'document',
    target: 'PDF',
    targets: ['PDF', 'TXT', 'CSV', 'HTML'],
    simDurationMs: 450,
  };
}

export function HeroSimulator({ onInspectCategory }: HeroSimulatorProps) {
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [isOverDropzone, setIsOverDropzone] = useState(false);
  const [activeJob, setActiveJob] = useState<ActiveJob | null>(null);
  const [status, setStatus] = useState<'idle' | 'converting' | 'done'>('idle');
  const [progress, setProgress] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const cancelAnimation = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  useEffect(() => cancelAnimation, []);

  const runSimulation = (job: ActiveJob) => {
    cancelAnimation();
    setActiveJob(job);
    setStatus('converting');
    setProgress(0);
    setElapsedMs(0);

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      setProgress(100);
      setElapsedMs(job.simDurationMs);
      setStatus('done');
      return;
    }

    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / job.simDurationMs) * 100));
      setProgress(pct);
      setElapsedMs(Math.min(job.simDurationMs, Math.round(elapsed)));
      if (elapsed < job.simDurationMs) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        setElapsedMs(job.simDurationMs);
        setStatus('done');
        rafRef.current = null;
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  const triggerSample = (sample: SampleFile, customTarget?: string) => {
    runSimulation({
      fileName: sample.fileName,
      sizeLabel: sample.sizeLabel,
      category: sample.category,
      target: customTarget ?? sample.defaultTarget,
      targets: sample.targets,
      simDurationMs: sample.simDurationMs,
    });
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsOverDropzone(false);
    setDraggingId(null);

    const sampleId = e.dataTransfer.getData('text/qbits-sample-id');
    if (sampleId) {
      const found = SAMPLE_FILES.find((s) => s.id === sampleId);
      if (found) {
        triggerSample(found);
        return;
      }
    }

    const droppedFiles = e.dataTransfer.files;
    if (droppedFiles && droppedFiles.length > 0) {
      runSimulation(inferFromLocalFile(droppedFiles[0]));
    }
  };

  const handleReset = () => {
    cancelAnimation();
    setActiveJob(null);
    setStatus('idle');
    setProgress(0);
    setElapsedMs(0);
  };

  const outputName = activeJob ? buildOutputFilename(activeJob.fileName, activeJob.target) : '';

  return (
    <div className="surface-elevated rounded-[10px] border border-[#d0d6e0] dark:border-[#262f3e] bg-[#ffffff] dark:bg-[#11161f] p-5">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#e5e9f0] dark:border-[#1e2530]">
        <div>
          <div className="text-[13px] font-semibold text-[#111827] dark:text-[#eef2f6]">
            Local conversion sandbox
          </div>
          <div className="text-[11px] text-[#64748b] dark:text-[#8b96a7]">
            Drag a sample file or pick one from your PC
          </div>
        </div>
        <span className="text-[11px] font-mono text-[#16a34a] dark:text-[#4ade80] tabular-nums shrink-0">
          0 KB uploaded
        </span>
      </div>

      {/* Draggable Sample Files Tray */}
      <div className="mt-3">
        <div className="text-[11px] font-medium text-[#475569] dark:text-[#9aa5b5] mb-1.5">
          Sample files (drag into dropzone or click):
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {SAMPLE_FILES.map((sample) => {
            const isDragging = draggingId === sample.id;
            const isActive = activeJob?.fileName === sample.fileName;
            return (
              <button
                key={sample.id}
                type="button"
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/qbits-sample-id', sample.id);
                  e.dataTransfer.effectAllowed = 'copy';
                  setDraggingId(sample.id);
                }}
                onDragEnd={() => {
                  setDraggingId(null);
                  setIsOverDropzone(false);
                }}
                onClick={() => triggerSample(sample)}
                className={`group flex items-center justify-between gap-1.5 px-2.5 py-2 rounded-[7px] border text-left transition-all cursor-grab active:cursor-grabbing ${
                  isDragging
                    ? 'opacity-50 scale-[0.98] border-[#e5484d]'
                    : isActive
                    ? 'border-[#e5484d]/55 bg-[#e5484d]/8 text-[#111827] dark:text-[#eef2f6]'
                    : 'border-[#e2e6ed] dark:border-[#202835] bg-[#f8f9fb] dark:bg-[#141923] text-[#334155] dark:text-[#cbd5e1] hover:border-[#94a3b8] dark:hover:border-[#3b475c]'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-[#e5484d] shrink-0">{fileIcon(sample.category)}</span>
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] font-medium truncate">
                      {sample.fileName}
                    </div>
                    <div className="text-[10px] text-[#64748b] dark:text-[#8b96a7] tabular-nums">
                      {sample.sizeLabel} → {sample.defaultTarget}
                    </div>
                  </div>
                </div>
                <GripVertical className="w-3.5 h-3.5 text-[#94a3b8] dark:text-[#5c687a] shrink-0" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Dropzone & Simulation Stage */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          e.dataTransfer.dropEffect = 'copy';
          if (!isOverDropzone) setIsOverDropzone(true);
        }}
        onDragLeave={() => setIsOverDropzone(false)}
        onDrop={handleDrop}
        className={`mt-3 rounded-[8px] border-[1.5px] border-dashed p-3.5 transition-colors ${
          isOverDropzone
            ? 'border-[#e5484d] bg-[#e5484d]/10'
            : 'border-[#cbd5e1] dark:border-[#283244] bg-[#f8f9fb] dark:bg-[#0d1117]'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          className="sr-only"
          aria-label="Choose a local file to simulate conversion"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) runSimulation(inferFromLocalFile(f));
            e.target.value = '';
          }}
        />

        {status === 'idle' || !activeJob ? (
          <div className="py-3 text-center">
            <div className="inline-flex items-center justify-center w-9 h-9 rounded-[8px] border border-[#e2e6ed] dark:border-[#212936] bg-[#ffffff] dark:bg-[#141923] text-[#e5484d] mb-2">
              <Upload className="w-4 h-4" />
            </div>
            <div className="text-[12.5px] font-medium text-[#111827] dark:text-[#eef2f6]">
              {isOverDropzone ? 'Release to convert locally' : 'Drop a sample file here'}
            </div>
            <p className="mt-0.5 text-[11px] text-[#64748b] dark:text-[#8b96a7]">
              or{' '}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="text-[#c9353a] dark:text-[#ff787c] font-semibold hover:underline cursor-pointer"
              >
                select a file from your PC
              </button>{' '}
              (stays in your browser)
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-[12px]">
              <div className="flex items-center gap-2 min-w-0">
                <HardDrive className="w-3.5 h-3.5 text-[#6366f1] shrink-0" />
                <span className="font-mono text-[11.5px] font-medium text-[#111827] dark:text-[#eef2f6] truncate">
                  {activeJob.fileName}
                </span>
                <span className="text-[11px] text-[#64748b] dark:text-[#8b96a7] tabular-nums shrink-0">
                  ({activeJob.sizeLabel})
                </span>
              </div>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset file drop simulation"
                className="inline-flex items-center gap-1 text-[11px] text-[#64748b] dark:text-[#8b96a7] hover:text-[#111827] dark:hover:text-white cursor-pointer shrink-0"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>

            {/* Target format selector */}
            <div className="flex flex-wrap items-center gap-1">
              <span className="text-[10.5px] text-[#64748b] dark:text-[#8b96a7] mr-1">Target:</span>
              {activeJob.targets.map((t) => {
                const chosen = activeJob.target === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => runSimulation({ ...activeJob, target: t })}
                    className={`px-2 py-0.5 rounded-[5px] text-[10.5px] font-medium transition-colors cursor-pointer ${
                      chosen
                        ? 'bg-[#e5484d] text-white'
                        : 'border border-[#d6dbe3] dark:border-[#252e3d] bg-[#ffffff] dark:bg-[#141923] text-[#475569] dark:text-[#9aa5b5] hover:text-[#111827] dark:hover:text-white'
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>

            {/* Progress bar */}
            <div className="w-full h-1.5 rounded-full bg-[#e2e6ed] dark:bg-[#1c2330] overflow-hidden">
              <div
                className={`h-full transition-colors ${
                  status === 'done' ? 'bg-[#16a34a] dark:bg-[#4ade80]' : 'bg-[#e5484d]'
                }`}
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* 3-Step Execution Ledger */}
            <div className="grid grid-cols-3 gap-1.5 pt-0.5 text-[10px] font-mono tabular-nums text-[#64748b] dark:text-[#8b96a7]">
              <span className="text-[#16a34a] dark:text-[#4ade80]">1. Disk read</span>
              <span className={progress >= 50 ? 'text-[#16a34a] dark:text-[#4ade80]' : ''}>2. Local CPU</span>
              <span className={status === 'done' ? 'text-[#16a34a] dark:text-[#4ade80]' : ''}>3. Output saved</span>
            </div>

            {/* Status output */}
            <div className="flex items-center justify-between gap-2 text-[11.5px] pt-1 border-t border-[#e5e9f0] dark:border-[#1c2430]">
              {status === 'converting' ? (
                <>
                  <span className="text-[#475569] dark:text-[#9aa5b5]">
                    Converting locally...
                  </span>
                  <span className="font-mono tabular-nums text-[#111827] dark:text-[#eef2f6]">
                    {progress}% · {(elapsedMs / 1000).toFixed(2)}s
                  </span>
                </>
              ) : (
                <>
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#16a34a] dark:text-[#4ade80] min-w-0">
                    <FolderOutput className="w-3.5 h-3.5 shrink-0" />
                    <span className="font-mono text-[11px] truncate">{outputName}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#16a34a] dark:text-[#4ade80] tabular-nums shrink-0">
                    <Check className="w-3 h-3" />
                    {(elapsedMs / 1000).toFixed(2)}s · Local only
                  </span>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Footer link to inspect inside desktop mockup */}
      <div className="mt-3 flex items-center justify-between gap-2 text-[11.5px]">
        <span className="text-[#64748b] dark:text-[#8b96a7] truncate">
          Simulated preview · Real files never leave your PC
        </span>
        <button
          type="button"
          onClick={() => onInspectCategory(activeJob?.category ?? 'image')}
          className="inline-flex items-center gap-1 text-[#c9353a] dark:text-[#ff787c] font-semibold whitespace-nowrap shrink-0 hover:underline cursor-pointer"
        >
          <span>Open in preview</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
