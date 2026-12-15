import type { Language } from "@/context/LanguageContext";

export interface CopyDictionary {
  meta: {
    fullName: string;
    brand: string;
    email: string;
    githubUrl: string;
    githubHandle: string;
    region: string;
    portraitPath: string;
  };
  nav: {
    brandLabel: string;
    links: {
      work: string;
      anatomy: string;
      capabilities: string;
      beyond: string;
      contact: string;
    };
    cta: string;
    languageToggleAria: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    eyebrow: string;
    headlineTop: string;
    headlineItalic: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    portraitCaption: string;
    portraitAlt: string;
    scrollCue: string;
  };
  manifesto: {
    eyebrow: string;
    headline: string;
    body: string;
    principles: {
      label: string;
      detail: string;
    }[];
  };
  anatomy: {
    eyebrow: string;
    headline: string;
    description: string;
    interactionHint: string;
    layers: {
      id: string;
      tag: string;
      title: string;
      summary: string;
      examples: string[];
    }[];
  };
  projects: {
    eyebrow: string;
    headline: string;
    description: string;
    filters: {
      all: string;
      mobile: string;
      web: string;
      enterprise: string;
    };
    labels: {
      viewDetails: string;
      visitLive: string;
      problem: string;
      solution: string;
      architecture: string;
      features: string;
      stack: string;
      closeModal: string;
      emptyState: string;
    };
  };
  capabilities: {
    eyebrow: string;
    headline: string;
    description: string;
    groups: {
      title: string;
      items: string[];
    }[];
  };
  beyondWork: {
    eyebrow: string;
    headline: string;
    description: string;
    attributionHeading: string;
    stackLabel: string;
  };
  contact: {
    eyebrow: string;
    headline: string;
    description: string;
    emailLabel: string;
    copyEmail: string;
    copiedEmail: string;
    sendEmail: string;
    githubLabel: string;
    openGithub: string;
  };
  footer: {
    copyright: string;
    builtWith: string;
    backToTop: string;
  };
}

const SHARED_META: CopyDictionary["meta"] = {
  fullName: "Nabil Al Ma'ruf",
  brand: "EmmeDigital",
  email: "nabildanemme@gmail.com",
  githubUrl: "https://github.com/Nabil-Al-Maruf",
  githubHandle: "@Nabil-Al-Maruf",
  region: "Indonesia",
  portraitPath: "images/hero-portrait.jpeg",
};

