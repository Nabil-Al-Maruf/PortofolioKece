import type { BilingualText } from "@/context/LanguageContext";

export type BeyondWorkKind = "prototype" | "exploration" | "visual";

export interface BeyondWorkItem {
  id: string;
  kind: BeyondWorkKind;
  title: BilingualText;
  category: BilingualText;
  year: string;
  description: BilingualText;
  attributionNote?: BilingualText;
  stack: string[];
  image?: string;
  imageKind?: "icon" | "screenshot";
  aspectHint: "tall" | "wide" | "square";
}

export const BEYOND_WORK_ITEMS: BeyondWorkItem[] = [
  {
    id: "self-order-restoran",
    kind: "prototype",
    title: {
      en: "Self-Order Restoran",
      id: "Self-Order Restoran",
    },
    category: {
      en: "Full-Stack Prototype",
      id: "Prototipe Full-Stack",
    },
    year: "2026",
    description: {
      en: "QR table ordering prototype with 2-hour server-side table session validation, Midtrans Snap QRIS and Cash checkout, a 4-step Supabase Realtime order tracker, Web Audio kitchen alerts, and 80mm thermal receipt printing.",
      id: "Prototipe pemesanan meja via QR dengan validasi sesi meja 2 jam di server, pembayaran Midtrans Snap QRIS atau tunai, pelacak pesanan 4 tahap via Supabase Realtime, alarm Web Audio dapur, dan cetak struk termal 80mm.",
    },
    stack: [
      "HTML5 / Vanilla JS",
      "Netlify Functions",
      "Supabase Realtime",
      "Midtrans Snap Sandbox",
    ],
    aspectHint: "wide",
  },
  {
    id: "cbfashion-rest",
    kind: "prototype",
    title: {
      en: "CBFashion REST Prototype",
      id: "Prototipe REST CBFashion",
    },
    category: {
      en: "Android Java Study",
      id: "Studi Android Java",
    },
    year: "2026",
    description: {
      en: "Early Android Java client built to test asynchronous Retrofit 2.11 and Gson deserialization against a local Express REST endpoint (GET /pegawai), rendering staff records into a RecyclerView card list.",
      id: "Klien awal Android Java untuk menguji pemanggilan asinkron Retrofit 2.11 dan deserialisasi Gson terhadap endpoint REST lokal (GET /pegawai) yang ditampilkan dalam daftar kartu RecyclerView.",
    },
    stack: [
      "Java 11",
      "Android SDK",
      "Retrofit 2.11",
      "Gson Converter",
      "RecyclerView",
    ],
    aspectHint: "square",
  },
  {
    id: "blender-mcp-exploration",
    kind: "exploration",
    title: {
      en: "Blender MCP 3D/AI Workflow Exploration",
      id: "Eksplorasi Alur Kerja 3D/AI Blender MCP",
    },
    category: {
      en: "3D & Tooling Lab",
      id: "Lab 3D & Perkakas",
    },
    year: "2026",
    description: {
      en: "Local experimentation connecting Blender 3D scenes to MCP-compatible AI assistants for asset lookups and viewport prototyping across Poly Haven, Meshy, Tripo, and fal.ai workflows.",
      id: "Eksperimen lokal menghubungkan adegan 3D Blender ke asisten AI kompatibel MCP untuk pencarian aset dan prototipe viewport melalui integrasi Poly Haven, Meshy, Tripo, dan fal.ai.",
    },
    attributionNote: {
      en: "Uses third-party GPL-3.0 tooling (addon.py / MCP for Blender v2.2) authored by Siddharth Ahuja (github.com/ahujasid), not authored by Nabil.",
      id: "Menggunakan perangkat pihak ketiga berlisensi GPL-3.0 (addon.py / MCP for Blender v2.2) karya Siddharth Ahuja (github.com/ahujasid), bukan kode buatan Nabil.",
    },
    stack: ["Blender (bpy)", "Python Socket Bridge", "MCP Protocol v18"],
    aspectHint: "wide",
  },
  {
    id: "tokoku-detail-study",
    kind: "visual",
    title: {
      en: "EmmeShop Product Detail Layout",
      id: "Studi Tata Letak Detail EmmeShop",
    },
    category: {
      en: "UI Exploration",
      id: "Eksplorasi UI",
    },
    year: "2026",
    description: {
      en: "Desktop specification screen for Quantum X Phone inside the Tokoku cyber-industrial marketplace concept (#212832 slate base with #00ADB4 and #00FFF5 accents).",
      id: "Layar spesifikasi desktop Quantum X Phone dalam konsep marketplace cyber-industrial Tokoku (dasar #212832 dengan aksen #00ADB4 dan #00FFF5).",
    },
    stack: ["Stitch UI Concept", "Cyber-Industrial Palette"],
    image: "images/projects/tokoku-detail.png",
    imageKind: "screenshot",
    aspectHint: "wide",
  },
  {
    id: "webagenci-anim-study",
    kind: "visual",
    title: {
      en: "EmmeDigital Animated Hero Study",
      id: "Studi Hero Beranimasi EmmeDigital",
    },
    category: {
      en: "UI Exploration",
      id: "Eksplorasi UI",
    },
    year: "2026",
    description: {
      en: "Landing page direction study created prior to implementing the Anime.js v3.2.2 motion blocks and Core Web Vitals simulator in Web Agenci.",
      id: "Studi arah tata letak halaman utama sebelum mengimplementasikan blok gerak Anime.js v3.2.2 dan simulator Core Web Vitals di Web Agenci.",
    },
    stack: ["Anime.js v3.2.2", "3-Tier CSS Tokens"],
    image: "images/projects/webagenci-anim.png",
    imageKind: "screenshot",
    aspectHint: "wide",
  },
  {
    id: "webagenci-mobile-study",
    kind: "visual",
    title: {
      en: "EmmeDigital Mobile Breakpoint Study",
      id: "Studi Breakpoint Seluler EmmeDigital",
    },
    category: {
      en: "Responsive UI Study",
      id: "Studi UI Responsif",
    },
    year: "2026",
    description: {
      en: "Narrow-viewport layout study verifying service packages and WhatsApp brief entry points on smartphone screens.",
      id: "Studi tata letak layar sempit untuk memverifikasi penyajian paket layanan dan tombol brief WhatsApp pada ponsel.",
    },
    stack: ["Mobile-First CSS", "Inter & Outfit"],
    image: "images/projects/webagenci-mobile.png",
    imageKind: "screenshot",
    aspectHint: "tall",
  },
  {
    id: "laundryemme-icon-study",
    kind: "visual",
    title: {
      en: "LaundryEmme Play Store Icon",
      id: "Ikon Play Store LaundryEmme",
    },
    category: {
      en: "Brand Mark",
      id: "Identitas Visual",
    },
    year: "2026",
    description: {
      en: "Launcher emblem prepared for LaundryEmme Android builds targeting Indonesian laundry shop owners and counter staff.",
      id: "Ikon peluncur aplikasi yang disiapkan untuk build Android LaundryEmme bagi pemilik dan staf kasir laundry di Indonesia.",
    },
    stack: ["Android Adaptive Asset", "EmmeDigital Brand"],
    image: "images/projects/laundryemme.png",
    imageKind: "icon",
    aspectHint: "square",
  },
  {
    id: "myuinsa-icon-study",
    kind: "visual",
    title: {
      en: "My UINSA Mobile Emblem",
      id: "Emblem My UINSA Mobile",
    },
    category: {
      en: "Brand Mark",
      id: "Identitas Visual",
    },
    year: "2026",
    description: {
      en: "Square icon asset packaged in MyUINSA V.2 for quick launcher recognition beside standard campus utilities.",
      id: "Aset ikon persegi yang dikemas dalam MyUINSA V.2 agar mudah dikenali di peluncur aplikasi mahasiswa.",
    },
    stack: ["Android Launcher Asset", "Compose Material 3"],
    image: "images/projects/myuinsa.png",
    imageKind: "icon",
    aspectHint: "square",
  },
];
