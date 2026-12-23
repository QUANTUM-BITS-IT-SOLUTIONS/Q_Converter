import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  AudioLines,
  Check,
  ChevronRight,
  Clock,
  FileSpreadsheet,
  FileText,
  Film,
  FolderOpen,
  Home,
  Image as ImageIcon,
  Info,
  Lock,
  Pause,
  Play,
  Search,
  Settings,
} from 'lucide-react';
import { QLogo } from './QLogo';
import type { ToolCategoryId } from '../data/qbitsData';

export type MockupSectionId =
  | 'home'
  | 'image'
  | 'pdf'
  | 'document'
  | 'video'
  | 'audio'
  | 'history'
  | 'settings'
  | 'about';

interface AppMockupProps {
  theme: 'dark' | 'light';
  onThemeChange: (next: 'dark' | 'light') => void;
  focusCategory?: { id: ToolCategoryId; nonce: number } | null;
}

const SIDEBAR_SECTIONS: { id: MockupSectionId; label: string; group?: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'image', label: 'Image Converter', group: 'CONVERT' },
  { id: 'pdf', label: 'PDF Tools', group: 'CONVERT' },
  { id: 'document', label: 'Document Converter', group: 'CONVERT' },
  { id: 'video', label: 'Video Converter', group: 'CONVERT' },
  { id: 'audio', label: 'Audio Converter', group: 'CONVERT' },
  { id: 'history', label: 'Conversion History', group: 'LIBRARY' },
  { id: 'settings', label: 'Settings', group: 'APP' },
  { id: 'about', label: 'About', group: 'APP' },
];

const CYCLE_ORDER: MockupSectionId[] = [
  'home',
  'image',
  'pdf',
  'document',
  'video',
  'audio',
  'history',
  'settings',
  'about',
];

const TOOL_CARDS: Record<
  ToolCategoryId,
  { title: string; subtitle: string; items: { title: string; desc: string; sampleInput: string; options: string[] }[] }
