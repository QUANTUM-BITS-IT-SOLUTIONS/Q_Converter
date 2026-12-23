<div align="center">

# Qbits Converter — Web Landing Page

**Privacy-first local file conversion for Windows · by Qbits Labs**

![Version](https://img.shields.io/badge/version-1.1.3-e5484d?style=flat-square)
![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)
![Static Site](https://img.shields.io/badge/deploy-static_only-16a34a?style=flat-square)

[Quick Start](#quick-start) · [Architecture](#architecture) · [Page Map](#page-map) · [Tool Catalog](#tool-catalog-44-tools) · [Checklist](#pre-release-checklist)

</div>

---

## Quick Start

```bash
npm install
npm run dev
```

Opens at `http://localhost:3000` (`--host=0.0.0.0`). No `.env` file, backend, or API key required.

| Script | Command | Purpose |
| --- | --- | --- |
| `dev` | `npm run dev` | Start Vite dev server on port `3000` |
| `build` | `npm run build` | Bundle static site to `dist/` |
| `preview` | `npm run preview` | Preview production `dist/` locally |
| `lint` | `npm run lint` | Type-check with `tsc --noEmit` |
| `clean` | `npm run clean` | Remove `dist/` (PowerShell: `Remove-Item -Recurse -Force dist`) |

---

## Architecture

```mermaid
flowchart LR
  HTML["index.html (Fonts & Theme Init)"] --> MAIN["src/main.tsx"]
  CSS["src/index.css (Tailwind v4 & Surfaces)"] --> MAIN
  MAIN --> APP["src/App.tsx (Layout, State & Sections)"]
  DATA["src/data/qbitsData.ts (44 Tools, Plans, FAQs)"] --> APP

  APP --> LOGO["QLogo.tsx"]
  APP --> SIM["HeroSimulator.tsx (Drag & Drop Sandbox)"]
  APP --> MOCK["AppMockup.tsx (Interactive App Preview)"]
  APP --> BENTO["BentoWorkspace.tsx (5-Category Grid)"]
  APP --> PRIV["PrivacyArchitectureDiagram.tsx"]
  APP --> AI["AiCutoutPreview.tsx (Offline Models)"]

  DATA -.-> BENTO
  DATA -.-> SIM
  DATA -.-> AI
```

---

## App Privacy Model (As Presented on Page)

```mermaid
flowchart LR
  subgraph PC["Your Windows PC (Offline-Capable · 0 Bytes Uploaded)"]
    direction LR
    IN["Source Files"] --> ENG["Local Engine (FFmpeg · OCR · Offline Cutout)"]
    ENG --> OUT["Output Folder"]
  end

  LIC["Qbits Licensing Service (15-Day Offline Grace)"]
  ENG -. "License status only — no files or passwords" .-> LIC
```

---

## Page Map

| # | Section | Source | Interactive Controls |
| :---: | --- | --- | --- |
| 1 | Sticky Navbar | `App.tsx` | Section links, mobile drawer, download CTA |
| 2 | Hero + Utility Bar | `App.tsx` + `HeroSimulator.tsx` | Light/Dark toggle (`qbits-theme`), drag/drop or file picker simulator |
| 3 | Desktop Window Mockup | `AppMockup.tsx` | Auto-tour (pause/resume), sidebar tabs, search, EN/हिन्दी toggle, tool preview |
| 4 | Trust Strip | `App.tsx` | 4 privacy & locale highlights |
| 5 | Five Tools, One Workspace | `BentoWorkspace.tsx` | Click any card to jump to & filter that category |
| 6 | Tool Index (44 Tools) | `App.tsx` | Live search input + keyboard-accessible category tabs (`←` `→` `Home` `End`) |
| 7 | Privacy by Design | `PrivacyArchitectureDiagram.tsx` | Local boundary diagram + stays-on-PC vs. never-done comparison |
| 8 | Built for Real Workflows | `App.tsx` | 6 workflow highlight cards |
| 9 | Offline Background Removal | `AiCutoutPreview.tsx` | Original vs. Transparent PNG toggle + 3 model cards |
| 10 | How It Works | `App.tsx` | 3-step onboarding cards |
| 11 | Licensing & Download | `App.tsx` | `Free trial` and `Pro` plan cards (placeholders ready) |
| 12 | FAQ | `App.tsx` | 8-item accessible accordion |
| 13 | Final CTA + Footer + Modal | `App.tsx` | Download CTA, Qbits Labs links, Third-party licenses modal |

---

## Tool Catalog (44 Tools)

```mermaid
pie
  title Built-in Conversions by Category (44 Total)
  "PDF Tools (17)" : 17
  "Image (11)" : 11
  "Document (11)" : 11
  "Video (3)" : 3
  "Audio (2)" : 2
```

| Category | Count | Key Capabilities |
| --- | :---: | --- |
| **Image** | `11` | HEIC/JPG/PNG/WebP/AVIF/SVG, batch convert, resize, compress, offline background remover |
| **PDF Tools** | `17` | PDF ↔ Word/Excel/Images/TXT, merge, split, compress, lock/unlock, rotate/reorder/delete, watermark, page numbers, OCR |
| **Document** | `11` | Word/PPTX/Excel/Markdown/TXT, CSV ↔ JSON/XLSX, image OCR to text |
| **Video** | `3` | HTML → MP4, FFmpeg conversions (GIF, MOV→MP4, WebM, compress, MP3), trim |
| **Audio** | `2` | MP3/WAV/AAC/FLAC/OGG/M4A conversion, trim |

### Offline Background-Removal Models

| Model | Size | Availability |
| --- | :---: | --- |
| **Fast** | `~5 MB` | Included offline |
| **General lite** | `~224 MB` | Optional download in Settings |
| **Portrait** | `~973 MB` | Optional download in Settings |

---

## Components & Files

```text
.
├── index.html                               # Entry, SEO/OG tags, fonts, theme init
├── package.json                             # Dependencies & scripts
├── tsconfig.json                            # TypeScript config
├── vite.config.ts                           # Vite + React + Tailwind v4
└── src/
    ├── main.tsx                             # Root mount
    ├── index.css                            # Custom surfaces, grid bg, scroll reveal
    ├── App.tsx                              # Page shell & state
    ├── data/qbitsData.ts                    # Single source of truth (edit copy here)
    └── components/
        ├── AiCutoutPreview.tsx              # PNG cutout toggle + model picker
        ├── AppMockup.tsx                    # Interactive Windows window preview
        ├── BentoWorkspace.tsx               # 5-category overview grid
        ├── HeroSimulator.tsx                # Simulated client-side dropzone
        ├── PrivacyArchitectureDiagram.tsx   # Execution boundary diagram
        └── QLogo.tsx                        # Inline SVG logo mark
```

| Stack Layer | Package | Version | Role |
| --- | --- | --- | --- |
| UI | `react` / `react-dom` | `^19.0.1` | Component rendering |
| Language | `typescript` | `^7.0.2` | Type safety (`tsc --noEmit`) |
| Bundler | `vite` | `^8.3.0` | Dev server & static build |
| Styling | `tailwindcss` / `@tailwindcss/vite` | `^4.3.3` | Utility styling & dark mode |
| Icons | `lucide-react` | `^0.546.0` | UI iconography |
| Fonts | Plus Jakarta Sans · JetBrains Mono | Google Fonts | Display & mono typography |

---

## Pre-Release Checklist

Replace every placeholder before deploying:

| Done | Placeholder | File(s) | Replace With |
| :---: | --- | --- | --- |
| [ ] | `[DOWNLOAD_URL]` | `src/App.tsx`, `src/data/qbitsData.ts` | Windows installer link |
| [ ] | `[FREE_TRIAL_PRICE / $0]` | `src/data/qbitsData.ts` | Trial price label |
| [ ] | `[TRIAL_DURATION, e.g. 7-day trial]` | `src/data/qbitsData.ts` | Trial duration |
| [ ] | `[TRIAL_LIMIT_PLACEHOLDER, e.g. Edit trial terms here]` | `src/data/qbitsData.ts` | Trial limits / terms |
| [ ] | `[PRICE_PLACEHOLDER]` | `src/data/qbitsData.ts` | Pro license price |
| [ ] | `[BILLING_CADENCE, e.g. per year / one-time]` | `src/data/qbitsData.ts` | Pro billing cadence |
| [ ] | `[PRO_SUPPORT_PLACEHOLDER, e.g. Priority email support]` | `src/data/qbitsData.ts` | Pro support detail |
| [ ] | `[WINDOWS_REQUIREMENTS_PLACEHOLDER, ...]` | `src/App.tsx`, `src/data/qbitsData.ts` | Supported Windows version(s) |
| [ ] | Helper note + `Installer target:` line | `src/App.tsx` | Remove after wiring live URL |

---

## Deployment & Info

| Item | Details |
| --- | --- |
| **Build Output** | Static `dist/` folder — deploy to Netlify, Vercel, Cloudflare Pages, or GitHub Pages |
| **Runtime / Env Vars** | None required |
| **Browser Storage** | `localStorage` key `qbits-theme` only (no cookies, no analytics) |
| **Publisher** | Qbits Labs (Quantum Bits IT Solutions) |
| **Website / Support** | [qbitslabs.com](https://qbitslabs.com) · [support@qbitslabs.com](mailto:support@qbitslabs.com) |
