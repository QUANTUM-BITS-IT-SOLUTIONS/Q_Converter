export type ToolCategoryId = 'image' | 'pdf' | 'document' | 'video' | 'audio';

export interface ToolItem {
  name: string;
  description: string;
  category: ToolCategoryId;
}

export interface CategorySummary {
  id: ToolCategoryId;
  label: string;
  shortTitle: string;
  description: string;
  examples: string[];
  mockupSubtitle: string;
}

export const CATEGORIES: CategorySummary[] = [
  {
    id: 'image',
    label: 'Image',
    shortTitle: 'Image Converter',
    description: 'Convert HEIC, JPG, PNG, WebP, AVIF, and SVG locally, including batches and background removal.',
    examples: ['HEIC to JPG / PNG', 'Batch Image Conversion', 'Image to AVIF / WebP', 'AI Background Remover'],
    mockupSubtitle: 'Convert HEIC, JPG, PNG, and WebP locally, including batches.',
  },
  {
    id: 'pdf',
    label: 'PDF Tools',
    shortTitle: 'PDF Tools',
    description: 'Turn PDFs into Office files or images, merge, split, compress, protect, and run local OCR.',
    examples: ['PDF to Word / Excel', 'Merge, Split & Compress', 'Protect & Unlock PDF', 'Searchable PDF (OCR)'],
    mockupSubtitle: 'Turn PDFs into other files, merge or split them, and compress them.',
  },
  {
    id: 'document',
    label: 'Document',
    shortTitle: 'Document Converter',
    description: 'Convert Word, Excel, PowerPoint, Markdown, CSV, JSON, and scanned images directly on your PC.',
    examples: ['Word & PPTX to PDF', 'XLSX to CSV / PDF', 'CSV ↔ JSON / XLSX', 'Image to Searchable Text'],
    mockupSubtitle: 'Convert Office documents on this computer.',
  },
  {
    id: 'video',
    label: 'Video',
    shortTitle: 'Video Converter',
    description: 'Record HTML pages to MP4 and convert or trim video files locally using FFmpeg.',
    examples: ['Record HTML to MP4', 'MOV / WebM / GIF', 'Video Compress & MP3', 'Video Trim'],
    mockupSubtitle: 'Record HTML to MP4, or convert video files with FFmpeg.',
  },
  {
    id: 'audio',
    label: 'Audio',
    shortTitle: 'Audio Converter',
    description: 'Convert between MP3, WAV, AAC, FLAC, OGG, and M4A or trim clips by start and end time.',
    examples: ['MP3 ↔ WAV / FLAC', 'AAC / OGG / M4A', 'Audio Trim', 'Custom Audio Bitrate'],
    mockupSubtitle: 'Convert MP3 and WAV without uploading the audio.',
  },
];

