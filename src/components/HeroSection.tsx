import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Layers, ShieldCheck } from "lucide-react";

import { HeroScene3D } from "@/components/HeroScene3D";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { COPY } from "@/data/i18n";

function CircularStampBadge({ label }: { label: string }) {
  const pathId = React.useId();

  return (
    <div
      aria-hidden="true"
      className="relative flex size-24 items-center justify-center select-none"
    >
      <svg
        viewBox="0 0 120 120"
        className="size-full motion-safe:animate-[spin_28s_linear_infinite]"
      >
        <defs>
          <path
            id={pathId}
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <text
          fill="#141413"
          fillOpacity="0.65"
          fontSize="8.2"
          fontWeight="500"
          letterSpacing="2.35"
          className="font-mono uppercase"
        >
          <textPath href={`#${pathId}`} startOffset="0%">
            {label}
          </textPath>
        </text>
      </svg>

      <svg
        viewBox="0 0 24 24"
        className="absolute size-4 text-foreground"
        fill="currentColor"
      >
        <path d="M12 1.5 14.3 9.7 22.5 12 14.3 14.3 12 22.5 9.7 14.3 1.5 12 9.7 9.7Z" />
      </svg>
    </div>
  );
}

export function HeroSection() {
  const { language, pick } = useLanguage();
  const copy = COPY[language];
  const hero = copy.hero;
  const prefersReducedMotion = useReducedMotion();
  const easeCurve = [0.22, 1, 0.36, 1] as const;

  const floatingLeft = {
    title: pick({
      en: "Constraint-first Android.",
      id: "Android hemat memori.",
    }),
    detail: pick({
      en: "Kotlin & Compose tuned for 2-3 GB RAM shops.",
      id: "Kotlin & Compose untuk ponsel RAM 2-3 GB.",
    }),
  };

  const floatingRight = {
    title: pick({
      en: "Isolated & verified sync.",
      id: "Terisolasi & tersinkron.",
    }),
    detail: pick({
      en: "Supabase RLS, Apps Script & Xendit Triple-Sync.",
      id: "Supabase RLS, Apps Script & Xendit Triple-Sync.",
    }),
    tags: ["KT", "TS", "GAS"],
  };

  const stampLabel = pick({
    en: "ANDROID · WEB SAAS · B2B AUTOMATION · ",
    id: "ANDROID · WEB SAAS · OTOMASI B2B · ",
  });

  const portraitSrc = `${import.meta.env.BASE_URL}${copy.meta.portraitPath}`;

  return (
    <section
      className="relative overflow-hidden bg-background pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Rotating circular editorial stamp (top-right on desktop) */}
        <div className="pointer-events-none absolute top-4 right-8 hidden lg:block">
          <CircularStampBadge label={stampLabel} />
        </div>

        {/* Centered editorial headline stack */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: easeCurve }}
          className="relative z-20 mx-auto max-w-3xl text-center"
        >
          <p className="mb-3 font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
            {hero.eyebrow}
          </p>

          <h1 className="font-serif text-[2.65rem] leading-[1.03] font-normal tracking-[-0.025em] text-foreground sm:text-6xl md:text-[4.35rem] lg:text-[4.85rem]">
            <span className="block">{hero.headlineTop}</span>
            <em className="block font-serif italic">{hero.headlineItalic}</em>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:mt-5 sm:text-base">
            {hero.subheadline}
          </p>

          <div className="mt-6 flex flex-col items-stretch justify-center gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <Button
              asChild
              className="h-11 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground shadow-none transition-transform active:scale-[0.97] hover:bg-primary/90"
            >
              <a href="#works">
                <span>{hero.primaryCta}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              className="h-11 rounded-full border-border bg-card px-6 text-sm font-medium text-foreground shadow-none transition-transform active:scale-[0.97] hover:bg-secondary"
            >
              <a href="#contact">{hero.secondaryCta}</a>
            </Button>
          </div>
        </motion.div>

        {/* Center orbital visual stage: 3D canvas + masked portrait + flanking micro-cards */}
        <div className="relative mx-auto mt-4 max-w-5xl sm:mt-8 lg:mt-10">
          {/* 3D Orbital Canvas spanning the full stage */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[270px] sm:h-[400px] md:h-[460px]">
            <HeroScene3D />
          </div>

          {/* Curved hairline SVG connectors on desktop */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 460"
            className="pointer-events-none absolute inset-0 z-10 hidden h-[460px] w-full lg:block"
            preserveAspectRatio="none"
          >
            <path
              d="M 114 142 C 118 268, 212 312, 326 286"
              fill="none"
              stroke="#141413"
              strokeOpacity="0.16"
              strokeWidth="1"
            />
            <path
              d="M 886 184 C 880 288, 785 318, 674 286"
              fill="none"
              stroke="#141413"
              strokeOpacity="0.16"
              strokeWidth="1"
            />
          </svg>

          {/* Left floating micro-card (desktop) */}
          <aside className="relative z-20 hidden lg:block">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -24, y: 12 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: easeCurve }}
              whileHover={prefersReducedMotion ? undefined : { y: -4, rotate: -1.5 }}
              className="absolute -top-4 left-0 w-[212px] -rotate-3 rounded-2xl border border-border bg-card p-4 shadow-[0_10px_30px_rgba(20,20,19,0.06)] transition-shadow hover:shadow-[0_14px_34px_rgba(20,20,19,0.09)]"
            >
              <div className="mb-3 inline-flex size-8 items-center justify-center rounded-lg border border-border bg-secondary text-foreground">
                <Layers className="size-4" aria-hidden="true" />
              </div>
              <p className="text-[13px] leading-snug font-semibold text-foreground">
                {floatingLeft.title}
              </p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">
                {floatingLeft.detail}
              </p>
            </motion.div>
          </aside>

          {/* Right floating micro-card (desktop) */}
          <aside className="relative z-20 hidden lg:block">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: 24, y: 12 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35, ease: easeCurve }}
              whileHover={prefersReducedMotion ? undefined : { y: -4, rotate: 1.5 }}
              className="absolute top-6 right-0 w-[218px] rotate-3 rounded-2xl border border-border bg-card p-4 shadow-[0_10px_30px_rgba(20,20,19,0.06)] transition-shadow hover:shadow-[0_14px_34px_rgba(20,20,19,0.09)]"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex -space-x-1.5">
                  {floatingRight.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex size-7 items-center justify-center rounded-full border border-background bg-secondary font-mono text-[10px] font-medium text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex size-7 items-center justify-center rounded-full border border-border bg-background text-foreground">
                  <ShieldCheck className="size-3.5" aria-hidden="true" />
                </span>
              </div>
              <p className="text-[13px] leading-snug font-semibold text-foreground">
                {floatingRight.title}
              </p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">
                {floatingRight.detail}
              </p>
            </motion.div>
          </aside>

          {/* Masked Portrait */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: easeCurve }}
            className="relative z-10 mx-auto flex h-[270px] max-w-[720px] items-end justify-center sm:h-[400px] md:h-[460px]"
          >
            <img
              src={portraitSrc}
              alt={hero.portraitAlt}
              width={2464}
              height={1694}
              fetchPriority="high"
              decoding="async"
              className="h-full w-auto max-w-full object-contain object-bottom mix-blend-multiply select-none"
              style={{
                maskImage:
                  "radial-gradient(ellipse 84% 88% at 50% 48%, rgba(0,0,0,1) 56%, rgba(0,0,0,0.85) 72%, rgba(0,0,0,0) 96%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 84% 88% at 50% 48%, rgba(0,0,0,1) 56%, rgba(0,0,0,0.85) 72%, rgba(0,0,0,0) 96%)",
              }}
            />
            {/* Soft bottom dissolve into #FAF9F6 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#FAF9F6] via-[#FAF9F6]/70 to-transparent sm:h-24"
            />
          </motion.div>

          {/* Mobile / Tablet stacked micro-cards with staggered motion */}
          <div className="relative z-20 mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:hidden">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, ease: easeCurve }}
              className="rounded-2xl border border-border bg-card/95 p-4 shadow-xs"
            >
              <div className="mb-2.5 inline-flex size-8 items-center justify-center rounded-lg border border-border bg-secondary text-foreground">
                <Layers className="size-4" aria-hidden="true" />
              </div>
              <p className="text-sm font-semibold text-foreground">
                {floatingLeft.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {floatingLeft.detail}
              </p>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: 0.08, ease: easeCurve }}
              className="rounded-2xl border border-border bg-card/95 p-4 shadow-xs"
            >
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <div className="flex -space-x-1.5">
                  {floatingRight.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex size-7 items-center justify-center rounded-full border border-background bg-secondary font-mono text-[10px] font-medium text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex size-7 items-center justify-center rounded-full border border-border bg-background text-foreground">
                  <ShieldCheck className="size-3.5" aria-hidden="true" />
                </span>
              </div>
              <p className="text-sm font-semibold text-foreground">
                {floatingRight.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {floatingRight.detail}
              </p>
            </motion.div>
          </div>
        </div>

        {/* Bottom-left & bottom-right editorial micro-anchors */}
        <div className="mt-8 flex flex-col justify-between gap-6 border-t border-border/70 pt-6 sm:mt-10 sm:flex-row sm:items-end">
          <div className="max-w-xs">
            <div className="mb-2.5 h-px w-5 bg-foreground/35" aria-hidden="true" />
            <p className="text-xs leading-relaxed text-muted-foreground">
              {pick({
                en: "Seven shipped systems across Android, Web SaaS, and B2B operations.",
                id: "Tujuh sistem produksi di ranah Android, Web SaaS, dan operasional B2B.",
              })}
            </p>
            <div className="mt-3 flex items-center gap-1.5">
              {["AND", "WEB", "B2B", "3D"].map((domain) => (
                <span
                  key={domain}
                  className="inline-flex h-7 items-center rounded-full border border-border bg-card px-2.5 font-mono text-[10px] font-medium text-foreground"
                >
                  {domain}
                </span>
              ))}
            </div>
          </div>

          <a
            href="#manifesto"
            className="group inline-flex min-h-[44px] flex-col items-start gap-1.5 text-left sm:items-end sm:text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md px-1"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-foreground uppercase">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-3.5 text-foreground"
                fill="currentColor"
              >
                <path d="M12 1.5 14.3 9.7 22.5 12 14.3 14.3 12 22.5 9.7 14.3 1.5 12 9.7 9.7Z" />
              </svg>
              <span>{hero.scrollCue}</span>
              <ArrowDown
                className="size-3 transition-transform group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </span>
            <span className="text-xs leading-relaxed text-muted-foreground">
              {hero.portraitCaption} · {copy.meta.region}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
