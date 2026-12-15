import type { BilingualText } from "@/context/LanguageContext";

export type ProjectCategory = "mobile" | "web" | "enterprise";

export interface ProjectGalleryItem {
  src: string;
  alt: BilingualText;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: BilingualText;
  category: ProjectCategory;
  categoryLabel: BilingualText;
  year: string;
  timeframe: BilingualText;
  role: BilingualText;
  summary: BilingualText;
  problem: BilingualText;
  solution: BilingualText;
  architecture: BilingualText;
  features: {
    en: string[];
    id: string[];
  };
  techStack: string[];
  image: string;
  imageKind: "icon" | "screenshot";
  gallery: ProjectGalleryItem[];
  liveUrl?: string;
  accentColor: string;
}

export const PROJECTS: Project[] = [
  {
    id: "laundryemme",
    index: "01",
    title: "LaundryEmme",
    subtitle: {
      en: "Android operations app and public order tracker for UMKM laundry shops",
      id: "Aplikasi operasional Android dan pelacak pesanan publik untuk UMKM laundry",
    },
    category: "mobile",
    categoryLabel: {
      en: "Android SaaS",
      id: "SaaS Android",
    },
    year: "2026",
    timeframe: {
      en: "July 2026",
      id: "Juli 2026",
    },
    role: {
      en: "Android & Backend Developer",
      id: "Pengembang Android & Backend",
    },
    summary: {
      en: "Replaces paper notebooks and Excel recaps with a Jetpack Compose ops app tuned for 2-3 GB RAM phones and a zero-login web order tracker.",
      id: "Menggantikan buku catatan dan rekap Excel dengan aplikasi Jetpack Compose untuk ponsel RAM 2-3 GB serta pelacak pesanan web tanpa login.",
    },
    problem: {
      en: "Indonesian UMKM laundry shops handling clothes, shoes, helmets, bags, carpets, and dolls relied on handwritten notebooks, Excel sheets, and manual WhatsApp chats, making multi-item intake slow and status inquiries repetitive.",
      id: "UMKM laundry yang menangani pakaian, sepatu, helm, tas, karpet, dan boneka masih mengandalkan buku tulis, Excel, dan chat WhatsApp manual sehingga pencatatan pesanan lambat dan pertanyaan status terus berulang.",
    },
    solution: {
      en: "Built a native Kotlin and Jetpack Compose operations app capable of creating multi-item orders (LE-202600001 format) in under 2 minutes, paired with a public Netlify web tracker where customers check progress without logging in.",
      id: "Membangun aplikasi native Kotlin dan Jetpack Compose yang mencatat pesanan multi-item (format LE-202600001) di bawah 2 menit, dipasangkan dengan halaman web publik di Netlify agar pelanggan dapat melacak status tanpa login.",
    },
    architecture: {
      en: "Owner and staff roles authenticate via supabase-kt 3.0.0 against PostgreSQL tables governed by Row-Level Security migrations (001-003). Orders enforce progressive status transitions (Diterima -> Dicuci -> Siap Diambil -> Selesai) with auto-lock upon completion.",
      id: "Peran pemilik dan staf diautentikasi melalui supabase-kt 3.0.0 ke tabel PostgreSQL dengan migrasi Row-Level Security (001-003). Pesanan menerapkan alur status bertahap (Diterima -> Dicuci -> Siap Diambil -> Selesai) dan terkunci otomatis saat selesai.",
    },
    features: {
      en: [
        "Owner and staff role authentication via email or phone with password reset",
        "Multi-item order creation under 2 minutes with LE-202600001 sequence prefix",
        "Progressive order timeline with automatic record lock when marked finished",
        "Owner-only staff account provisioning, performance view, and customer history",
        "Manual WhatsApp notification templates and public zero-login web tracker",
      ],
      id: [
        "Autentikasi peran pemilik dan staf via email atau nomor HP lengkap dengan reset kata sandi",
        "Pencatatan pesanan multi-item di bawah 2 menit dengan awalan nomor LE-202600001",
        "Linimasa status bertahap dengan penguncian otomatis setelah pesanan berstatus selesai",
        "Pengelolaan akun staf, pantauan kinerja, dan riwayat pelanggan khusus pemilik",
        "Template notifikasi WhatsApp manual dan halaman pelacakan web publik tanpa login",
      ],
    },
    techStack: [
      "Kotlin 2.0.21",
      "Jetpack Compose",
      "Material 3",
      "Navigation Compose",
      "Ktor Client 3.0.1",
      "DataStore Preferences",
      "Supabase (Auth & PostgreSQL RLS)",
      "HTML5 / CSS3 / Vanilla JS",
    ],
    image: "images/projects/laundryemme.png",
    imageKind: "icon",
    gallery: [
      {
        src: "images/projects/laundryemme.png",
        alt: {
          en: "LaundryEmme Play Store launcher icon",
          id: "Ikon peluncur LaundryEmme Play Store",
        },
      },
    ],
    liveUrl: "https://cekkodelaundrymu.netlify.app/",
    accentColor: "#2563EB",
  },
  {
    id: "myuinsa",
    index: "02",
    title: "My UINSA Mobile",
    subtitle: {
      en: "Unofficial Android portal wrapper and local class schedule utility",
      id: "Klien Android tidak resmi untuk portal UINSA dan pengingat jadwal kuliah lokal",
    },
    category: "mobile",
    categoryLabel: {
      en: "Android Utility",
      id: "Utilitas Android",
    },
    year: "2026",
    timeframe: {
      en: "August 2026",
      id: "Agustus 2026",
    },
    role: {
      en: "Android Developer",
      id: "Pengembang Android",
    },
    summary: {
      en: "Native Kotlin wrapper for my.uinsa.ac.id and SINAU portals with persistent cookies, shortcut sheet, and a Room SQLite class schedule.",
      id: "Pembungkus native Kotlin untuk portal my.uinsa.ac.id dan SINAU dengan cookie persisten, pintasan portal, dan jadwal kuliah lokal berbasis Room SQLite.",
    },
    problem: {
      en: "UIN Sunan Ampel Surabaya (UINSA) students had to navigate desktop-oriented web portals repeatedly in mobile browsers without quick portal switching, file upload support, or offline schedule reminders.",
      id: "Mahasiswa UIN Sunan Ampel Surabaya (UINSA) harus membuka portal akademik berulang kali di peramban seluler tanpa pintasan cepat, penanganan unggah berkas yang nyaman, atau pengingat jadwal lokal.",
    },
    solution: {
      en: "Created an unofficial Android client (com.emme.uinsanew) that preserves CookieManager sessions without storing passwords or scraping credentials, adding quick portal shortcuts and a local class schedule.",
      id: "Membangun klien Android tidak resmi (com.emme.uinsanew) yang mempertahankan sesi CookieManager tanpa menyimpan kata sandi atau melakukan scraping, dilengkapi pintasan portal dan jadwal kuliah lokal.",
    },
    architecture: {
      en: "Combines Android WebView with DownloadManager file handling, SwipeRefreshLayout, and dedicated offline/SSL error screens alongside a native Room 2.6.1 database and WorkManager background reminder worker.",
      id: "Menggabungkan Android WebView dengan DownloadManager untuk unggah/unduh berkas, SwipeRefreshLayout, dan layar galat offline/SSL bersama basis data lokal Room 2.6.1 serta WorkManager untuk notifikasi pengingat.",
    },
    features: {
      en: [
        "Persistent WebView sessions via CookieManager with JavaScript and DownloadManager support",
        "Pull-to-refresh, double-back exit guard, and dedicated offline or SSL error screens",
        "QuickDashboardSheet shortcuts for My UINSA, SINAU, KRS, Tagihan, and KHS",
        "Native Jadwal Kuliah Lokal screen with date picker and Room SQLite storage",
        "Background class reminder notifications scheduled through WorkManager",
      ],
      id: [
        "Sesi WebView persisten lewat CookieManager dengan dukungan JavaScript dan DownloadManager",
        "Tarik untuk menyegarkan, pengaman keluar dua kali ketuk, dan layar galat offline maupun SSL",
        "Menu QuickDashboardSheet untuk akses cepat ke My UINSA, SINAU, KRS, Tagihan, dan KHS",
        "Layar Jadwal Kuliah Lokal dengan pemilih tanggal dan penyimpanan Room SQLite",
        "Notifikasi pengingat jadwal di latar belakang menggunakan WorkManager",
      ],
    },
    techStack: [
      "Kotlin 2.2.10",
      "Jetpack Compose",
      "Material 3",
      "Android WebView",
      "Room 2.6.1 + KSP",
      "WorkManager 2.9.0",
      "SwipeRefreshLayout",
    ],
    image: "images/projects/myuinsa.png",
    imageKind: "icon",
    gallery: [
      {
        src: "images/projects/myuinsa.png",
        alt: {
          en: "My UINSA Mobile application emblem",
          id: "Logo aplikasi My UINSA Mobile",
        },
      },
    ],
    accentColor: "#0F766E",
  },
  {
    id: "kasq",
    index: "03",
    title: "KasQ (Buku Kas & Utang)",
    subtitle: {
      en: "Multi-tenant debt ledger, cashbook, and WhatsApp receipt generator",
      id: "Buku utang, kas toko multi-tenant, dan notifikasi tagihan WhatsApp",
    },
    category: "web",
    categoryLabel: {
      en: "Web SaaS",
      id: "SaaS Web",
    },
    year: "2026",
    timeframe: {
      en: "July 2026",
      id: "Juli 2026",
    },
    role: {
      en: "Full-Stack Developer",
      id: "Pengembang Full-Stack",
    },
    summary: {
      en: "Mobile-first multi-tenant web ledger isolating store records via JWT and RLS, paired with four one-click WhatsApp receipt templates.",
      id: "Aplikasi catatan kas dan utang multi-tenant dengan isolasi data JWT dan RLS, dilengkapi empat template nota WhatsApp sekali klik.",
    },
    problem: {
      en: "Small shops and warungs lost track of customer credit when paper debt books wore out, lacked monthly cashflow summaries, and had to type payment reminders by hand.",
      id: "Toko kecil dan warung kerap kehilangan catatan piutang di buku kertas, tidak memiliki rekap arus kas bulanan, dan harus mengetik pesan penagihan secara manual.",
    },
    solution: {
      en: "Built a brutalist-styled Vanilla JS SPA backed by Express on Netlify Functions and Supabase PostgreSQL triggers that recalculate balances automatically and open pre-filled WhatsApp messages after each save.",
      id: "Mengembangkan SPA Vanilla JS bergaya brutalist dengan backend Express di Netlify Functions serta trigger PostgreSQL Supabase yang menghitung ulang total utang otomatis dan menyiapkan pesan WhatsApp setelah transaksi disimpan.",
    },
    architecture: {
      en: "Multi-store isolation relies on Supabase Auth JWTs and Row-Level Security behind Helmet-protected Express routes with a 10/min/IP login rate limit. Database triggers maintain total_utang across installment writes.",
      id: "Isolasi antar toko menggunakan JWT Supabase Auth dan Row-Level Security di balik rute Express berproteksi Helmet dengan batas login 10 kali/menit per IP. Trigger basis data menjaga konsistensi kolom total_utang pada setiap cicilan.",
    },
    features: {
      en: [
        "Multi-store JWT isolation with PostgreSQL RLS and 10/min/IP login rate limiting",
        "Customer directory with 08-to-628 phone normalization and duplicate phone checks",
        "300ms debounced search, A-Z/highest-debt/newest sorting, and UTANG/LUNAS badges",
        "Four api.whatsapp.com/send templates for new debt, partial payment, paid off, and reminders",
        "General cashbook (kas) and monthly cashflow reports (laporan)",
      ],
      id: [
        "Isolasi multi-toko dengan JWT, RLS PostgreSQL, dan pembatasan login 10 permintaan/menit per IP",
        "Manajemen pelanggan dengan normalisasi nomor 08 ke 628 serta deteksi nomor ganda",
        "Pencarian debounce 300ms, pengurutan nama/utang tertinggi/terbaru, dan lencana UTANG/LUNAS",
        "Empat template api.whatsapp.com/send untuk catat utang, cicilan, lunas, dan pengingat manual",
        "Buku kas umum (kas) dan laporan arus kas bulanan (laporan)",
      ],
    },
    techStack: [
      "HTML5 / Vanilla CSS",
      "Vanilla JS SPA",
      "Node.js",
      "Express 4.19",
      "Netlify Functions",
      "Helmet & Rate Limit",
      "Supabase (PostgreSQL, RLS, Triggers)",
    ],
    image: "images/projects/kasq.svg",
    imageKind: "icon",
    gallery: [
      {
        src: "images/projects/kasq.svg",
        alt: {
          en: "KasQ geometric icon mark",
          id: "Ikon geometris KasQ",
        },
      },
    ],
    accentColor: "#141413",
  },
  {
    id: "quickinvoice",
    index: "04",
    title: "QuickInvoice",
    subtitle: {
      en: "Local-first browser invoice builder with live A4 preview and PDF export",
      id: "Pembuat faktur lokal di browser dengan pratinjau A4 langsung dan ekspor PDF",
    },
    category: "web",
    categoryLabel: {
      en: "Web Utility",
      id: "Utilitas Web",
    },
    year: "2026",
    timeframe: {
      en: "August 2026",
      id: "Agustus 2026",
    },
    role: {
      en: "Frontend Engineer",
      id: "Engineer Frontend",
    },
    summary: {
      en: "Zero-backend invoice generator with live 210mm x 297mm A4 preview, QRIS upload downsampling, 2x DPI PDF export, and WhatsApp sharing.",
      id: "Generator faktur tanpa backend dengan pratinjau A4 210mm x 297mm langsung, unggah QRIS terkompresi, ekspor PDF 2x DPI, dan kirim ke WhatsApp.",
    },
    problem: {
      en: "Indonesian freelancers, creators, and MSMEs spent too much time fixing broken Word or Excel layouts or creating accounts on login-gated accounting SaaS just to send a single invoice.",
      id: "Pekerja lepas, kreator, dan UMKM menghabiskan waktu merapikan tata letak Word/Excel atau membuat akun di layanan akuntansi berlogin hanya untuk menerbitkan satu faktur.",
    },
    solution: {
      en: "Built a zero-login ES6 module web tool with a dual-pane editor, automatic tax/discount calculations, and A4 PDF rendering under 2 minutes, verified with 25 Chromium E2E tests.",
      id: "Membangun aplikasi web modular ES6 tanpa login dengan editor dua panel, hitung pajak/diskon otomatis, dan cetak PDF A4 di bawah 2 menit, teruji oleh 25 skenario E2E Chromium.",
    },
    architecture: {
      en: "Uses a Pub-Sub Vanilla JS store persisted via debounced localStorage writes, HTML5 Canvas image downsampling (<800px) for logos and QRIS codes, and html2pdf.js paired with @media print CSS.",
      id: "Memakai state store Pub-Sub Vanilla JS yang tersimpan via localStorage debounce, kompresi gambar Canvas HTML5 (<800px) untuk logo dan QRIS, serta html2pdf.js dan CSS @media print.",
    },
    features: {
      en: [
        "Zero-login workflow with debounced localStorage draft persistence",
        "Dual-pane form and live A4 (210mm x 297mm) preview with 50%, 75%, 100% zoom",
        "Three invoice templates (Modern, Classic, Minimal) and IDR, USD, EUR, SGD currencies",
        "Automatic subtotal, percentage or fixed Rp discount, and tax (11% PPN) calculator",
        "2x DPI A4 PDF export via html2pdf.js, QRIS downsampling, and wa.me share composer",
      ],
      id: [
        "Alur kerja tanpa login dengan penyimpanan draf otomatis ke localStorage",
        "Editor dua panel dan pratinjau langsung A4 (210mm x 297mm) dengan zoom 50%, 75%, 100%",
        "Tiga template faktur (Modern, Classic, Minimal) serta mata uang IDR, USD, EUR, SGD",
        "Kalkulator otomatis subtotal, diskon persen atau nominal Rp, dan pajak (PPN 11%)",
        "Ekspor PDF A4 2x DPI via html2pdf.js, kompresi QRIS, dan komposer bagikan wa.me",
      ],
    },
    techStack: [
      "HTML5",
      "CSS3 (Grid & @media print)",
      "Vanilla JS (ES6 Modules)",
      "Pub-Sub Store",
      "html2pdf.js",
      "Chromium E2E (25 tests)",
    ],
    image: "images/projects/quickinvoice.svg",
    imageKind: "icon",
    gallery: [
      {
        src: "images/projects/quickinvoice.svg",
        alt: {
          en: "QuickInvoice logo mark",
          id: "Logo QuickInvoice",
        },
      },
    ],
    accentColor: "#65A30D",
  },
  {
    id: "emmeshop",
    index: "05",
    title: "EmmeShop (Tokoku)",
    subtitle: {
      en: "Multi-seller pre-loved gadget marketplace with stock-grounded AI CS",
      id: "Marketplace gadget pre-loved multi-penjual dengan asisten AI berbasis stok",
    },
    category: "web",
    categoryLabel: {
      en: "Static E-Commerce & AI",
      id: "E-Commerce Statis & AI",
    },
    year: "2026",
    timeframe: {
      en: "July - August 2026",
      id: "Juli - Agustus 2026",
    },
    role: {
      en: "Full-Stack & AI Integration Developer",
      id: "Pengembang Full-Stack & Integrasi AI",
    },
    summary: {
      en: "Zero-server-maintenance multi-seller gadget catalog backed by Supabase, direct WhatsApp seller checkout, and EmmeBot AI customer service.",
      id: "Katalog gadget multi-penjual tanpa pemeliharaan server memakai Supabase, checkout langsung ke WhatsApp penjual, dan asisten AI EmmeBot.",
    },
    problem: {
      en: "Pre-loved gadget resellers needed a shared online catalog with owner-controlled seller approvals and accurate stock Q&A without paying for or maintaining a custom backend server.",
      id: "Penjual gadget bekas membutuhkan katalog bersama dengan persetujuan penjual oleh pemilik dan tanya-jawab stok yang akurat tanpa biaya pemeliharaan server khusus.",
    },
    solution: {
      en: "Engineered a static frontend over Supabase Auth/REST with an owner approval panel, per-seller WhatsApp checkout links, and EmmeBot querying live stock via Groq Llama 3.3 with Gemini and Pollinations failover.",
      id: "Merancang frontend statis di atas Supabase Auth/REST lengkap dengan panel persetujuan penjual, tautan checkout WhatsApp per penjual, dan EmmeBot berbasis Groq Llama 3.3 dengan failover Gemini serta Pollinations.",
    },
    architecture: {
      en: "Seller accounts start in PENDING status until approved in admin.html; a real-time watcher signs out revoked sellers automatically. EmmeBot enforces two-layer anti-prompt-injection guardrails and falls back honestly on empty stock.",
      id: "Akun penjual berstatus PENDING hingga disetujui di admin.html; pemantau real-time otomatis mengeluarkan penjual yang dicabut aksesnya. EmmeBot menerapkan dua lapis pengaman anti-prompt-injection dan menjawab jujur saat stok kosong.",
    },
    features: {
      en: [
        "Seller registration (PENDING queue) and owner approval dashboard with WhatsApp alerts",
        "Real-time session revocation watcher logging out suspended seller accounts",
        "Filterable catalog with per-seller direct WhatsApp checkout routing",
        "EmmeBot AI assistant reading live Supabase inventory with anti-injection guardrails",
        "Groq Cloud (llama-3.3-70b-versatile) primary inference with Gemini and Pollinations failover",
      ],
      id: [
        "Pendaftaran penjual (antrean PENDING) dan panel persetujuan pemilik beserta notifikasi WA",
        "Pemantau pencabutan sesi real-time yang otomatis mengeluarkan akun penjual nonaktif",
        "Katalog dengan filter kategori dan pengalihan checkout WhatsApp langsung ke tiap penjual",
        "Asisten AI EmmeBot yang membaca stok Supabase langsung dengan pengaman anti-injection",
        "Inferensi utama Groq Cloud (llama-3.3-70b-versatile) dengan failover Gemini dan Pollinations",
      ],
    },
    techStack: [
      "Semantic HTML5 / CSS3",
      "ES6+ Vanilla JS",
      "Supabase (PostgreSQL, Auth, REST)",
      "Groq Cloud (Llama 3.3 70B)",
      "Gemini & Pollinations Failover",
    ],
    image: "images/projects/tokoku-desktop.png",
    imageKind: "screenshot",
    gallery: [
      {
        src: "images/projects/tokoku-desktop.png",
        alt: {
          en: "EmmeShop cyber-industrial desktop landing page",
          id: "Halaman utama desktop EmmeShop bertema cyber-industrial",
        },
      },
      {
        src: "images/projects/tokoku-detail.png",
        alt: {
          en: "EmmeShop product detail view for Quantum X Phone",
          id: "Tampilan detail produk EmmeShop untuk Quantum X Phone",
        },
      },
    ],
    accentColor: "#00ADB4",
  },
  {
    id: "emmedigital",
    index: "06",
    title: "EmmeDigital Agency",
    subtitle: {
      en: "Agency storefront with interactive cost estimator, ROI simulator, and Vitals demo",
      id: "Situs agensi web dengan kalkulator biaya, simulator ROI, dan demo Web Vitals",
    },
    category: "web",
    categoryLabel: {
      en: "Agency Platform",
      id: "Platform Agensi",
    },
    year: "2026",
    timeframe: {
      en: "August 2026",
      id: "Agustus 2026",
    },
    role: {
      en: "Frontend & Interaction Developer",
      id: "Pengembang Frontend & Interaksi",
    },
    summary: {
      en: "Vanilla web agency platform deployed on Vercel featuring 11 interactive scoping, cost calculation, and WhatsApp brief modules.",
      id: "Platform agensi web berbasis Vanilla JS di Vercel dengan 11 modul interaktif untuk estimasi biaya, simulasi ROI, dan penyusunan brief WhatsApp.",
    },
    problem: {
      en: "Indonesian MSMEs and schools frustrated by bloated page builders and recurring SaaS fees needed clear pricing visibility and fast-loading proof before commissioning a website.",
      id: "UMKM dan sekolah di Indonesia yang kecewa dengan page builder lambat dan biaya langganan bulanan membutuhkan rincian biaya yang jelas serta bukti performa sebelum memesan situs.",
    },
    solution: {
      en: "Built a Vanilla HTML5/CSS3/ES6+ storefront with 11 interactive utilities (F1-F11), including a Core Web Vitals simulator, cost/ROI calculator, portfolio device switcher, and WhatsApp brief generator.",
      id: "Membangun situs agensi dengan HTML5/CSS3/ES6+ berisi 11 utilitas interaktif (F1-F11), mencakup simulator Core Web Vitals, kalkulator biaya/ROI, pengalih pratinjau portofolio, dan pembuat brief WhatsApp.",
    },
    architecture: {
      en: "Structured around 3-tier CSS design tokens, Anime.js v3.2.2 motion sequences, localStorage-backed Dark/Light mode, and client-side pattern-matching FAQ search deployed on Vercel.",
      id: "Disusun di atas token desain CSS tiga tingkat, animasi Anime.js v3.2.2, pengalih tema Gelap/Terang di localStorage, dan asisten FAQ pencocokan pola di sisi klien yang di-deploy ke Vercel.",
    },
    features: {
      en: [
        "Core Web Vitals load simulator (<0.8s target) and persisted Dark/Light theme toggle",
        "Dynamic project cost calculator and ROI estimator with WhatsApp pre-fill checkout",
        "Clipboard brief generator and 4-stage live progress tracker with inspection modals",
        "Desktop/Mobile portfolio mockup switcher and Anime.js testimonial slider",
        "Client-side pattern-matching FAQ bot with live keyup filtering",
      ],
      id: [
        "Simulator Core Web Vitals (target <0,8 detik) dan tombol tema Gelap/Terang tersimpan",
        "Kalkulator biaya proyek dan simulator ROI dengan pesan WhatsApp terisi otomatis",
        "Pembuat ringkasan brief ke papan klip serta pelacak progres 4 tahap dengan modal",
        "Pengalih pratinjau Desktop/Mobile portofolio dan slider testimoni Anime.js",
        "Asisten FAQ pencocokan pola di browser dengan penyaringan langsung saat mengetik",
      ],
    },
    techStack: [
      "HTML5",
      "Vanilla CSS3 (3-Tier Tokens)",
      "ES6+ Vanilla JS",
      "Anime.js v3.2.2",
      "Vercel",
    ],
    image: "images/projects/webagenci-saas.png",
    imageKind: "screenshot",
    gallery: [
      {
        src: "images/projects/webagenci-saas.png",
        alt: {
          en: "EmmeDigital branded SaaS landing page layout",
          id: "Tata letak halaman utama SaaS bermerek EmmeDigital",
        },
      },
      {
        src: "images/projects/webagenci-anim.png",
        alt: {
          en: "EmmeDigital animated landing page variation",
          id: "Variasi halaman utama beranimasi EmmeDigital",
        },
      },
      {
        src: "images/projects/webagenci-mobile.png",
        alt: {
          en: "EmmeDigital mobile viewport landing screen",
          id: "Tampilan layar seluler EmmeDigital",
        },
      },
    ],
    liveUrl: "https://emmedigital.vercel.app",
    accentColor: "#1D4ED8",
  },
  {
    id: "tritera-sales-order",
    index: "07",
    title: "Tritera Sales Order",
    subtitle: {
      en: "Enterprise B2B serverless order portal with PDF nota, WhatsApp, and Xendit payment sync",
      id: "Portal B2B serverless dengan nota PDF otomatis, WhatsApp, dan sinkronisasi Xendit",
    },
    category: "enterprise",
    categoryLabel: {
      en: "B2B Serverless",
      id: "B2B Serverless",
    },
    year: "2026",
    timeframe: {
      en: "September - November 2026",
      id: "September - November 2026",
    },
    role: {
      en: "Serverless B2B Systems Developer",
      id: "Pengembang Sistem B2B Serverless",
    },
    summary: {
      en: "Google Apps Script V8 order platform for PT. Tri Adi Putera combining atomic numbering, Drive PDF generation, Fonnte WA dispatch, and Xendit Triple-Sync payments.",
      id: "Platform pemesanan Google Apps Script V8 untuk PT. Tri Adi Putera dengan penomoran atomik, arsip PDF Drive, pengiriman Fonnte WA, dan verifikasi pembayaran Xendit Triple-Sync.",
    },
    problem: {
      en: "Paper B2B sales order forms at PT. Tri Adi Putera (Tritera Indonesia) produced handwriting transcription errors, delayed order recaps, and left sales and finance teams without payment or order alerts.",
      id: "Formulir pesanan B2B kertas di PT. Tri Adi Putera (Tritera Indonesia) menimbulkan kesalahan baca tulisan tangan, rekap terlambat, dan ketiadaan notifikasi pesanan serta pembayaran.",
    },
    solution: {
      en: "Built a 9-module Google Apps Script V8 web app backed by Google Sheets and Drive, generating formal PDF notas, sending multi-layer Fonnte WhatsApp notifications, and reconciling Xendit batch payments automatically.",
      id: "Membangun aplikasi web 9 modul di Google Apps Script V8 berbasis Google Sheets dan Drive untuk mencetak nota PDF resmi, mengirim notifikasi WhatsApp via Fonnte, dan merekonsiliasi pembayaran Xendit secara otomatis.",
    },
    architecture: {
      en: "Custom Auth.gs uses multi-round salted SHA-256 v2 with 5-attempt/15-minute lockouts and up to 20 companies per account. Concurrency uses LockService for SO-YYYYMMDD-XXX IDs, while Xendit.gs verifies QRIS/VA/E-Wallet batch invoices via webhook, REST polling, 60s cache, and a 5-minute cron.",
      id: "Modul Auth.gs menerapkan SHA-256 v2 bergaram multi-putaran dengan kunci 15 menit setelah 5 gagal login dan mendukung hingga 20 perusahaan per akun. LockService menjaga nomor atomik SO-YYYYMMDD-XXX, sementara Xendit.gs memverifikasi pembayaran melalui webhook anti-spoof, REST API, cache 60 detik, dan cron 5 menit.",
    },
    features: {
      en: [
        "Multi-round salted SHA-256 auth with 5-fail/15m lock and up to 20 companies per account",
        "45-product matrix form (max 50 items/order, <=300 KB canvas signature) with LockService IDs",
        "Formal PDF nota generation (28 items/page) archived to Drive and sent via Fonnte WA API",
        "Xendit Batch Payment (QRIS/VA/E-Wallet) with Triple-Sync verification and nominal lock",
        "Admin controls with 5 MB attachment magic-byte check, formula sanitization, and Maintenance Mode",
      ],
      id: [
        "Autentikasi SHA-256 bergaram dengan kunci 15 menit setelah 5 gagal dan hingga 20 perusahaan/akun",
        "Formulir matriks 45 produk (maks 50 item/order, tanda tangan kanvas <=300 KB) dengan nomor atomik LockService",
        "Pembuatan nota PDF resmi (28 item/halaman) ke Google Drive dan pengiriman via Fonnte WhatsApp API",
        "Pembayaran batch Xendit (QRIS/VA/E-Wallet) dengan verifikasi Triple-Sync dan penguncian nominal",
        "Panel admin dengan pemeriksaan magic-byte lampiran 5 MB, sanitasi formula, dan Mode Pemeliharaan",
      ],
    },
    techStack: [
      "Google Apps Script V8",
      "HTMLService & Bootstrap 5.3",
      "Vanilla JS & Choices.js",
      "Google Sheets & Drive",
      "Xendit REST API v2",
      "Fonnte WhatsApp API",
    ],
    image: "images/projects/appscript-ui.png",
    imageKind: "screenshot",
    gallery: [
      {
        src: "images/projects/appscript-ui.png",
        alt: {
          en: "Tritera Sales Order web application interface",
          id: "Antarmuka aplikasi web Tritera Sales Order",
        },
      },
    ],
    accentColor: "#B45309",
  },
];