export const ALL_TOOLS: ToolItem[] = [
  // Image
  { category: 'image', name: 'HEIC to JPG / PNG', description: 'Convert iPhone HEIC and HEIF photos locally.' },
  { category: 'image', name: 'JPG to PNG / WebP', description: 'Convert JPEG images to PNG or WebP.' },
  { category: 'image', name: 'PNG to JPG / WebP', description: 'Convert PNG images to JPG or WebP.' },
  { category: 'image', name: 'WebP to JPG / PNG', description: 'Convert WebP images back to JPG or PNG.' },
  { category: 'image', name: 'Batch Image Conversion', description: 'Convert a whole folder or set of images to one output format.' },
  { category: 'image', name: 'Image Resize', description: 'Resize images with an optional aspect-ratio lock.' },
  { category: 'image', name: 'Image Compress', description: 'Compress images with adjustable quality settings.' },
  { category: 'image', name: 'Image to WebP', description: 'Convert common image formats to WebP.' },
  { category: 'image', name: 'Image to AVIF', description: 'Convert common image formats to AVIF.' },
  { category: 'image', name: 'SVG to PNG', description: 'Render SVG files to PNG with custom dimensions.' },
  { category: 'image', name: 'AI Background Remover', description: 'Cut out a subject on this PC using an offline model and save a PNG.' },

  // PDF Tools
  { category: 'pdf', name: 'PDF to Word', description: 'Convert a PDF into an editable Word document.' },
  { category: 'pdf', name: 'PDF to Excel', description: 'Pull PDF tables and text into an Excel workbook.' },
  { category: 'pdf', name: 'PDF to JPG / PNG', description: 'Export each PDF page as a JPG or PNG image.' },
  { category: 'pdf', name: 'Images to PDF', description: 'Combine images into one PDF or save each as a separate PDF.' },
  { category: 'pdf', name: 'Merge PDF', description: 'Combine selected PDFs into one file, in your chosen order.' },
  { category: 'pdf', name: 'Split PDF', description: 'Save each page to its own PDF, or extract specific page ranges.' },
  { category: 'pdf', name: 'Compress PDF', description: 'Rewrite a PDF so it takes less space.' },
  { category: 'pdf', name: 'Unlock PDF', description: 'Remove PDF password protection locally using the correct password.' },
  { category: 'pdf', name: 'Protect PDF', description: 'Set a password and document permissions.' },
  { category: 'pdf', name: 'Rotate PDF Pages', description: 'Rotate all or selected pages by 90, 180, or 270 degrees.' },
  { category: 'pdf', name: 'Reorder PDF Pages', description: 'Reorder pages using a custom page-order list.' },
  { category: 'pdf', name: 'Delete PDF Pages', description: 'Remove selected pages from a PDF.' },
  { category: 'pdf', name: 'Watermark PDF', description: 'Apply a text or image watermark to PDF pages.' },
  { category: 'pdf', name: 'Add PDF Page Numbers', description: 'Add page numbers with custom placement style and position.' },
  { category: 'pdf', name: 'PDF to Searchable PDF (OCR)', description: 'Add an OCR text layer to scanned pages while keeping existing text intact.' },
  { category: 'pdf', name: 'Image to Searchable PDF', description: 'Create searchable PDF documents directly from images using OCR.' },
  { category: 'pdf', name: 'PDF to TXT (OCR Fallback)', description: 'Extract text from PDF files and save plain TXT output.' },

  // Document
  { category: 'document', name: 'Word to PDF', description: 'Convert DOC and DOCX files to PDF.' },
  { category: 'document', name: 'DOCX to TXT', description: 'Extract text from a Word document into a plain TXT file.' },
  { category: 'document', name: 'XLSX to CSV', description: 'Export each worksheet in an Excel workbook to CSV.' },
  { category: 'document', name: 'PPTX to PDF', description: 'Convert PowerPoint PPTX slides to PDF.' },
  { category: 'document', name: 'PPTX to Images', description: 'Export PowerPoint slides as PNG or JPG images.' },
  { category: 'document', name: 'Excel to PDF', description: 'Convert XLS and XLSX workbooks to PDF.' },
  { category: 'document', name: 'CSV to JSON / XLSX', description: 'Convert CSV rows into JSON records or an Excel workbook.' },
  { category: 'document', name: 'JSON to CSV', description: 'Flatten JSON data and export it as CSV columns.' },
  { category: 'document', name: 'Markdown to PDF / HTML', description: 'Convert Markdown notes into formatted PDF or HTML files.' },
  { category: 'document', name: 'TXT to PDF', description: 'Convert plain text files into PDF.' },
  { category: 'document', name: 'Image to Searchable Text (OCR)', description: 'Extract searchable plain text from images locally.' },

  // Video
  { category: 'video', name: 'HTML to MP4', description: 'Record an HTML project to H.264 MP4 with built-in resolution, frame rate, and duration defaults.' },
  { category: 'video', name: 'FFmpeg Video Conversions', description: 'Convert video files locally (MP4 to GIF, MOV to MP4, MP4 to WebM, Video Compress, Video to MP3) with default resolution, FPS, and quality settings.' },
  { category: 'video', name: 'Video Trim', description: 'Trim video clips by start and end time (hours, minutes, seconds, milliseconds).' },

  // Audio
  { category: 'audio', name: 'MP3, WAV, AAC, FLAC, OGG & M4A', description: 'Convert between MP3, WAV, AAC, FLAC, OGG, and M4A locally with configurable audio bitrate.' },
  { category: 'audio', name: 'Audio Trim', description: 'Trim audio clips precisely by start and end time without uploading.' },
];

export const TRUST_ITEMS = [
  {
    id: 'no-upload',
    title: 'Files never uploaded',
    detail: 'All conversions run locally on your Windows PC.',
  },
  {
    id: 'offline-grace',
    title: 'Works offline (15-day grace)',
    detail: 'Re-verifies online every 15 days; works offline in between.',
  },
  {
    id: 'no-reports',
    title: 'No usage reports or file contents collected',
    detail: 'File contents, names, and PDF passwords stay private.',
  },
  {
    id: 'bilingual',
    title: 'English & Hindi interface',
    detail: 'Switch between English and हिन्दी for menus and labels.',
  },
];

export const STAYS_ON_PC = [
  'The files you choose and the converted files saved in your output folder',
  'Your settings, including output folder, theme, language, and quality defaults',
  'Conversion history (file name, tool, result, and time only — clearable any time)',
  'Optional AI background-removal models you choose to download',
];

export const NEVER_DONE = [
  'Upload your source files or converted results to Qbits Labs or any online service',
  'Collect or transmit file contents, document text, or PDF passwords',
  'Send background usage reports or conversion analytics from your PC',
];