export const COPY: Record<Language, CopyDictionary> = {
  en: {
    meta: SHARED_META,
    nav: {
      brandLabel: "Nabil Al Ma'ruf",
      links: {
        work: "Work",
        anatomy: "Anatomy",
        capabilities: "Stack",
        beyond: "Lab",
        contact: "Contact",
      },
      cta: "Start a Project",
      languageToggleAria: "Switch language to Indonesian",
      menuOpen: "Open navigation menu",
      menuClose: "Close navigation menu",
    },
    hero: {
      eyebrow: "Full-Stack & Android Engineer",
      headlineTop: "Software built for",
      headlineItalic: "real operations.",
      subheadline:
        "I build native Android apps, multi-tenant web tools, and B2B serverless systems used by Indonesian MSMEs, university students, and distribution teams.",
      primaryCta: "Inspect Selected Work",
      secondaryCta: "Send Project Brief",
      portraitCaption: "Nabil Al Ma'ruf",
      portraitAlt: "Portrait of Nabil Al Ma'ruf",
      scrollCue: "Scroll to read",
    },
    manifesto: {
      eyebrow: "01 / Engineering Approach",
      headline: "Every system starts from a manual bottleneck on the floor.",
      body: "Paper debt books, slow Word invoice templates, manual WhatsApp order recaps, and repetitive campus logins waste hours every week. I build focused tools around the actual constraints of the people using them: low-RAM phones, unstable connections, Google Workspace environments, and direct WhatsApp workflows.",
      principles: [
        {
          label: "Constraint-First Android",
          detail:
            "Kotlin and Jetpack Compose apps tuned for 2-3 GB RAM devices, local Room SQLite persistence, and offline-resilient WebViews.",
        },
        {
          label: "Row-Level Data Isolation",
          detail:
            "PostgreSQL RLS policies, multi-round salted auth, atomic LockService counters, and webhook triple-sync payment checks.",
        },
        {
          label: "Zero-Friction Handoff",
          detail:
            "Direct WhatsApp deep links, Fonnte PDF delivery, and local-first browser generators that work without mandatory logins.",
        },
      ],
    },
    anatomy: {
      eyebrow: "02 / System Anatomy",
      headline: "Four layers behind every shipped product.",
      description:
        "Select or rotate a layer to inspect how client interfaces, serverless logic, storage isolation, and payment or messaging hooks connect.",
      interactionHint: "Drag to orbit / Click a layer to inspect",
      layers: [
        {
          id: "client",
          tag: "01",
          title: "Client Surface",
          summary:
            "Jetpack Compose (Material 3) on Android, or ES6+ Vanilla JS and semantic HTML5 with localStorage persistence.",
          examples: ["LaundryEmme", "My UINSA Mobile", "QuickInvoice"],
        },
        {
          id: "api",
          tag: "02",
          title: "Serverless & Edge Logic",
          summary:
            "Express on Netlify Functions, Vercel static delivery, and Google Apps Script V8 with LockService concurrency control.",
          examples: ["KasQ", "EmmeDigital", "Tritera Sales Order"],
        },
        {
          id: "data",
          tag: "03",
          title: "Storage & Isolation",
          summary:
            "Supabase PostgreSQL with Row-Level Security and triggers, Room SQLite on device, and Google Sheets/Drive archives.",
          examples: ["LaundryEmme", "KasQ", "My UINSA Mobile"],
        },
        {
          id: "integrations",
          tag: "04",
          title: "Payments & Messaging",
          summary:
            "Xendit Batch Invoice Triple-Sync, Midtrans Snap, WhatsApp deep links, Fonnte PDF dispatch, and Groq/Gemini AI guards.",
          examples: ["Tritera Sales Order", "EmmeShop", "KasQ"],
        },
      ],
    },
    projects: {
      eyebrow: "03 / Selected Work",
      headline: "Seven shipped systems across mobile, web, and B2B operations.",
      description:
        "Each entry documents the operational bottleneck, shipped architecture, and verified stack.",
      filters: {
        all: "All (7)",
        mobile: "Android",
        web: "Web & SaaS",
        enterprise: "B2B Serverless",
      },
      labels: {
        viewDetails: "Inspect Architecture",
        visitLive: "Open Live App",
        problem: "Operational Bottleneck",
        solution: "Implemented Solution",
        architecture: "Technical Notes",
        features: "Key Capabilities",
        stack: "Verified Stack",
        closeModal: "Close case study",
        emptyState: "No projects match this filter.",
      },
    },
    capabilities: {
      eyebrow: "04 / Technical Stack",
      headline: "Tools chosen for deployment reliability, not novelty.",
      description:
        "Core languages, databases, and third-party APIs used directly in shipped repositories.",
      groups: [
        {
          title: "Android & Mobile",
          items: [
            "Kotlin (2.0 to 2.2)",
            "Jetpack Compose & Material 3",
            "Room SQLite & WorkManager",
            "Ktor Client & DataStore",
            "Android WebView & Retrofit (Java)",
          ],
        },
        {
          title: "Web Frontend & Print",
          items: [
            "TypeScript & React",
            "ES6+ Vanilla JS (Pub-Sub)",
            "HTML5, CSS3 & Tailwind CSS",
            "Anime.js & html2pdf.js",
            "A4 Print & 80mm Thermal CSS",
          ],
        },
        {
          title: "Backend, Auth & Data",
          items: [
            "Supabase (PostgreSQL, Auth, RLS)",
            "Node.js, Express & Netlify Functions",
            "Google Apps Script V8 & LockService",
            "Google Sheets & Drive PDF Engine",
            "Salted SHA-256 & Rate Limiting",
          ],
        },
        {
          title: "Payments, Messaging & AI",
          items: [
            "Xendit REST API v2 (Triple-Sync)",
            "Midtrans Snap & Webhooks",
            "Fonnte WhatsApp API & Deep Links",
            "Groq Llama 3.3 & Gemini Failover",
            "Chromium E2E Verification",
          ],
        },
      ],
    },
    beyondWork: {
      eyebrow: "05 / Beyond the Work",
      headline: "Prototypes, UI studies, and local tooling experiments.",
      description:
        "Early builds, interface layout iterations, and third-party tooling explorations kept separate from client production systems.",
      attributionHeading: "Attribution",
      stackLabel: "Stack",
    },
    contact: {
      eyebrow: "06 / Contact",
      headline: "Available for Android, web utility, and B2B automation builds.",
      description:
        "Send a short description of your operational workflow or technical bottleneck. I reply directly via email.",
      emailLabel: "Direct Email",
      copyEmail: "Copy Email Address",
      copiedEmail: "Copied to clipboard",
      sendEmail: "Write an Email",
      githubLabel: "GitHub Profile",
      openGithub: "View Repositories",
    },
    footer: {
      copyright: "2026 Nabil Al Ma'ruf",
      builtWith: "Built with React, TypeScript, Tailwind CSS, and Three.js.",
      backToTop: "Back to top",
    },
  },
  id: {
    meta: SHARED_META,
    nav: {
      brandLabel: "Nabil Al Ma'ruf",
      links: {
        work: "Proyek",
        anatomy: "Anatomi",
        capabilities: "Teknologi",
        beyond: "Eksperimen",
        contact: "Kontak",
      },
      cta: "Diskusi Proyek",
      languageToggleAria: "Ganti bahasa ke Inggris",
      menuOpen: "Buka menu navigasi",
      menuClose: "Tutup menu navigasi",
    },
    hero: {
      eyebrow: "Engineer Full-Stack & Android",
      headlineTop: "Perangkat lunak untuk",
      headlineItalic: "operasional nyata.",
      subheadline:
        "Saya membangun aplikasi Android native, utilitas web multi-tenant, dan sistem B2B serverless yang dipakai UMKM, mahasiswa, dan tim distribusi di Indonesia.",
      primaryCta: "Lihat Proyek Pilihan",
      secondaryCta: "Kirim Ringkasan Proyek",
      portraitCaption: "Nabil Al Ma'ruf",
      portraitAlt: "Potret Nabil Al Ma'ruf",
      scrollCue: "Gulir ke bawah",
    },
    manifesto: {
      eyebrow: "01 / Pendekatan Rekayasa",
      headline: "Setiap sistem dimulai dari hambatan kerja manual di lapangan.",
      body: "Buku utang kertas, template faktur Word yang lambat, rekap pesanan WhatsApp manual, dan login portal kampus yang berulang memakan waktu setiap minggu. Saya menulis perangkat yang disesuaikan dengan kondisi pengguna: ponsel RAM terbatas, koneksi tidak stabil, ekosistem Google Workspace, dan alur kerja WhatsApp.",
      principles: [
        {
          label: "Android Hemat Sumber Daya",
          detail:
            "Aplikasi Kotlin dan Jetpack Compose yang disetel untuk perangkat RAM 2-3 GB, penyimpanan lokal Room SQLite, dan WebView tahan offline.",
        },
        {
          label: "Isolasi Data Tingkat Baris",
          detail:
            "Kebijakan PostgreSQL RLS, autentikasi hash berlapis, penomoran atomik LockService, dan verifikasi pembayaran webhook tiga lapis.",
        },
        {
          label: "Alur Kirim Tanpa Hambatan",
          detail:
            "Tautan langsung WhatsApp, pengiriman PDF via Fonnte, dan generator berbasis browser yang bekerja tanpa login wajib.",
        },
      ],
    },
    anatomy: {
      eyebrow: "02 / Anatomi Sistem",
      headline: "Empat lapisan di balik setiap produk yang dirilis.",
      description:
        "Pilih atau putar lapisan untuk melihat bagaimana antarmuka klien, logika serverless, isolasi penyimpanan, dan integrasi pesan saling terhubung.",
      interactionHint: "Seret untuk memutar / Klik lapisan untuk memeriksa",
      layers: [
        {
          id: "client",
          tag: "01",
          title: "Lapisan Antarmuka",
          summary:
            "Jetpack Compose (Material 3) di Android, atau Vanilla JS ES6+ dan HTML5 semantik dengan persistensi localStorage.",
          examples: ["LaundryEmme", "My UINSA Mobile", "QuickInvoice"],
        },
        {
          id: "api",
          tag: "02",
          title: "Logika Serverless & Edge",
          summary:
            "Express di Netlify Functions, distribusi statis Vercel, dan Google Apps Script V8 dengan kontrol konkurensi LockService.",
          examples: ["KasQ", "EmmeDigital", "Tritera Sales Order"],
        },
        {
          id: "data",
          tag: "03",
          title: "Penyimpanan & Isolasi",
          summary:
            "Supabase PostgreSQL dengan Row-Level Security dan trigger, Room SQLite di perangkat, serta arsip Google Sheets dan Drive.",
          examples: ["LaundryEmme", "KasQ", "My UINSA Mobile"],
        },
        {
          id: "integrations",
          tag: "04",
          title: "Pembayaran & Notifikasi",
          summary:
            "Xendit Batch Invoice Triple-Sync, Midtrans Snap, deep link WhatsApp, kirim PDF Fonnte, serta guard AI Groq dan Gemini.",
          examples: ["Tritera Sales Order", "EmmeShop", "KasQ"],
        },
      ],
    },
    projects: {
      eyebrow: "03 / Karya Pilihan",
      headline: "Tujuh sistem produksi di ranah mobile, web, dan operasional B2B.",
      description:
        "Setiap proyek merangkum masalah operasional di lapangan, arsitektur yang dibangun, serta tumpukan teknologi aktual.",
      filters: {
        all: "Semua (7)",
        mobile: "Android",
        web: "Web & SaaS",
        enterprise: "B2B Serverless",
      },
      labels: {
        viewDetails: "Lihat Arsitektur",
        visitLive: "Buka Aplikasi",
        problem: "Masalah Lapangan",
        solution: "Solusi yang Dibangun",
        architecture: "Catatan Teknis",
        features: "Fitur Utama",
        stack: "Teknologi Terpasang",
        closeModal: "Tutup studi kasus",
        emptyState: "Tidak ada proyek pada kategori ini.",
      },
    },
    capabilities: {
      eyebrow: "04 / Kapabilitas Teknis",
      headline: "Teknologi yang dipilih demi keandalan operasional.",
      description:
        "Bahasa, basis data, dan API pihak ketiga yang dipakai langsung di dalam repositori produksi.",
      groups: [
        {
          title: "Android & Mobile",
          items: [
            "Kotlin (2.0 hingga 2.2)",
            "Jetpack Compose & Material 3",
            "Room SQLite & WorkManager",
            "Ktor Client & DataStore",
            "Android WebView & Retrofit (Java)",
          ],
        },
        {
          title: "Frontend Web & Cetak",
          items: [
            "TypeScript & React",
            "ES6+ Vanilla JS (Pub-Sub)",
            "HTML5, CSS3 & Tailwind CSS",
            "Anime.js & html2pdf.js",
            "CSS Cetak A4 & Termal 80mm",
          ],
        },
        {
          title: "Backend, Auth & Data",
          items: [
            "Supabase (PostgreSQL, Auth, RLS)",
            "Node.js, Express & Netlify Functions",
            "Google Apps Script V8 & LockService",
            "Mesin PDF Google Sheets & Drive",
            "Salted SHA-256 & Pembatasan Laju",
          ],
        },
        {
          title: "Pembayaran, Pesan & AI",
          items: [
            "Xendit REST API v2 (Triple-Sync)",
            "Midtrans Snap & Webhook",
            "Fonnte WhatsApp API & Deep Link",
            "Groq Llama 3.3 & Failover Gemini",
            "Verifikasi E2E Chromium",
          ],
        },
      ],
    },
    beyondWork: {
      eyebrow: "05 / Eksperimen & Studi Visual",
      headline: "Prototipe fungsional, studi antarmuka, dan eksplorasi perkakas.",
      description:
        "Eksperimen awal, iterasi tata letak antarmuka, dan eksplorasi perangkat pihak ketiga yang terpisah dari sistem produksi klien.",
      attributionHeading: "Atribusi",
      stackLabel: "Teknologi",
    },
    contact: {
      eyebrow: "06 / Kontak",
      headline: "Terbuka untuk pembuatan aplikasi Android, web utilitas, dan otomasi B2B.",
      description:
        "Kirim ringkasan alur kerja atau kendala operasional yang ingin diselesaikan. Saya membalas langsung melalui email.",
      emailLabel: "Email Langsung",
      copyEmail: "Salin Alamat Email",
      copiedEmail: "Tersalin ke papan klip",
      sendEmail: "Kirim Email",
      githubLabel: "Profil GitHub",
      openGithub: "Lihat Repositori",
    },
    footer: {
      copyright: "2026 Nabil Al Ma'ruf",
      builtWith: "Dibangun dengan React, TypeScript, Tailwind CSS, dan Three.js.",
      backToTop: "Kembali ke atas",
    },
  },
};
