import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { COPY } from "@/data/i18n";
import { useLanguage } from "@/context/LanguageContext";
import { Badge } from "@/components/ui/badge";

interface PillarDetail {
  summaryEn: string;
  summaryId: string;
  deliverableEn: string;
  deliverableId: string;
  projects: string[];
}

const PILLAR_DETAILS: PillarDetail[] = [
  {
    summaryEn:
      "Native Android apps tuned for 2-3 GB RAM devices with offline Room SQLite persistence, WorkManager reminders, and resilient WebView session handling.",
    summaryId:
      "Aplikasi Android native untuk perangkat RAM 2-3 GB dengan persistensi lokal Room SQLite, pengingat WorkManager, dan sesi WebView tahan offline.",
    deliverableEn:
      "Multi-role Compose operations clients, local class schedulers, and Play Store launcher assets.",
    deliverableId:
      "Klien operasional Compose multi-peran, penjadwal kuliah lokal, dan aset peluncur Play Store.",
    projects: ["LaundryEmme", "My UINSA Mobile"],
  },
  {
    summaryEn:
      "Zero-bloat web utilities and storefronts built with TypeScript/React or ES6+ Vanilla modules, debounced localStorage drafts, and print-exact CSS layouts.",
    summaryId:
      "Utilitas web dan etalase toko bebas bloat memakai TypeScript/React atau modul Vanilla ES6+, draf localStorage, serta tata letak cetak presisi.",
    deliverableEn:
      "Dual-pane A4 (210mm x 297mm) PDF generators, 80mm thermal receipts, and interactive scoping calculators.",
    deliverableId:
      "Generator PDF A4 (210mm x 297mm) dua panel, struk termal 80mm, dan kalkulator estimasi proyek interaktif.",
    projects: [
      "QuickInvoice",
      "EmmeDigital Agency",
      "KasQ (Buku Kas & Utang)",
      "EmmeShop (Tokoku)",
    ],
  },
  {
    summaryEn:
      "Multi-tenant data isolation using Supabase PostgreSQL RLS and triggers, Express on Netlify Functions, and atomic Google Apps Script V8 workflows.",
    summaryId:
      "Isolasi data multi-tenant memakai Supabase PostgreSQL RLS dan trigger, Express di Netlify Functions, serta alur atomik Google Apps Script V8.",
    deliverableEn:
      "Salted SHA-256 auth with lockout guards, LockService order numbering, and automated Drive PDF archiving.",
    deliverableId:
      "Autentikasi SHA-256 bergaram dengan pengaman percobaan gagal, penomoran LockService, dan arsip PDF Drive otomatis.",
    projects: [
      "KasQ (Buku Kas & Utang)",
      "LaundryEmme",
      "Tritera Sales Order",
      "EmmeShop (Tokoku)",
    ],
  },
  {
    summaryEn:
      "Production payment reconciliation, automated WhatsApp document delivery, stock-grounded AI inference with failover, and Chromium E2E verification.",
    summaryId:
      "Rekonsiliasi pembayaran produksi, pengiriman dokumen WhatsApp otomatis, inferensi AI berbasis stok dengan failover, dan verifikasi E2E Chromium.",
    deliverableEn:
      "Xendit Triple-Sync batch invoices, Midtrans Snap QRIS, Fonnte PDF alerts, and guarded Groq/Gemini assistants.",
    deliverableId:
      "Faktur batch Xendit Triple-Sync, Midtrans Snap QRIS, notifikasi PDF Fonnte, dan asisten Groq/Gemini berpagar pengaman.",
    projects: [
      "Tritera Sales Order",
      "EmmeShop (Tokoku)",
      "QuickInvoice",
      "KasQ (Buku Kas & Utang)",
    ],
  },
];

