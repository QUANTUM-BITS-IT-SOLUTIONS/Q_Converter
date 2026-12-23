import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  AudioLines,
  Check,
  ChevronDown,
  Clock,
  Download,
  FileSpreadsheet,
  FileText,
  Film,
  FolderCog,
  HardDrive,
  Image as ImageIcon,
  Languages,
  Layers,
  Menu,
  Moon,
  Palette,
  Search,
  ShieldCheck,
  Sun,
  WifiOff,
  X,
} from 'lucide-react';
import { AiCutoutPreview } from './components/AiCutoutPreview';
import { AppMockup } from './components/AppMockup';
import { BentoWorkspace } from './components/BentoWorkspace';
import { HeroSimulator } from './components/HeroSimulator';
import { PrivacyArchitectureDiagram } from './components/PrivacyArchitectureDiagram';
import { QLogo } from './components/QLogo';
import {
  ALL_TOOLS,
  CATEGORIES,
  FAQ_ITEMS,
  HOW_IT_WORKS_STEPS,
  NEVER_DONE,
  PRICING_PLANS,
  STAYS_ON_PC,
  TRUST_ITEMS,
  WORKFLOW_FEATURES,
  type ToolCategoryId,
} from './data/qbitsData';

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

function trustIcon(id: string) {
  const cls = 'w-4 h-4 text-[#e5484d] shrink-0';
  switch (id) {
    case 'no-upload':
      return <HardDrive className={cls} />;
    case 'offline-grace':
      return <WifiOff className={cls} />;
    case 'no-reports':
      return <ShieldCheck className={cls} />;
    case 'bilingual':
      return <Languages className={cls} />;
    default:
      return <Check className={cls} />;
  }
}

