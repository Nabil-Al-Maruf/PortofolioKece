import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { COPY } from "@/data/i18n";
import { useLanguage } from "@/context/LanguageContext";

const MARQUEE_WORDS = [
  "SYSTEMS",
  "ANDROID",
  "SERVERLESS",
  "OPERATIONS",
  "RELIABILITY",
];

export function ManifestoSection() {
  const { language } = useLanguage();
  const copy = COPY[language].manifesto;
  const heroCopy = COPY[language].hero;
  const prefersReducedMotion = useReducedMotion();
  const anatomyLabel =
    language === "en" ? "Inspect System Anatomy" : "Lihat Anatomi Sistem";

  const headlineWords = React.useMemo(() => {
    const words = copy.headline.split(" ");
    const splitAt = Math.max(2, Math.floor(words.length * 0.55));
    return {
      lead: words.slice(0, splitAt).join(" "),
      tail: words.slice(splitAt).join(" "),
    };
  }, [copy.headline]);

  return (
    <section
      id="manifesto"
      aria-labelledby="manifesto-heading"
      className="relative overflow-hidden border-t border-[#E8E5DF] bg-[#FAF9F6] py-24 sm:py-32 lg:py-36"
    >
      {/* Subtle reduced-motion-safe editorial background marquee */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 select-none overflow-hidden"
      >
        <div className="manifesto-marquee flex w-max whitespace-nowrap font-serif text-[clamp(5.5rem,15vw,13rem)] leading-none tracking-tight text-[#141413]/[0.035]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-12 pr-12">
              {MARQUEE_WORDS.map((word) => (
                <span key={`${dup}-${word}`}>{word}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes manifesto-marquee-scroll {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(-50%, 0, 0); }
        }
        .manifesto-marquee {
          animation: manifesto-marquee-scroll 42s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .manifesto-marquee {
            animation: none;
          }
        }
      `}</style>

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#5E5B55]">
          {copy.eyebrow}
        </p>

        {/* Main Beauté-inspired split editorial statement */}
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <h2
              id="manifesto-heading"
              className="font-serif text-4xl leading-[1.06] tracking-[-0.02em] text-[#141413] sm:text-5xl lg:text-[3.75rem]"
            >
              <span>{headlineWords.lead} </span>
              <span className="italic text-[#5E5B55]">{headlineWords.tail}</span>
            </h2>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-end lg:col-span-5 lg:pt-16"
          >
            <p className="text-sm leading-relaxed text-[#5E5B55] sm:text-base">
              {copy.body}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#works"
                className="inline-flex min-h-11 items-center justify-center rounded-sm bg-[#141413] px-6 py-3 text-xs font-medium uppercase tracking-[0.12em] text-[#FAF9F6] transition-all active:scale-[0.98] hover:bg-[#141413]/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
              >
                {heroCopy.primaryCta}
              </a>
              <a
                href="#anatomy"
                className="inline-flex min-h-11 items-center justify-center rounded-sm border border-[#141413]/25 bg-transparent px-6 py-3 text-xs font-medium uppercase tracking-[0.12em] text-[#141413] transition-all active:scale-[0.98] hover:border-[#141413] hover:bg-[#F2EFE9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
              >
                {anatomyLabel}
              </a>
            </div>
          </motion.div>
        </div>

        {/* Three verified engineering principles separated by hairline rules */}
        <div className="mt-16 grid gap-8 border-t border-[#E8E5DF] pt-10 md:mt-20 md:grid-cols-3 md:gap-10">
          {copy.principles.map((principle, index) => (
            <motion.div
              key={principle.label}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col gap-2.5"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[11px] text-[#5E5B55]">
                  0{index + 1}
                </span>
                <h3 className="text-sm font-semibold tracking-tight text-[#141413]">
                  {principle.label}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-[#5E5B55]">
                {principle.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default ManifestoSection;