export function CapabilitiesSection() {
  const { language } = useLanguage();
  const copy = COPY[language].capabilities;
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = React.useState<number>(0);

  const activeGroup = copy.groups[activeIndex] ?? copy.groups[0];
  const activeDetail = PILLAR_DETAILS[activeIndex] ?? PILLAR_DETAILS[0];

  const handleOpenProject = (projTitle: string) => {
    window.dispatchEvent(
      new CustomEvent("portfolio:open-project", { detail: projTitle })
    );
    const worksEl = document.getElementById("works");
    if (worksEl) {
      worksEl.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  };

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="border-t border-[#E8E5DF] bg-[#FAF9F6] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        {/* Top Beauté-inspired split statement */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#5E5B55]">
              {copy.eyebrow}
            </p>
            <h2
              id="capabilities-heading"
              className="mt-4 font-serif text-4xl leading-[1.08] tracking-[-0.02em] text-[#141413] sm:text-5xl"
            >
              {copy.headline}
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#5E5B55] sm:text-base">
              {copy.description}
            </p>
          </div>
        </div>

        {/* Interactive Typographic List + Desktop Sticky Inspection Panel */}
        <div className="mt-14 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div
            role="list"
            className="border-b border-[#E8E5DF] lg:col-span-7"
          >
            {copy.groups.map((group, idx) => {
              const isActive = idx === activeIndex;
              const detail = PILLAR_DETAILS[idx];

              return (
                <div
                  key={group.title}
                  role="listitem"
                  className="border-t border-[#E8E5DF]"
                >
                  <button
                    type="button"
                    aria-expanded={isActive}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className="group flex min-h-16 w-full items-baseline justify-between gap-4 py-6 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#141413] sm:py-8"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className={`font-mono text-xs tabular-nums transition-colors duration-200 ${
                          isActive
                            ? "text-[#141413]"
                            : "text-[#5E5B55] group-hover:text-[#141413]"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        className={`font-serif text-3xl leading-none tracking-[-0.02em] transition-colors duration-200 sm:text-4xl lg:text-[2.75rem] ${
                          isActive
                            ? "text-[#141413]"
                            : "text-[#141413]/65 group-hover:text-[#141413]"
                        }`}
                      >
                        {group.title}
                      </span>
                    </div>

                    <span
                      className={`inline-flex shrink-0 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors duration-200 ${
                        isActive ? "text-[#141413]" : "text-[#5E5B55]"
                      }`}
                    >
                      <span>
                        {group.items.length}{" "}
                        {language === "en" ? "Tools" : "Alat"}
                      </span>
                      <ChevronDown
                        className={`size-4 transition-transform duration-300 lg:hidden ${
                          isActive ? "rotate-180" : "rotate-0"
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>

                  {/* Mobile / Tablet smooth accordion expansion */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        key={`mobile-detail-${idx}`}
                        initial={
                          prefersReducedMotion
                            ? false
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          prefersReducedMotion
                            ? undefined
                            : { height: 0, opacity: 0 }
                        }
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.3,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden lg:hidden"
                      >
                        <div className="flex flex-col gap-4 pb-7 pl-6 sm:pl-10">
                          <p className="text-sm leading-relaxed text-[#5E5B55]">
                            {language === "en"
                              ? detail.summaryEn
                              : detail.summaryId}
                          </p>

                          <div>
                            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#5E5B55]">
                              {language === "en"
                                ? "Verified Stack"
                                : "Teknologi Terpakai"}
                            </p>
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {group.items.map((item) => (
                                <Badge
                                  key={item}
                                  variant="secondary"
                                  className="rounded-sm bg-[#F2EFE9] px-2.5 py-1 font-mono text-[11px] font-normal text-[#141413]"
                                >
                                  {item}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div>
                            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#5E5B55]">
                              {language === "en"
                                ? "Shipped In"
                                : "Dipakai Pada"}
                            </p>
                            <div className="mt-2 flex flex-wrap gap-2">
                              {detail.projects.map((proj) => (
                                <button
                                  key={proj}
                                  type="button"
                                  onClick={() => handleOpenProject(proj)}
                                  className="inline-flex min-h-11 items-center border border-[#E8E5DF] bg-[#FFFFFF] px-3 py-2 text-xs font-medium text-[#141413] transition-all active:scale-[0.97] hover:border-[#141413]"
                                >
                                  {proj}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Desktop sticky detail readout panel */}
          <aside
            aria-live="polite"
            className="hidden border border-[#E8E5DF] bg-[#FFFFFF] p-7 lg:sticky lg:top-28 lg:col-span-5 lg:block"
          >
            <div className="flex items-baseline justify-between border-b border-[#E8E5DF] pb-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5E5B55]">
                {language === "en" ? "PILLAR" : "PILAR"} 0{activeIndex + 1}
              </span>
              <span className="font-mono text-[11px] text-[#5E5B55]">
                {activeDetail.projects.length}{" "}
                {language === "en" ? "Projects" : "Proyek"}
              </span>
            </div>

            <h3 className="mt-5 font-serif text-3xl leading-tight text-[#141413]">
              {activeGroup.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#5E5B55]">
              {language === "en"
                ? activeDetail.summaryEn
                : activeDetail.summaryId}
            </p>

            <div className="mt-5 border-t border-[#E8E5DF] pt-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#5E5B55]">
                {language === "en"
                  ? "Typical Deliverables"
                  : "Keluaran Utama"}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#141413]">
                {language === "en"
                  ? activeDetail.deliverableEn
                  : activeDetail.deliverableId}
              </p>
            </div>

            <div className="mt-5 border-t border-[#E8E5DF] pt-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#5E5B55]">
                {language === "en" ? "Verified Stack" : "Teknologi Terpasang"}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {activeGroup.items.map((item) => (
                  <Badge
                    key={item}
                    variant="secondary"
                    className="rounded-sm bg-[#F2EFE9] px-2.5 py-1 font-mono text-[11px] font-normal text-[#141413]"
                  >
                    {item}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="mt-5 border-t border-[#E8E5DF] pt-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#5E5B55]">
                {language === "en"
                  ? "Matching Portfolio Systems"
                  : "Sistem Portofolio Terkait"}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {activeDetail.projects.map((proj) => (
                  <button
                    key={proj}
                    type="button"
                    onClick={() => handleOpenProject(proj)}
                    className="inline-flex min-h-11 items-center border border-[#E8E5DF] bg-[#FAF9F6] px-3 py-2 text-xs font-medium text-[#141413] transition-all active:scale-[0.97] hover:border-[#141413] hover:bg-[#F2EFE9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
                  >
                    {proj}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default CapabilitiesSection;