function workflowIcon(idx: number) {
  const cls = 'w-4 h-4 text-[#e5484d] shrink-0';
  switch (idx) {
    case 0:
      return <Layers className={cls} />;
    case 1:
      return <Search className={cls} />;
    case 2:
      return <Clock className={cls} />;
    case 3:
      return <FolderCog className={cls} />;
    case 4:
      return <Palette className={cls} />;
    case 5:
      return <Languages className={cls} />;
    default:
      return <Check className={cls} />;
  }
}

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'dark';
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<ToolCategoryId>('image');
  const [toolFilter, setToolFilter] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [licensesModalOpen, setLicensesModalOpen] = useState(false);
  const [focusMockupCategory, setFocusMockupCategory] = useState<{ id: ToolCategoryId; nonce: number } | null>(null);

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const toolsSectionRef = useRef<HTMLElement | null>(null);
  const mockupContainerRef = useRef<HTMLDivElement | null>(null);

  const applyTheme = (next: 'dark' | 'light') => {
    setTheme(next);
    document.documentElement.classList.toggle('dark', next === 'dark');
    try {
      localStorage.setItem('qbits-theme', next);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  useEffect(() => {
    const media = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!media) return;
    const onChange = (e: MediaQueryListEvent) => {
      try {
        if (!localStorage.getItem('qbits-theme')) {
          const next = e.matches ? 'dark' : 'light';
          setTheme(next);
          document.documentElement.classList.toggle('dark', next === 'dark');
        }
      } catch {
        // Ignore storage errors
      }
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal-section'));
    if (!elements.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!licensesModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLicensesModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [licensesModalOpen]);

  const trimmedQuery = toolFilter.trim().toLowerCase();

  const filteredTools = useMemo(() => {
    if (!trimmedQuery) {
      return ALL_TOOLS.filter((tool) => tool.category === activeTab);
    }
    return ALL_TOOLS.filter((tool) => {
      const catLabel = CATEGORIES.find((c) => c.id === tool.category)?.label.toLowerCase() ?? '';
      return (
        tool.name.toLowerCase().includes(trimmedQuery) ||
        tool.description.toLowerCase().includes(trimmedQuery) ||
        catLabel.includes(trimmedQuery)
      );
    });
  }, [activeTab, trimmedQuery]);

  const handleJumpToCategory = (id: ToolCategoryId) => {
    setToolFilter('');
    setActiveTab(id);
    toolsSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleInspectMockupCategory = (id: ToolCategoryId) => {
    setFocusMockupCategory({ id, nonce: Date.now() });
    mockupContainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % CATEGORIES.length;
    if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + CATEGORIES.length) % CATEGORIES.length;
    if (e.key === 'Home') nextIdx = 0;
    if (e.key === 'End') nextIdx = CATEGORIES.length - 1;
    if (nextIdx !== null) {
      e.preventDefault();
      const targetCat = CATEGORIES[nextIdx].id;
      setActiveTab(targetCat);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#f6f7f9] text-[#111827] dark:bg-[#0d1117] dark:text-[#eef2f6]">
      {/* 1. Sticky Navigation (Strict 3-Zone Contract) */}
      <header className="sticky top-0 z-40 border-b border-[#e2e6ed] dark:border-[#1e2530] bg-[#ffffff]/92 dark:bg-[#0d1117]/92 backdrop-blur-md">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-[16px] font-semibold tracking-tight text-[#111827] dark:text-[#eef2f6] whitespace-nowrap shrink-0"
          >
            <QLogo size={28} />
            <span>Qbits Converter</span>
          </a>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[#475569] dark:text-[#9aa5b5]">
            <a href="#features" className="hover:text-[#111827] dark:hover:text-white transition-colors whitespace-nowrap shrink-0">
              Features
            </a>
            <a href="#tools" className="hover:text-[#111827] dark:hover:text-white transition-colors whitespace-nowrap shrink-0">
              Tools
            </a>
            <a href="#privacy" className="hover:text-[#111827] dark:hover:text-white transition-colors whitespace-nowrap shrink-0">
              Privacy
            </a>
            <a href="#faq" className="hover:text-[#111827] dark:hover:text-white transition-colors whitespace-nowrap shrink-0">
              FAQ
            </a>
            <a href="#download" className="hover:text-[#111827] dark:hover:text-white transition-colors whitespace-nowrap shrink-0">
              Download
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#download"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-[8px] bg-[#e5484d] hover:bg-[#d33a40] text-white text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              Download for Windows
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-[8px] border border-[#d6dbe3] dark:border-[#242c38] bg-[#ffffff] dark:bg-[#12161d] text-[#111827] dark:text-[#eef2f6] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="md:hidden border-t border-[#e2e6ed] dark:border-[#1e2530] bg-[#ffffff] dark:bg-[#0d1117] px-4 py-4 space-y-2"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {[
                { href: '#features', label: 'Features' },
                { href: '#tools', label: 'Tools' },
                { href: '#privacy', label: 'Privacy' },
                { href: '#faq', label: 'FAQ' },
                { href: '#download', label: 'Download' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-[8px] text-[15px] font-medium text-[#111827] dark:text-[#eef2f6] hover:bg-[#f1f5f9] dark:hover:bg-[#161c26]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="pt-2">
              <a
                href="#download"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center w-full py-2.5 px-4 rounded-[8px] bg-[#e5484d] hover:bg-[#d33a40] text-white text-[14px] font-semibold"
              >
                Download for Windows
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* 2. Hero Section (Asymmetric Editorial Split + Interactive App Mockup) */}
        <section className="hero-grid-bg pt-10 pb-16 sm:pt-14 sm:pb-24 border-b border-[#e2e6ed] dark:border-[#1c232e]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            {/* Hero Utility Bar: Metadata & Dark/Light Theme Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
              <div className="flex items-center gap-2 text-[13px] text-[#475569] dark:text-[#8f9bad] tabular-nums">
                <span>Qbits Converter for Windows</span>
                <span aria-hidden="true">·</span>
                <span>v1.1.3</span>
                <span aria-hidden="true">·</span>
                <span>By Qbits Labs</span>
              </div>

              <div className="inline-flex items-center gap-1 p-1 rounded-[8px] border border-[#d6dbe3] dark:border-[#242c38] bg-[#ffffff] dark:bg-[#12161d]">
                <button
                  type="button"
                  onClick={() => applyTheme('light')}
                  aria-pressed={theme === 'light'}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] text-[12px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    theme === 'light'
                      ? 'bg-[#e5484d] text-white'
                      : 'text-[#475569] dark:text-[#9aa5b5] hover:text-[#111827] dark:hover:text-white'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                  <span>Light</span>
                </button>
                <button
                  type="button"
                  onClick={() => applyTheme('dark')}
                  aria-pressed={theme === 'dark'}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] text-[12px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    theme === 'dark'
                      ? 'bg-[#e5484d] text-white'
                      : 'text-[#475569] dark:text-[#9aa5b5] hover:text-[#111827] dark:hover:text-white'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" />
                  <span>Dark</span>
                </button>
              </div>
            </div>

            {/* Asymmetric Hero Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
              <div className="lg:col-span-7">
                <h1
                  className="font-semibold tracking-tight text-[#111827] dark:text-[#f3f6fa] leading-[1.06]"
                  style={{ fontSize: 'clamp(2.35rem, 4.4vw, 3.75rem)', textWrap: 'balance' }}
                >
                  Convert anything. Your files never leave your PC.
                </h1>
                <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.6] text-[#475569] dark:text-[#a2adbd] max-w-[60ch]">
                  A local Windows file converter for images, PDFs, documents, video, and audio. Built by Qbits Labs so everyday conversions run directly on your computer—never uploaded to our servers or to any online converter.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <a
                    href="[DOWNLOAD_URL]"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[8px] bg-[#e5484d] hover:bg-[#d33a40] text-white text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download for Windows</span>
                  </a>
                  <a
                    href="#tools"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[8px] border border-[#d0d6e0] dark:border-[#283140] bg-[#ffffff] dark:bg-[#12161d] hover:border-[#94a3b8] dark:hover:border-[#3c485c] text-[#111827] dark:text-[#eef2f6] text-[14px] font-medium transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>See what it converts</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

                <p className="mt-4 text-[13px] text-[#475569] dark:text-[#8f9bad] tabular-nums">
                  Runs locally · No file uploads · Works offline for up to 15 days
                </p>
              </div>

              <div className="lg:col-span-5">
                <HeroSimulator onInspectCategory={handleInspectMockupCategory} />
              </div>
            </div>

            {/* Interactive Desktop Window Mockup */}
            <div ref={mockupContainerRef} className="mt-12 sm:mt-14">
              <AppMockup
                theme={theme}
                onThemeChange={applyTheme}
                focusCategory={focusMockupCategory}
              />
            </div>
          </div>
        </section>

        {/* 3. Trust Strip */}
        <section className="py-8 border-b border-[#e2e6ed] dark:border-[#1c232e] bg-[#ffffff] dark:bg-[#10141c]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {TRUST_ITEMS.map((item) => (
                <div key={item.id} className="flex items-start gap-3">
                  <div className="mt-0.5 p-2 rounded-[8px] border border-[#e2e6ed] dark:border-[#222a37] bg-[#f8f9fb] dark:bg-[#141923]">
                    {trustIcon(item.id)}
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold text-[#111827] dark:text-[#eef2f6]">
                      {item.title}
                    </div>
                    <p className="text-[13px] text-[#475569] dark:text-[#8f9bad] mt-0.5 leading-snug">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Five tools, one workspace (Asymmetric Bento Grid) */}
        <section className="reveal-section py-16 sm:py-22">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="max-w-[660px]">
              <div className="text-[12.5px] font-medium text-[#e5484d] mb-2">Workspace</div>
              <h2 className="text-[26px] sm:text-[34px] font-semibold tracking-tight text-[#111827] dark:text-[#f3f6fa]" style={{ textWrap: 'balance' }}>
                Five tools, one workspace
              </h2>
              <p className="mt-2.5 text-[15px] sm:text-[16px] text-[#475569] dark:text-[#9aa5b5] leading-relaxed">
                Switch between images, PDFs, Office documents, video, and audio in a single desktop window instead of juggling five separate websites.
              </p>
            </div>

            <BentoWorkspace onSelectCategory={handleJumpToCategory} />
          </div>
        </section>

        {/* 5. Detailed Tools Section (Live Filter + Accessible Tabs) */}
        <section id="tools" ref={toolsSectionRef} className="reveal-section py-16 sm:py-22 border-t border-[#e2e6ed] dark:border-[#1c232e] bg-[#ffffff] dark:bg-[#10141c]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-[620px]">
                <div className="text-[12.5px] font-medium text-[#e5484d] mb-2">Tool Index</div>
                <h2 className="text-[26px] sm:text-[34px] font-semibold tracking-tight text-[#111827] dark:text-[#f3f6fa]" style={{ textWrap: 'balance' }}>
                  Every conversion built into v1.1.3
                </h2>
                <p className="mt-2.5 text-[15px] sm:text-[16px] text-[#475569] dark:text-[#9aa5b5] leading-relaxed">
                  Browse by category or type a file format, action, or feature to filter the full list live.
                </p>
              </div>

              <div className="w-full lg:w-[350px]">
                <label htmlFor="tool-filter" className="sr-only">
                  Filter conversions
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-[#64748b] dark:text-[#7f8b9c] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="tool-filter"
                    type="search"
                    value={toolFilter}
                    onChange={(e) => setToolFilter(e.target.value)}
                    placeholder="Filter conversions (e.g., HEIC, OCR, MP4, FLAC)..."
                    className="w-full pl-10 pr-16 py-2.5 rounded-[8px] border border-[#d6dbe3] dark:border-[#252e3c] bg-[#f8f9fb] dark:bg-[#141923] text-[14px] text-[#111827] dark:text-[#eef2f6] placeholder:text-[#64748b] dark:placeholder:text-[#7f8b9c] focus:outline-none focus:border-[#e5484d]"
                  />
                  {toolFilter && (
                    <button
                      type="button"
                      onClick={() => setToolFilter('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 px-2 py-0.5 text-[12px] font-medium text-[#475569] dark:text-[#cbd5e1] hover:text-[#111827] dark:hover:text-white cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="Conversion tool categories"
                className="flex flex-wrap items-center gap-1.5 p-1 rounded-[9px] border border-[#e2e6ed] dark:border-[#212835] bg-[#f6f7f9] dark:bg-[#0d1117]"
              >
                {CATEGORIES.map((cat, idx) => {
                  const isSelected = !trimmedQuery && activeTab === cat.id;
                  const catCount = ALL_TOOLS.filter((t) => t.category === cat.id).length;
                  return (
                    <button
                      key={cat.id}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      id={`tab-${cat.id}`}
                      role="tab"
                      type="button"
                      aria-selected={isSelected}
                      aria-controls="tools-tabpanel"
                      tabIndex={isSelected || (trimmedQuery && idx === 0) ? 0 : -1}
                      onClick={() => {
                        setToolFilter('');
                        setActiveTab(cat.id);
                      }}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-[7px] text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#e5484d] text-white'
                          : 'text-[#475569] dark:text-[#9aa5b5] hover:text-[#111827] dark:hover:text-white'
                      }`}
                    >
                      {categoryIcon(cat.id)}
                      <span>{cat.label}</span>
                      <span className={`text-[11px] font-mono tabular-nums ${isSelected ? 'text-white/85' : 'text-[#64748b] dark:text-[#7f8b9c]'}`}>
                        {catCount}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="text-[13px] text-[#475569] dark:text-[#8f9bad] tabular-nums">
                {trimmedQuery
                  ? `${filteredTools.length} matching conversion${filteredTools.length === 1 ? '' : 's'} across all categories`
                  : `${filteredTools.length} tools in ${CATEGORIES.find((c) => c.id === activeTab)?.shortTitle}`}
              </div>
            </div>

            <div
              id="tools-tabpanel"
              role="tabpanel"
              aria-labelledby={trimmedQuery ? undefined : `tab-${activeTab}`}
              className="mt-6"
            >
              {filteredTools.length === 0 ? (
                <div className="p-8 rounded-[10px] border border-[#e2e6ed] dark:border-[#212835] bg-[#f8f9fb] dark:bg-[#141923] text-center">
                  <p className="text-[15px] font-medium text-[#111827] dark:text-[#eef2f6]">
                    No conversions matched &ldquo;{toolFilter.trim()}&rdquo;.
                  </p>
                  <p className="mt-1 text-[13px] text-[#64748b] dark:text-[#8f9bad]">
                    Try searching for HEIC, PDF, OCR, Word, MP4, FFmpeg, FLAC, or Trim.
                  </p>
                  <button
                    type="button"
                    onClick={() => setToolFilter('')}
                    className="mt-4 px-4 py-2 rounded-[8px] border border-[#d6dbe3] dark:border-[#283140] text-[13px] font-medium text-[#111827] dark:text-[#eef2f6] hover:bg-[#e8ecf2] dark:hover:bg-[#1a222f] cursor-pointer"
                  >
                    Reset filter
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {filteredTools.map((tool) => {
                    const catName = CATEGORIES.find((c) => c.id === tool.category)?.label;
                    return (
                      <div
                        key={`${tool.category}-${tool.name}`}
                        className="p-4 rounded-[9px] border border-[#e2e6ed] dark:border-[#212835] bg-[#f8f9fb] dark:bg-[#141923] hover:border-[#cfd6e0] dark:hover:border-[#2d3748] transition-colors"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-[14.5px] font-semibold text-[#111827] dark:text-[#eef2f6]">
                            {tool.name}
                          </h3>
                          {trimmedQuery && (
                            <span className="text-[11px] text-[#64748b] dark:text-[#8f9bad] shrink-0">
                              {catName}
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 text-[13px] text-[#475569] dark:text-[#9aa5b5] leading-relaxed">
                          {tool.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 6. Privacy by Design */}
        <section id="privacy" className="reveal-section py-16 sm:py-22 border-t border-[#e2e6ed] dark:border-[#1c232e]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="max-w-[680px]">
              <div className="text-[12.5px] font-medium text-[#e5484d] mb-2">Architecture &amp; Privacy</div>
              <h2 className="text-[26px] sm:text-[34px] font-semibold tracking-tight text-[#111827] dark:text-[#f3f6fa]" style={{ textWrap: 'balance' }}>
                Privacy by design
              </h2>
              <p className="mt-2.5 text-[15px] sm:text-[16px] text-[#475569] dark:text-[#9aa5b5] leading-relaxed">
                Most file converters ask you to upload documents to someone else&rsquo;s server. Qbits Converter runs the conversion engine on your own Windows PC instead.
              </p>
            </div>

            <PrivacyArchitectureDiagram />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
              <div className="p-6 rounded-[10px] border border-[#e2e6ed] dark:border-[#212835] bg-[#ffffff] dark:bg-[#12161d]">
                <h3 className="text-[17px] font-semibold text-[#111827] dark:text-[#eef2f6]">
                  What stays on your PC
                </h3>
                <ul className="mt-4 space-y-3 text-[14px] text-[#334155] dark:text-[#cbd5e1] leading-relaxed">
                  {STAYS_ON_PC.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#16a34a] dark:text-[#4ade80] mt-0.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-[10px] border border-[#e2e6ed] dark:border-[#212835] bg-[#ffffff] dark:bg-[#12161d]">
                <h3 className="text-[17px] font-semibold text-[#111827] dark:text-[#eef2f6]">
                  What we never do
                </h3>
                <ul className="mt-4 space-y-3 text-[14px] text-[#334155] dark:text-[#cbd5e1] leading-relaxed">
                  {NEVER_DONE.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <X className="w-4 h-4 text-[#e5484d] mt-0.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5 p-5 rounded-[10px] border border-[#e2e6ed] dark:border-[#212835] bg-[#ffffff] dark:bg-[#12161d] text-[14px] text-[#475569] dark:text-[#a2adbd] leading-relaxed">
              <strong className="font-semibold text-[#111827] dark:text-[#eef2f6]">About license verification:</strong>{' '}
              A license sign-in is required before converting. The app re-verifies your license online and stores a local session on your device so it can keep working offline for up to 15 days between checks. Only license status is checked—your files, file contents, and PDF passwords stay on your PC.
            </div>
          </div>
        </section>

        {/* 7. Built for real workflows */}
        <section id="features" className="reveal-section py-16 sm:py-22 border-t border-[#e2e6ed] dark:border-[#1c232e] bg-[#ffffff] dark:bg-[#10141c]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="max-w-[640px]">
              <div className="text-[12.5px] font-medium text-[#e5484d] mb-2">Workflow</div>
              <h2 className="text-[26px] sm:text-[34px] font-semibold tracking-tight text-[#111827] dark:text-[#f3f6fa]" style={{ textWrap: 'balance' }}>
                Built for real workflows
              </h2>
              <p className="mt-2.5 text-[15px] sm:text-[16px] text-[#475569] dark:text-[#9aa5b5] leading-relaxed">
                Small practical defaults save time when you convert files every day.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
              {WORKFLOW_FEATURES.map((feat, idx) => (
                <div
                  key={feat.title}
                  className="p-5 rounded-[10px] border border-[#e2e6ed] dark:border-[#212835] bg-[#f8f9fb] dark:bg-[#141923]"
                >
                  <div className="inline-flex p-2 rounded-[7px] border border-[#e2e6ed] dark:border-[#212936] bg-[#ffffff] dark:bg-[#10141c] mb-3">
                    {workflowIcon(idx)}
                  </div>
                  <h3 className="text-[15px] font-semibold text-[#111827] dark:text-[#eef2f6]">
                    {feat.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] text-[#475569] dark:text-[#9aa5b5] leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Optional AI Models with Interactive Cutout Preview */}
        <section className="reveal-section py-16 sm:py-22 border-t border-[#e2e6ed] dark:border-[#1c232e]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="max-w-[680px]">
              <div className="text-[12.5px] font-medium text-[#e5484d] mb-2">Offline AI Models</div>
              <h2 className="text-[26px] sm:text-[34px] font-semibold tracking-tight text-[#111827] dark:text-[#f3f6fa]" style={{ textWrap: 'balance' }}>
                Offline AI background removal, sized for your PC
              </h2>
              <p className="mt-2.5 text-[15px] sm:text-[16px] text-[#475569] dark:text-[#9aa5b5] leading-relaxed">
                The background remover ships with a small offline model ready right after install. If you want extra precision, you can download larger models in Settings—and remove them any time. Your photos are never sent to a remote service.
              </p>
            </div>

            <AiCutoutPreview />
          </div>
        </section>

        {/* 9. How it works in 3 steps */}
        <section className="reveal-section py-16 sm:py-22 border-t border-[#e2e6ed] dark:border-[#1c232e] bg-[#ffffff] dark:bg-[#10141c]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="text-[12.5px] font-medium text-[#e5484d] mb-2">Getting Started</div>
            <h2 className="text-[26px] sm:text-[34px] font-semibold tracking-tight text-[#111827] dark:text-[#f3f6fa]" style={{ textWrap: 'balance' }}>
              How it works
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
              {HOW_IT_WORKS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="p-6 rounded-[10px] border border-[#e2e6ed] dark:border-[#212835] bg-[#f8f9fb] dark:bg-[#141923]"
                >
                  <div className="text-[28px] font-mono tabular-nums font-semibold text-[#e5484d]/85 leading-none">
                    {item.step}
                  </div>
                  <h3 className="mt-4 text-[16px] font-semibold text-[#111827] dark:text-[#eef2f6]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] text-[#475569] dark:text-[#9aa5b5] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 10. Pricing / Licensing Block */}
        <section id="download" className="reveal-section py-16 sm:py-22 border-t border-[#e2e6ed] dark:border-[#1c232e]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="max-w-[660px]">
              <div className="text-[12.5px] font-medium text-[#e5484d] mb-2">Licensing</div>
              <h2 className="text-[26px] sm:text-[34px] font-semibold tracking-tight text-[#111827] dark:text-[#f3f6fa]" style={{ textWrap: 'balance' }}>
                Licensing and download
              </h2>
              <p className="mt-2.5 text-[15px] sm:text-[16px] text-[#475569] dark:text-[#9aa5b5] leading-relaxed">
                A license sign-in is required before converting. Replace the placeholder pricing and installer link below with your release details.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-8">
              {PRICING_PLANS.map((plan) => (
                <div
                  key={plan.name}
                  className={`p-6 rounded-[10px] border bg-[#ffffff] dark:bg-[#12161d] flex flex-col justify-between ${
                    plan.highlighted
                      ? 'surface-elevated border-[#e5484d]/60'
                      : 'border-[#e2e6ed] dark:border-[#212835]'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-[18px] font-semibold text-[#111827] dark:text-[#eef2f6]">
                        {plan.name}
                      </h3>
                      <span className="text-[12px] text-[#64748b] dark:text-[#8f9bad]">
                        {plan.cadence}
                      </span>
                    </div>
                    <div className="mt-3 text-[24px] font-semibold tracking-tight text-[#111827] dark:text-[#f3f6fa] tabular-nums">
                      {plan.price}
                    </div>
                    <p className="mt-2 text-[14px] text-[#475569] dark:text-[#9aa5b5] leading-relaxed">
                      {plan.summary}
                    </p>
                    <ul className="mt-5 space-y-2.5 text-[13.5px] text-[#334155] dark:text-[#cbd5e1]">
                      {plan.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#e5484d] mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#eef1f5] dark:border-[#1c232e]">
                    <a
                      href={plan.ctaHref}
                      className={`inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-[8px] text-[14px] font-semibold transition-colors ${
                        plan.highlighted
                          ? 'bg-[#e5484d] hover:bg-[#d33a40] text-white'
                          : 'border border-[#d0d6e0] dark:border-[#283140] bg-[#f8f9fb] dark:bg-[#161c26] hover:border-[#94a3b8] dark:hover:border-[#3c485c] text-[#111827] dark:text-[#eef2f6]'
                      }`}
                    >
                      <Download className="w-4 h-4" />
                      <span>{plan.ctaLabel}</span>
                    </a>
                    <div className="mt-2 text-[12px] text-[#64748b] dark:text-[#8f9bad] text-center font-mono">
                      Installer target: [DOWNLOAD_URL]
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 px-4 py-3 rounded-[8px] border border-[#e2e6ed] dark:border-[#212835] bg-[#ffffff] dark:bg-[#12161d] flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#475569] dark:text-[#8f9bad] tabular-nums">
              <span>Platform: [WINDOWS_REQUIREMENTS_PLACEHOLDER, e.g. Windows 10 / 11 (64-bit)]</span>
              <span>Release: Version 1.1.3 · Publisher: Qbits Labs</span>
            </div>
          </div>
        </section>

        {/* 11. FAQ Accordion */}
        <section id="faq" className="reveal-section py-16 sm:py-22 border-t border-[#e2e6ed] dark:border-[#1c232e] bg-[#ffffff] dark:bg-[#10141c]">
          <div className="max-w-[900px] mx-auto px-4 sm:px-6">
            <div className="text-[12.5px] font-medium text-[#e5484d] mb-2">Support &amp; FAQ</div>
            <h2 className="text-[26px] sm:text-[34px] font-semibold tracking-tight text-[#111827] dark:text-[#f3f6fa]" style={{ textWrap: 'balance' }}>
              Frequently asked questions
            </h2>

            <div className="mt-8 divide-y divide-[#e2e6ed] dark:divide-[#1f2632] border-y border-[#e2e6ed] dark:border-[#1f2632]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                const panelId = `faq-panel-${idx}`;
                const btnId = `faq-button-${idx}`;
                return (
                  <div key={item.q}>
                    <h3>
                      <button
                        id={btnId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full py-4 flex items-center justify-between gap-4 text-left text-[15.5px] font-semibold text-[#111827] dark:text-[#eef2f6] hover:text-[#e5484d] dark:hover:text-[#ff787c] transition-colors cursor-pointer"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#64748b] dark:text-[#8f9bad] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </h3>
                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        className="pb-4 text-[14.5px] text-[#475569] dark:text-[#9aa5b5] leading-relaxed"
                      >
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 12. Final CTA Band */}
        <section className="reveal-section py-16 sm:py-22 border-t border-[#e2e6ed] dark:border-[#1c232e]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="surface-elevated p-8 sm:p-10 rounded-[10px] border border-[#d0d6e0] dark:border-[#242c38] bg-[#ffffff] dark:bg-[#12161d] flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-tight text-[#111827] dark:text-[#f3f6fa]">
                  Convert locally. Keep control.
                </h2>
                <p className="mt-2 text-[15px] text-[#475569] dark:text-[#9aa5b5]">
                  Qbits Converter v1.1.3 for Windows · No file uploads · Works offline for up to 15 days.
                </p>
              </div>
              <a
                href="[DOWNLOAD_URL]"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[8px] bg-[#e5484d] hover:bg-[#d33a40] text-white text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" />
                <span>Download for Windows</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* 13. Enterprise Multi-Column Footer */}
      <footer className="border-t border-[#e2e6ed] dark:border-[#1c232e] bg-[#ffffff] dark:bg-[#0d1117] py-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#e5e9f0] dark:border-[#1c232e]">
            <div className="md:col-span-6">
              <div className="inline-flex items-center gap-2.5 text-[15px] font-semibold text-[#111827] dark:text-[#eef2f6]">
                <QLogo size={24} />
                <span>Qbits Converter</span>
              </div>
              <p className="mt-3 text-[13.5px] text-[#475569] dark:text-[#8f9bad] max-w-[44ch] leading-relaxed">
                Local file conversion for Windows by Qbits Labs (Quantum Bits IT Solutions). Convert images, PDFs, documents, video, and audio without uploading files.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-[13.5px]">
              <div className="font-semibold text-[#111827] dark:text-[#eef2f6]">Product</div>
              <ul className="space-y-2 text-[#475569] dark:text-[#8f9bad]">
                <li><a href="#features" className="hover:text-[#111827] dark:hover:text-white transition-colors">Features</a></li>
                <li><a href="#tools" className="hover:text-[#111827] dark:hover:text-white transition-colors">Supported tools</a></li>
                <li><a href="#privacy" className="hover:text-[#111827] dark:hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#download" className="hover:text-[#111827] dark:hover:text-white transition-colors">Licensing &amp; download</a></li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-[13.5px]">
              <div className="font-semibold text-[#111827] dark:text-[#eef2f6]">Qbits Labs</div>
              <ul className="space-y-2 text-[#475569] dark:text-[#8f9bad]">
                <li>
                  <a href="https://qbitslabs.com" target="_blank" rel="noreferrer" className="hover:text-[#111827] dark:hover:text-white transition-colors">
                    qbitslabs.com
                  </a>
                </li>
                <li>
                  <a href="mailto:support@qbitslabs.com" className="hover:text-[#111827] dark:hover:text-white transition-colors">
                    support@qbitslabs.com
                  </a>
                </li>
                <li><a href="#faq" className="hover:text-[#111827] dark:hover:text-white transition-colors">FAQ</a></li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLicensesModalOpen(true)}
                    className="hover:text-[#111827] dark:hover:text-white transition-colors cursor-pointer"
                  >
                    Third-party licenses
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-[12.5px] text-[#64748b] dark:text-[#7f8b9c] tabular-nums">
            <span>Qbits Labs · Quantum Bits IT Solutions</span>
            <span>Version 1.1.3 · Files stay on your PC</span>
          </div>
        </div>
      </footer>

      {/* Third-Party Licenses Modal */}
      {licensesModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="licenses-modal-title"
          onClick={() => setLicensesModalOpen(false)}
        >
          <div
            className="w-full max-w-[540px] rounded-[10px] border border-[#d6dbe3] dark:border-[#242c38] bg-[#ffffff] dark:bg-[#12161d] p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <h2 id="licenses-modal-title" className="text-[17px] font-semibold text-[#111827] dark:text-[#eef2f6]">
                Third-party licenses
              </h2>
              <button
                type="button"
                onClick={() => setLicensesModalOpen(false)}
                aria-label="Close third-party licenses"
                className="p-1.5 rounded-[6px] text-[#64748b] hover:text-[#111827] dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-3 space-y-3 text-[13.5px] text-[#475569] dark:text-[#9aa5b5] leading-relaxed">
              <p>
                Qbits Converter v1.1.3 runs local media, document, OCR, and background-removal tools on your computer. Full third-party license texts are included inside the Windows desktop app under <strong>About → Third-party licenses</strong>.
              </p>
              <ul className="space-y-1.5 text-[13px]">
                <li>· FFmpeg (local video and audio encoding/trimming)</li>
                <li>· Local OCR and PDF/document conversion libraries</li>
                <li>· Background removal models (MIT / Apache-2.0, stored locally)</li>
              </ul>
            </div>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setLicensesModalOpen(false)}
                className="px-4 py-2 rounded-[8px] bg-[#e5484d] hover:bg-[#d33a40] text-white text-[13px] font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