export const WORKFLOW_FEATURES = [
  {
    title: 'Batch conversions',
    description: 'Select multiple images or PDFs at once and convert them together in a single local pass.',
  },
  {
    title: 'Global "Find a conversion" bar',
    description: 'Search across every Image, PDF, Document, Video, and Audio tool from the top bar.',
  },
  {
    title: 'Conversion History actions',
    description: 'Review recent jobs with quick Open and Folder buttons, or clear your local history in one click.',
  },
  {
    title: 'Custom folder and quality defaults',
    description: 'Set your default output folder, image quality, PDF JPEG quality, video resolution, FPS, and audio bitrate.',
  },
  {
    title: 'Dark, Light, and System themes',
    description: 'Match Windows automatically or switch between dark and light workspaces inside Settings.',
  },
  {
    title: 'English and Hindi UI',
    description: 'Switch the interface between English and हिन्दी while keeping your local file names and dates intact.',
  },
];

export const AI_MODELS = [
  {
    name: 'Fast',
    size: '~5 MB',
    detail: 'Ships with the app as a small offline model. Cuts out subjects on your PC without downloading large files.',
    badge: 'Included offline model',
  },
  {
    name: 'General lite',
    size: '~224 MB',
    detail: 'Optional download in Settings for broader general-subject cutouts stored directly in your local app folder.',
    badge: 'Optional in Settings',
  },
  {
    name: 'Portrait',
    size: '~973 MB',
    detail: 'Optional high-detail portrait matting model downloaded only when you choose it in Settings.',
    badge: 'Optional in Settings',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Install and sign in',
    description: 'Install Qbits Converter on Windows and sign in once to verify your license. After that, the app works offline for up to 15 days between checks.',
  },
  {
    step: '02',
    title: 'Pick a tool and drop in your files',
    description: 'Choose Image, PDF, Document, Video, or Audio from the sidebar—or use Find a conversion—and add your files.',
  },
  {
    step: '03',
    title: 'Get results in your chosen folder',
    description: 'Your PC processes the conversion locally and writes the output straight to your configured folder, with Open and Folder shortcuts ready.',
  },
];

export const PRICING_PLANS = [
  {
    name: 'Free trial',
    price: '[FREE_TRIAL_PRICE / $0]',
    cadence: '[TRIAL_DURATION, e.g. 7-day trial]',
    summary: 'Test local conversions on your Windows PC before committing to a license.',
    ctaLabel: 'Download for Windows',
    ctaHref: '[DOWNLOAD_URL]',
    highlighted: false,
    items: [
      'All 5 local toolsets (Image, PDF, Document, Video, Audio)',
      'Offline execution — files never leave your PC',
      'License sign-in required before converting',
      '[TRIAL_LIMIT_PLACEHOLDER, e.g. Edit trial terms here]',
    ],
  },
  {
    name: 'Pro',
    price: '[PRICE_PLACEHOLDER]',
    cadence: '[BILLING_CADENCE, e.g. per year / one-time]',
    summary: 'Full desktop access for individuals and teams working with sensitive local files.',
    ctaLabel: 'Download for Windows',
    ctaHref: '[DOWNLOAD_URL]',
    highlighted: true,
    items: [
      'Unlimited local conversions & batch processing',
      '15-day offline grace period between license checks',
      'Optional offline AI background-removal models',
      '[PRO_SUPPORT_PLACEHOLDER, e.g. Priority email support]',
    ],
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Do my files get uploaded?',
    a: 'No. Every conversion runs locally on your Windows computer. Qbits Converter does not upload your files to Qbits Labs or to any third-party online converter.',
  },
  {
    q: 'Does it work offline?',
    a: 'Yes. After a successful online license check, Qbits Converter keeps working without an internet connection for up to 15 days. Your conversions themselves never require internet access.',
  },
  {
    q: 'Which OS is supported?',
    a: 'Qbits Converter v1.1.3 is built for Windows ([WINDOWS_REQUIREMENTS_PLACEHOLDER, e.g. Windows 10 / 11 64-bit]).',
  },
  {
    q: 'What happens when my license is checked?',
    a: 'A license sign-in is required before converting. During a check, the app contacts the licensing service to verify your license status and store a local session on your PC. Your files, file contents, and PDF passwords are never sent.',
  },
  {
    q: 'Can I use it in Hindi?',
    a: 'Yes. In Settings under Language, you can switch the interface between English and हिन्दी. Your own file names and dates stay as they are.',
  },
  {
    q: 'Does the background remover use the cloud?',
    a: 'No. The AI Background Remover runs on your PC using a small built-in offline model (~5 MB), with optional larger models (~224 MB General lite and ~973 MB Portrait) you can download from Settings. Photos are never sent to a remote service.',
  },
  {
    q: 'How do I clear my history?',
    a: 'Open Conversion History in the sidebar and click Clear History, or use Clear conversion history inside Settings. You can also choose to remove downloaded AI models or clear your local app data folder at any time.',
  },
  {
    q: 'How do I get support?',
    a: 'Email support@qbitslabs.com or visit qbitslabs.com for help with installation, licensing, or conversions.',
  },
];