> = {
  image: {
    title: 'Image Converter',
    subtitle: 'Convert HEIC, JPG, PNG, and WebP locally, including batches.',
    items: [
      { title: 'HEIC to JPG / PNG', desc: 'Convert iPhone HEIC and HEIF photos.', sampleInput: 'IMG_4821.HEIC', options: ['Output: JPG (Quality 90%)', 'Preserve EXIF metadata: Optional'] },
      { title: 'AI Background Remover', desc: 'Cut out a subject on this PC and save a PNG.', sampleInput: 'Product_Photo.png', options: ['Model: Fast (~5 MB, offline)', 'Output: Transparent PNG'] },
      { title: 'JPG to PNG / WebP', desc: 'Convert JPEG images to PNG or WebP.', sampleInput: 'Hero_Shot.jpg', options: ['Output: WebP', 'Quality: 85%'] },
      { title: 'Batch Image Conversion', desc: 'Convert a folder of images to one output format.', sampleInput: '12 selected images', options: ['Target format: WebP', 'Output folder: Documents\\Qbits Converter'] },
      { title: 'Image Resize', desc: 'Resize images with optional aspect-ratio lock.', sampleInput: 'Banner_4K.png', options: ['Width: 1920 px', 'Aspect-ratio lock: On'] },
      { title: 'Image Compress', desc: 'Compress images with adjustable quality and format.', sampleInput: 'Catalog_03.jpg', options: ['Quality: 80%', 'Format: JPG'] },
      { title: 'Image to WebP', desc: 'Convert common image formats to WebP.', sampleInput: 'Diagram.png', options: ['WebP quality: 85%', 'Local pass'] },
      { title: 'Image to AVIF', desc: 'Convert common image formats to AVIF.', sampleInput: 'Studio_Shot.png', options: ['Format: AVIF', 'Local pass'] },
      { title: 'SVG to PNG', desc: 'Render SVG files to PNG with custom dimensions.', sampleInput: 'Logo_Mark.svg', options: ['Width: 1024 px', 'Scale: 2x'] },
    ],
  },
  pdf: {
    title: 'PDF Tools',
    subtitle: 'Turn PDFs into other files, merge or split them, and compress them.',
    items: [
      { title: 'PDF to Word', desc: 'Convert a PDF into an editable Word document.', sampleInput: 'Proposal_2026.pdf', options: ['Output: Proposal_2026.docx', 'Local extraction'] },
      { title: 'PDF to Excel', desc: 'Pull PDF tables and text into a workbook.', sampleInput: 'Invoice_Batch.pdf', options: ['Output: Invoice_Batch.xlsx', 'Table detection: On'] },
      { title: 'PDF to JPG / PNG', desc: 'Export each PDF page as a JPG or PNG image.', sampleInput: 'Deck_Final.pdf', options: ['Format: PNG', 'JPEG quality: 85%'] },
      { title: 'Merge PDF', desc: 'Combine the selected PDFs into one file, in order.', sampleInput: '3 PDF files selected', options: ['Order: Drag or sort list', 'Output: Merged.pdf'] },
      { title: 'Compress PDF', desc: 'Rewrite a PDF so it takes less space.', sampleInput: 'Quarterly_Report.pdf', options: ['Compression: Balanced', 'Local rewrite'] },
      { title: 'Split PDF', desc: 'Save each page to its own PDF, or extract page ranges.', sampleInput: 'Handbook.pdf', options: ['Mode: Page ranges (1-4, 5-12)', 'Output: Separate PDFs'] },
      { title: 'Protect PDF', desc: 'Set password protection and document permissions.', sampleInput: 'Contract.pdf', options: ['Password stays on this PC', 'Permissions: Print allowed'] },
      { title: 'PDF to Searchable PDF', desc: 'Add an OCR text layer to scanned pages.', sampleInput: 'Scanned_Form.pdf', options: ['OCR: Local engine', 'Existing text preserved'] },
      { title: 'PDF to TXT (OCR Fallback)', desc: 'Extract text from PDF and write plain TXT output.', sampleInput: 'Archive_Scan.pdf', options: ['Fallback OCR: Enabled', 'Output: .txt'] },
    ],
  },
  document: {
    title: 'Document Converter',
    subtitle: 'Convert Office documents on this computer.',
    items: [
      { title: 'Word to PDF', desc: 'Convert DOC and DOCX files to PDF.', sampleInput: 'Brief_v2.docx', options: ['Output: Brief_v2.pdf', 'Local conversion'] },
      { title: 'XLSX to CSV', desc: 'Export each worksheet in an Excel workbook to CSV.', sampleInput: 'Ledger_Q4.xlsx', options: ['Mode: One CSV per sheet', 'Encoding: UTF-8'] },
      { title: 'PPTX to PDF', desc: 'Convert PowerPoint PPTX slides to PDF.', sampleInput: 'Overview_Deck.pptx', options: ['Output: Overview_Deck.pdf', 'Local render'] },
      { title: 'DOCX to TXT', desc: 'Extract the text of a Word document into plain TXT.', sampleInput: 'Notes.docx', options: ['Output: Notes.txt', 'Plain text'] },
      { title: 'Image to Searchable Text', desc: 'Extract searchable text from images (OCR).', sampleInput: 'Receipt_Scan.png', options: ['Local OCR', 'Output: .txt'] },
      { title: 'JSON to CSV', desc: 'Flatten JSON and export as CSV columns.', sampleInput: 'Records.json', options: ['Flatten nested keys: On', 'Output: Records.csv'] },
      { title: 'CSV to JSON / XLSX', desc: 'Convert CSV rows into JSON records or Excel.', sampleInput: 'Customers.csv', options: ['Target: JSON or XLSX', 'Local parse'] },
      { title: 'Markdown to PDF / HTML', desc: 'Convert Markdown notes into PDF or HTML.', sampleInput: 'Release_Notes.md', options: ['Target: PDF', 'Clean typography'] },
      { title: 'PPTX to Images', desc: 'Export PowerPoint slides as PNG or JPG images.', sampleInput: 'Slides.pptx', options: ['Format: PNG', '1 image per slide'] },
    ],
  },
  video: {
    title: 'Video Converter',
    subtitle: 'Record HTML to MP4, or convert video files with FFmpeg.',
    items: [
      { title: 'HTML to MP4', desc: 'Record an HTML project to H.264 MP4 with built-in recorder.', sampleInput: 'Animation.html', options: ['Resolution: 1920×1080', 'Frame rate: 30 fps · Duration: 4s'] },
      { title: 'MP4 to GIF', desc: 'Turn an MP4 video into an animated GIF.', sampleInput: 'Clip.mp4', options: ['FFmpeg local pass', 'Output: Clip.gif'] },
      { title: 'MOV to MP4', desc: 'Convert QuickTime MOV files to H.264 MP4.', sampleInput: 'Demo_Clip.mov', options: ['Quality: High', 'Codec: H.264'] },
      { title: 'Video Compress', desc: 'Compress videos with quality, bitrate, and resolution control.', sampleInput: 'Walkthrough.mp4', options: ['Resolution: 1920×1080', 'Quality: High'] },
      { title: 'Video to MP3', desc: 'Extract MP3 audio from video files.', sampleInput: 'Webinar.mp4', options: ['Audio bitrate: 192 kbps', 'Output: .mp3'] },
      { title: 'MP4 to WebM', desc: 'Convert MP4 video to WebM (VP9).', sampleInput: 'Preview.mp4', options: ['Codec: VP9', 'Local FFmpeg'] },
      { title: 'Video Trim', desc: 'Trim video by start and end time.', sampleInput: 'Recording.mp4', options: ['Start: 00:00:04.000', 'End: 00:00:28.500'] },
    ],
  },
  audio: {
    title: 'Audio Converter',
    subtitle: 'Convert MP3, WAV, AAC, FLAC, OGG, and M4A without uploading.',
    items: [
      { title: 'MP3 to WAV', desc: 'Decode MP3 audio to 16-bit PCM WAV.', sampleInput: 'Voiceover.mp3', options: ['Format: 16-bit PCM WAV', 'Local FFmpeg'] },
      { title: 'WAV to MP3', desc: 'Encode WAV audio to MP3.', sampleInput: 'Master_Take.wav', options: ['Bitrate: 192 kbps', 'Output: Master_Take.mp3'] },
      { title: 'Audio Trim', desc: 'Trim audio by start and end time (hh:mm:ss.ms).', sampleInput: 'Interview.wav', options: ['Start: 00:00:12.000', 'End: 00:01:45.500'] },
      { title: 'MP3 to AAC / M4A', desc: 'Convert MP3 to AAC or M4A.', sampleInput: 'Track.mp3', options: ['Bitrate: 192 kbps', 'Target: M4A'] },
      { title: 'MP3 to FLAC', desc: 'Convert MP3 to lossless FLAC.', sampleInput: 'Sample.mp3', options: ['Target: FLAC', 'Local pass'] },
      { title: 'FLAC / OGG to MP3', desc: 'Convert FLAC or OGG audio to MP3.', sampleInput: 'Studio.flac', options: ['Bitrate: 192 kbps', 'Output: .mp3'] },
    ],
  },
};

function renderSidebarIcon(id: MockupSectionId) {
  const cls = 'w-3.5 h-3.5 shrink-0';
  switch (id) {
    case 'home':
      return <Home className={cls} />;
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
    case 'history':
      return <Clock className={cls} />;
    case 'settings':
      return <Settings className={cls} />;
    case 'about':
      return <Info className={cls} />;
  }
}

export function AppMockup({ theme, onThemeChange, focusCategory }: AppMockupProps) {
  const [active, setActive] = useState<MockupSectionId>('home');
  const [paused, setPaused] = useState(false);
  const [mockupSearch, setMockupSearch] = useState('');
  const [mockupLang, setMockupLang] = useState<'en' | 'hi'>('en');
  const [selectedTool, setSelectedTool] = useState<{
    category: ToolCategoryId;
    title: string;
    desc: string;
    sampleInput: string;
    options: string[];
  } | null>(null);
  const [toolConverted, setToolConverted] = useState(false);

  useEffect(() => {
    if (!focusCategory) return;
    setPaused(true);
    setMockupSearch('');
    setSelectedTool(null);
    setToolConverted(false);
    setActive(focusCategory.id);
  }, [focusCategory]);

  useEffect(() => {
    if (paused || mockupSearch.trim().length > 0 || selectedTool !== null) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setActive((prev) => {
        const idx = CYCLE_ORDER.indexOf(prev);
        return CYCLE_ORDER[(idx + 1) % CYCLE_ORDER.length];
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, mockupSearch, selectedTool]);

  const searchResults = useMemo(() => {
    const q = mockupSearch.trim().toLowerCase();
    if (!q) return [];
    const results: {
      category: ToolCategoryId;
      catLabel: string;
      title: string;
      desc: string;
      sampleInput: string;
      options: string[];
    }[] = [];
    (Object.keys(TOOL_CARDS) as ToolCategoryId[]).forEach((cat) => {
      TOOL_CARDS[cat].items.forEach((item) => {
        if (
          item.title.toLowerCase().includes(q) ||
          item.desc.toLowerCase().includes(q) ||
          TOOL_CARDS[cat].title.toLowerCase().includes(q)
        ) {
          results.push({
            category: cat,
            catLabel: TOOL_CARDS[cat].title,
            ...item,
          });
        }
      });
    });
    return results;
  }, [mockupSearch]);

  const selectSection = (id: MockupSectionId) => {
    setPaused(true);
    setMockupSearch('');
    setSelectedTool(null);
    setToolConverted(false);
    setActive(id);
  };

  const groups = ['CONVERT', 'LIBRARY', 'APP'] as const;

  return (
    <div className="relative">
      {/* Subtle architectural glow behind window frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 -top-4 -bottom-6 rounded-[24px] bg-gradient-to-b from-[#6366f1]/8 via-[#e5484d]/5 to-transparent dark:from-[#6366f1]/12 dark:via-[#e5484d]/8 blur-2xl"
      />

      <div className="relative flex flex-wrap items-center justify-between gap-2 mb-2.5 text-[12px] text-[#64748b] dark:text-[#8b96a7]">
        <span>Interactive workspace preview — click any sidebar item, tool card, or search inside</span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#475569] dark:text-[#cbd5e1] hover:text-[#111827] dark:hover:text-white cursor-pointer"
          >
            {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
            <span>{paused ? 'Resume tour' : 'Auto-touring'}</span>
          </button>
          <span className="tabular-nums">Windows Desktop · v1.1.3</span>
        </div>
      </div>

      <div
        className="relative w-full rounded-[10px] border border-[#cfd6e0] dark:border-[#262e3b] bg-[#ffffff] dark:bg-[#0f131a] shadow-[0_28px_70px_-24px_rgba(10,14,22,0.45)] dark:shadow-[0_30px_80px_-24px_rgba(0,0,0,0.8)] overflow-hidden text-left"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        aria-label="Interactive preview of the Qbits Converter Windows application"
      >
        {/* App Window Top Chrome */}
        <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 border-b border-[#e5e9f0] dark:border-[#1e2530] bg-[#f8f9fb] dark:bg-[#11161f] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
          <div className="flex items-center gap-2.5 min-w-0 shrink-0">
            <QLogo size={24} />
            <div className="leading-tight hidden sm:block">
              <div className="text-[12px] font-semibold text-[#111827] dark:text-[#eef2f6] whitespace-nowrap">
                Qbits Converter
              </div>
              <div className="text-[10px] text-[#64748b] dark:text-[#8b96a7] whitespace-nowrap">
                Quantum Bits IT Solutions
              </div>
            </div>
          </div>

          {/* Global Search inside Mockup */}
          <div className="relative flex-1 max-w-[270px]">
            <Search className="w-3.5 h-3.5 text-[#64748b] dark:text-[#7f8b9c] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={mockupSearch}
              onChange={(e) => {
                setPaused(true);
                setSelectedTool(null);
                setMockupSearch(e.target.value);
              }}
              placeholder="Find a conversion..."
              aria-label="Find a conversion inside the app preview"
              className="w-full pl-7 pr-2.5 py-1 text-[11px] rounded-[7px] border border-[#d6dbe3] dark:border-[#252d3a] bg-[#ffffff] dark:bg-[#151b26] text-[#111827] dark:text-[#e5ebf3] placeholder:text-[#7c8798] focus:outline-none focus:border-[#e5484d]"
            />
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-[11px] font-mono tabular-nums text-[#64748b] dark:text-[#8b96a7]">
              v1.1.3
            </span>
            <div className="hidden sm:flex items-center gap-2 text-[#7c8798] text-[11px] select-none" aria-hidden="true">
              <span>&#8211;</span>
              <span>&#9633;</span>
              <span>&#215;</span>
            </div>
          </div>
        </div>

        {/* App Body: Sidebar + Main Area */}
        <div className="flex flex-col md:flex-row min-h-[390px] md:h-[430px]">
          {/* Sidebar */}
          <aside className="md:w-[198px] shrink-0 border-b md:border-b-0 md:border-r border-[#e5e9f0] dark:border-[#1e2530] bg-[#f4f6f9] dark:bg-[#0d1117] flex flex-col justify-between">
            <nav
              aria-label="App workspace sections"
              className="p-2 flex md:flex-col gap-1 overflow-x-auto md:overflow-x-visible"
            >
              <button
                type="button"
                onClick={() => selectSection('home')}
                className={`flex items-center gap-2 px-2.5 py-1.5 rounded-[7px] text-[11.5px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active === 'home' && !mockupSearch
                    ? 'bg-[#e5484d]/12 text-[#c9353a] dark:text-[#ff787c] border border-[#e5484d]/30'
                    : 'text-[#475569] dark:text-[#98a3b3] hover:bg-[#e8ecf2] dark:hover:bg-[#161c26] border border-transparent'
                }`}
              >
                {renderSidebarIcon('home')}
                <span>Home</span>
              </button>

              {groups.map((group) => (
                <div key={group} className="flex md:flex-col gap-1 md:mt-2">
                  <div className="hidden md:block px-2.5 py-0.5 text-[9.5px] font-semibold tracking-wider text-[#64748b] dark:text-[#6e7989]">
                    {group}
                  </div>
                  {SIDEBAR_SECTIONS.filter((s) => s.group === group).map((item) => {
                    const isActive = active === item.id && !mockupSearch;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => selectSection(item.id)}
                        className={`flex items-center gap-2 px-2.5 py-1.5 rounded-[7px] text-[11.5px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#e5484d]/12 text-[#c9353a] dark:text-[#ff787c] border border-[#e5484d]/30'
                            : 'text-[#475569] dark:text-[#98a3b3] hover:bg-[#e8ecf2] dark:hover:bg-[#161c26] border border-transparent'
                        }`}
                      >
                        {renderSidebarIcon(item.id)}
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-2 px-3 py-2.5 border-t border-[#e5e9f0] dark:border-[#1e2530] text-[10.5px] text-[#64748b] dark:text-[#8b96a7]">
              <Lock className="w-3 h-3 shrink-0" />
              <span className="truncate">Files stay on this PC</span>
            </div>
          </aside>

          {/* Main Workspace Pane */}
          <div className="flex-1 p-4 overflow-y-auto bg-[#ffffff] dark:bg-[#10141c]">
            {selectedTool ? (
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTool(null);
                    setToolConverted(false);
                  }}
                  className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#475569] dark:text-[#9aa5b5] hover:text-[#111827] dark:hover:text-white cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to {TOOL_CARDS[selectedTool.category].title}</span>
                </button>

                <div className="p-4 rounded-[8px] border border-[#e5e9f0] dark:border-[#212936] bg-[#f8f9fb] dark:bg-[#141a24] space-y-3">
                  <div>
                    <h3 className="text-[15px] font-semibold text-[#111827] dark:text-[#eef2f6]">
                      {selectedTool.title}
                    </h3>
                    <p className="text-[11.5px] text-[#64748b] dark:text-[#8b96a7] mt-0.5">
                      {selectedTool.desc}
                    </p>
                  </div>

                  <div className="p-3 rounded-[7px] border border-dashed border-[#cbd5e1] dark:border-[#2c3647] bg-[#ffffff] dark:bg-[#0f141c] flex items-center justify-between gap-2 text-[11.5px]">
                    <span className="text-[#475569] dark:text-[#9aa5b5]">Selected local file:</span>
                    <span className="font-mono text-[#111827] dark:text-[#eef2f6]">{selectedTool.sampleInput}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedTool.options.map((opt) => (
                      <div
                        key={opt}
                        className="px-2.5 py-2 rounded-[6px] border border-[#e2e6ed] dark:border-[#222a38] bg-[#ffffff] dark:bg-[#10141c] text-[11px] text-[#334155] dark:text-[#cbd5e1]"
                      >
                        {opt}
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setToolConverted(true)}
                      className="px-3.5 py-1.5 rounded-[7px] bg-[#e5484d] hover:bg-[#d33a40] text-white text-[11.5px] font-semibold cursor-pointer"
                    >
                      Run local conversion
                    </button>

                    {toolConverted ? (
                      <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#16a34a] dark:text-[#4ade80]">
                        <Check className="w-3.5 h-3.5" />
                        Done · Saved to Documents\Qbits Converter (0 bytes uploaded)
                      </span>
                    ) : (
                      <span className="text-[11px] text-[#64748b] dark:text-[#8b96a7]">
                        Runs entirely on this PC
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ) : mockupSearch.trim().length > 0 ? (
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-[14px] font-semibold text-[#111827] dark:text-[#eef2f6]">
                      Search results
                    </h3>
                    <p className="text-[11px] text-[#64748b] dark:text-[#8b96a7]">
                      {searchResults.length} local tool{searchResults.length === 1 ? '' : 's'} matching &ldquo;{mockupSearch.trim()}&rdquo;
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMockupSearch('')}
                    className="text-[11px] px-2.5 py-1 rounded-[6px] border border-[#d6dbe3] dark:border-[#262f3d] text-[#334155] dark:text-[#cbd5e1] hover:bg-[#f1f5f9] dark:hover:bg-[#19212e] cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
                {searchResults.length === 0 ? (
                  <div className="p-4 rounded-[8px] border border-[#e5e9f0] dark:border-[#1f2632] text-[12px] text-[#64748b] dark:text-[#8b96a7]">
                    No conversions matched that term. Try HEIC, OCR, Merge, MP4, or FLAC.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {searchResults.slice(0, 9).map((res) => (
                      <button
                        key={`${res.category}-${res.title}`}
                        type="button"
                        onClick={() => {
                          setActive(res.category);
                          setMockupSearch('');
                          setSelectedTool(res);
                          setToolConverted(false);
                        }}
                        className="text-left p-2.5 rounded-[8px] border border-[#e5e9f0] dark:border-[#212936] bg-[#f8f9fb] dark:bg-[#141a24] hover:border-[#e5484d]/50 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[12px] font-semibold text-[#111827] dark:text-[#eef2f6] truncate">
                            {res.title}
                          </span>
                          <ChevronRight className="w-3.5 h-3.5 text-[#7c8798] shrink-0" />
                        </div>
                        <p className="text-[10.5px] text-[#64748b] dark:text-[#8b96a7] mt-1 line-clamp-2">
                          {res.desc}
                        </p>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : active === 'home' ? (
              <div>
                <h3 className="text-[15px] font-semibold text-[#111827] dark:text-[#eef2f6]">
                  Home
                </h3>
                <p className="text-[11px] text-[#64748b] dark:text-[#8b96a7] mt-0.5">
                  Local conversions for Windows
                </p>

                <div className="mt-3 p-2.5 rounded-[8px] border border-[#e5e9f0] dark:border-[#212936] bg-[#f8f9fb] dark:bg-[#141a24] text-[11px] text-[#475569] dark:text-[#a6b0bf] leading-relaxed">
                  Convert files on this computer. A license sign-in is required first. The conversion itself still runs on this PC and does not upload your files.
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 mt-3">
                  {(['image', 'pdf', 'document', 'video', 'audio'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => selectSection(cat)}
                      className="text-left p-3 rounded-[8px] border border-[#e5e9f0] dark:border-[#212936] bg-[#f8f9fb] dark:bg-[#151b25] hover:border-[#e5484d]/50 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[12px] font-semibold text-[#111827] dark:text-[#eef2f6]">
                          {TOOL_CARDS[cat].title}
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-[#7c8798] shrink-0" />
                      </div>
                      <p className="text-[10.5px] text-[#64748b] dark:text-[#8b96a7] mt-1 line-clamp-2">
                        {TOOL_CARDS[cat].subtitle}
                      </p>
                    </button>
                  ))}
                </div>

                <div className="mt-3.5">
                  <div className="text-[11px] font-semibold text-[#334155] dark:text-[#cbd5e1] mb-2">
                    Recent conversions
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div className="p-2.5 rounded-[8px] border border-[#e5e9f0] dark:border-[#212936] bg-[#f8f9fb] dark:bg-[#141a24]">
                      <div className="text-[11px] font-medium text-[#111827] dark:text-[#eef2f6] truncate">
                        Product_Specs_Q4.pdf
                      </div>
                      <div className="text-[10px] text-[#64748b] dark:text-[#8b96a7] mt-0.5 tabular-nums">
                        Compress PDF · Done
                      </div>
                    </div>
                    <div className="p-2.5 rounded-[8px] border border-[#e5e9f0] dark:border-[#212936] bg-[#f8f9fb] dark:bg-[#141a24]">
                      <div className="text-[11px] font-medium text-[#111827] dark:text-[#eef2f6] truncate">
                        IMG_4821.HEIC
                      </div>
                      <div className="text-[10px] text-[#64748b] dark:text-[#8b96a7] mt-0.5 tabular-nums">
                        HEIC to JPG / PNG · Done
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : active === 'history' ? (
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-[15px] font-semibold text-[#111827] dark:text-[#eef2f6]">
                      Conversion History
                    </h3>
                    <p className="text-[11px] text-[#64748b] dark:text-[#8b96a7] mt-0.5">
                      Stored on this PC
                    </p>
                  </div>
                  <span className="text-[10.5px] px-2.5 py-1 rounded-[6px] border border-[#d6dbe3] dark:border-[#262f3d] text-[#475569] dark:text-[#cbd5e1]">
                    Clear History
                  </span>
                </div>

                <div className="mt-3 rounded-[8px] border border-[#e5e9f0] dark:border-[#212936] overflow-hidden">
                  <div className="grid grid-cols-12 gap-2 px-3 py-1.5 bg-[#f4f6f9] dark:bg-[#141a24] border-b border-[#e5e9f0] dark:border-[#212936] text-[10px] font-semibold text-[#64748b] dark:text-[#8b96a7]">
                    <div className="col-span-5">File</div>
                    <div className="col-span-4">Conversion</div>
                    <div className="col-span-3 text-right">Actions</div>
                  </div>
                  {[
                    { file: 'IMG_4821.HEIC', tool: 'HEIC to JPG / PNG', status: 'Done' },
                    { file: 'Quarterly_Report.pdf', tool: 'PDF to Word', status: 'Done' },
                    { file: 'Demo_Clip.mov', tool: 'MOV to MP4', status: 'Done' },
                  ].map((row) => (
                    <div
                      key={row.file}
                      className="grid grid-cols-12 gap-2 items-center px-3 py-2 border-b last:border-b-0 border-[#e5e9f0] dark:border-[#1c2330] text-[11px]"
                    >
                      <div className="col-span-5 font-medium text-[#111827] dark:text-[#eef2f6] truncate">
                        {row.file}
                      </div>
                      <div className="col-span-4 text-[#64748b] dark:text-[#8b96a7] truncate">
                        {row.tool} · {row.status}
                      </div>
                      <div className="col-span-3 flex items-center justify-end gap-1">
                        <span className="px-1.5 py-0.5 rounded border border-[#d6dbe3] dark:border-[#2a3342] text-[10px] text-[#334155] dark:text-[#cbd5e1]">
                          Open
                        </span>
                        <span className="px-1.5 py-0.5 rounded border border-[#d6dbe3] dark:border-[#2a3342] text-[10px] text-[#334155] dark:text-[#cbd5e1] hidden sm:inline-flex items-center gap-1">
                          <FolderOpen className="w-2.5 h-2.5" />
                          Folder
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : active === 'settings' ? (
              <div className="space-y-3">
                <div>
                  <h3 className="text-[15px] font-semibold text-[#111827] dark:text-[#eef2f6]">
                    Settings
                  </h3>
                  <p className="text-[11px] text-[#64748b] dark:text-[#8b96a7] mt-0.5">
                    Defaults for new conversions
                  </p>
                </div>

                <div className="p-3 rounded-[8px] border border-[#e5e9f0] dark:border-[#212936] bg-[#f8f9fb] dark:bg-[#141a24]">
                  <div className="text-[11.5px] font-semibold text-[#111827] dark:text-[#eef2f6]">
                    License offline grace
                  </div>
                  <p className="text-[10.5px] text-[#64748b] dark:text-[#8b96a7] mt-1 leading-relaxed">
                    After a successful online check, Qbits Converter can keep working for up to 15 days without the internet. Your files are never uploaded for that check.
                  </p>
                  <div className="mt-2 inline-block px-2.5 py-1 rounded-[6px] bg-[#e5484d] text-white text-[10.5px] font-medium">
                    Check license now
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="p-2.5 rounded-[8px] border border-[#e5e9f0] dark:border-[#212936] bg-[#f8f9fb] dark:bg-[#141a24]">
                    <div className="text-[10.5px] text-[#64748b] dark:text-[#8b96a7] mb-1.5">Theme</div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onThemeChange('dark')}
                        className={`px-2 py-1 rounded text-[10.5px] font-medium cursor-pointer transition-colors ${
                          theme === 'dark'
                            ? 'bg-[#e5484d] text-white'
                            : 'border border-[#d6dbe3] dark:border-[#2a3342] text-[#334155] dark:text-[#cbd5e1]'
                        }`}
                      >
                        Dark
                      </button>
                      <button
                        type="button"
                        onClick={() => onThemeChange('light')}
                        className={`px-2 py-1 rounded text-[10.5px] font-medium cursor-pointer transition-colors ${
                          theme === 'light'
                            ? 'bg-[#e5484d] text-white'
                            : 'border border-[#d6dbe3] dark:border-[#2a3342] text-[#334155] dark:text-[#cbd5e1]'
                        }`}
                      >
                        Light
                      </button>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-[8px] border border-[#e5e9f0] dark:border-[#212936] bg-[#f8f9fb] dark:bg-[#141a24]">
                    <div className="text-[10.5px] text-[#64748b] dark:text-[#8b96a7] mb-1.5">Language</div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setMockupLang('en')}
                        className={`px-2 py-1 rounded text-[10.5px] font-medium cursor-pointer transition-colors ${
                          mockupLang === 'en'
                            ? 'bg-[#e5484d] text-white'
                            : 'border border-[#d6dbe3] dark:border-[#2a3342] text-[#334155] dark:text-[#cbd5e1]'
                        }`}
                      >
                        English
                      </button>
                      <button
                        type="button"
                        onClick={() => setMockupLang('hi')}
                        className={`px-2 py-1 rounded text-[10.5px] font-medium cursor-pointer transition-colors ${
                          mockupLang === 'hi'
                            ? 'bg-[#e5484d] text-white'
                            : 'border border-[#d6dbe3] dark:border-[#2a3342] text-[#334155] dark:text-[#cbd5e1]'
                        }`}
                      >
                        हिन्दी
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-2.5 rounded-[8px] border border-[#e5e9f0] dark:border-[#212936] bg-[#f8f9fb] dark:bg-[#141a24]">
                  <div className="text-[10.5px] text-[#64748b] dark:text-[#8b96a7]">AI models (offline)</div>
                  <div className="mt-1 text-[11px] text-[#111827] dark:text-[#eef2f6] tabular-nums">
                    Fast (~5 MB, built-in) · General lite (~224 MB) · Portrait (~973 MB)
                  </div>
                </div>
              </div>
            ) : active === 'about' ? (
              <div className="space-y-3">
                <div>
                  <h3 className="text-[15px] font-semibold text-[#111827] dark:text-[#eef2f6]">
                    About
                  </h3>
                  <p className="text-[11px] text-[#64748b] dark:text-[#8b96a7] mt-0.5 tabular-nums">
                    Version 1.1.3 · Built by Qbits Labs
                  </p>
                </div>
                <div className="p-3 rounded-[8px] border border-[#e5e9f0] dark:border-[#212936] bg-[#f8f9fb] dark:bg-[#141a24] space-y-2 text-[11px] text-[#475569] dark:text-[#a6b0bf]">
                  <div className="font-semibold text-[#111827] dark:text-[#eef2f6]">Qbits Converter</div>
                  <p className="leading-relaxed">
                    Qbits Labs builds practical software that turns everyday work into clear, reliable systems. Conversions happen locally; your workflow stays in your control.
                  </p>
                  <div className="text-[#111827] dark:text-[#eef2f6] pt-1">
                    qbitslabs.com · support@qbitslabs.com
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-[15px] font-semibold text-[#111827] dark:text-[#eef2f6]">
                      {TOOL_CARDS[active].title}
                    </h3>
                    <p className="text-[11px] text-[#64748b] dark:text-[#8b96a7] mt-0.5">
                      {TOOL_CARDS[active].subtitle}
                    </p>
                  </div>
                  <span className="text-[10.5px] text-[#64748b] dark:text-[#8b96a7] hidden sm:inline">
                    Click a card to preview
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 mt-3">
                  {TOOL_CARDS[active].items.map((item) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => {
                        setPaused(true);
                        setSelectedTool({ category: active, ...item });
                        setToolConverted(false);
                      }}
                      className="text-left p-2.5 rounded-[8px] border border-[#e5e9f0] dark:border-[#212936] bg-[#f8f9fb] dark:bg-[#141a24] hover:border-[#e5484d]/50 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[11.5px] font-semibold text-[#111827] dark:text-[#eef2f6] truncate">
                          {item.title}
                        </span>
                        <ChevronRight className="w-3 h-3 text-[#7c8798] shrink-0" />
                      </div>
                      <p className="text-[10.5px] text-[#64748b] dark:text-[#8b96a7] mt-1 line-clamp-2">
                        {item.desc}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
