import * as React from "react";
import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useLanguage } from "@/context/LanguageContext";
import {
  BEYOND_WORK_ITEMS,
  type BeyondWorkItem,
} from "@/data/beyondWork";
import { COPY } from "@/data/i18n";

const ORBIT_SPEED_RAD_PER_SEC = 0.065; // Slow, continuous, calm orbital rotation

function TextOnlyCard({
  item,
  index,
  onSelect,
  compact = false,
}: {
  item: BeyondWorkItem;
  index: number;
  onSelect: (item: BeyondWorkItem) => void;
  compact?: boolean;
}) {
  const { pick } = useLanguage();
  const num = String(index + 1).padStart(2, "0");

  return (
    <button
      type="button"
      data-slot="beyond-card"
      onClick={() => onSelect(item)}
      className={
        compact
          ? "group flex w-[238px] shrink-0 flex-col justify-between gap-2.5 rounded-2xl border border-border bg-card/95 p-4 text-left whitespace-normal shadow-sm backdrop-blur-xs transition-colors duration-200 hover:border-foreground/45 hover:shadow-md active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          : "group flex w-[198px] flex-col justify-between gap-2 rounded-2xl border border-border bg-card/95 p-3.5 text-left whitespace-normal shadow-sm backdrop-blur-xs transition-colors duration-200 hover:border-foreground/45 hover:shadow-lg active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring xl:w-[218px] xl:p-4"
      }
    >
      <div className="flex items-center justify-between gap-2">
        <span className="truncate font-mono text-[10px] tracking-wider uppercase text-muted-foreground">
          {num} / {pick(item.category)}
        </span>
        <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
          {item.year}
        </span>
      </div>

      <div className="flex flex-col gap-1">
        <span className="line-clamp-1 font-serif text-lg leading-snug text-foreground xl:text-xl">
          {pick(item.title)}
        </span>
        <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
          {pick(item.description)}
        </p>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-border/70 pt-2">
        <div className="flex flex-wrap gap-1 overflow-hidden">
          {item.stack.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="truncate rounded-sm bg-secondary px-1.5 py-0.5 font-mono text-[10px] text-foreground/80"
            >
              {tag}
            </span>
          ))}
        </div>
        <ArrowUpRight
          className="size-3.5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
          aria-hidden="true"
        />
      </div>
    </button>
  );
}

export function BeyondWorkSection() {
  const { language, pick } = useLanguage();
  const copy = COPY[language].beyondWork;
  const closeLabel = COPY[language].projects.labels.closeModal;

  const [selectedItem, setSelectedItem] = React.useState<BeyondWorkItem | null>(
    null
  );
  const [angle, setAngle] = React.useState(0);

  // Continuous slow 360-degree orbital rotation driver
  React.useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      setAngle((prev) => (prev + dt * ORBIT_SPEED_RAD_PER_SEC) % (Math.PI * 2));
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const topRowItems = BEYOND_WORK_ITEMS.slice(0, 4);
  const bottomRowItems = BEYOND_WORK_ITEMS.slice(4);

  return (
    <section
      id="beyond"
      data-slot="beyond-work-section"
      aria-label={copy.headline}
      className="relative overflow-x-clip border-t border-border/70 py-20 md:py-28"
    >
      <style>{`
        @keyframes beyond-orbit-left {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes beyond-orbit-right {
          from { transform: translate3d(-50%, 0, 0); }
          to { transform: translate3d(0, 0, 0); }
        }
        .beyond-track-left {
          animation: beyond-orbit-left 58s linear infinite;
        }
        .beyond-track-right {
          animation: beyond-orbit-right 64s linear infinite;
        }
      `}</style>

      {/* Mobile & Tablet (< lg): Header + Dual Continuous Counter-Rotating Text-Only Card Tracks */}
      <div className="flex flex-col gap-7 lg:hidden">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-6">
          <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
            {copy.eyebrow}
          </span>
          <h2
            id="beyond-heading-mobile"
            className="font-serif text-4xl leading-[1.08] font-normal tracking-tight text-foreground sm:text-5xl"
          >
            {copy.headline}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {copy.description}
          </p>
        </div>

        {/* Row 1: Rotates Left Continuously */}
        <div className="relative w-full overflow-x-clip py-2">
          <div className="beyond-track-left flex w-max gap-3.5 px-3">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex gap-3.5">
                {topRowItems.map((item, i) => (
                  <TextOnlyCard
                    key={`${dup}-${item.id}`}
                    item={item}
                    index={i}
                    onSelect={setSelectedItem}
                    compact
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Rotates Right Continuously */}
        <div className="relative w-full overflow-x-clip py-2">
          <div className="beyond-track-right flex w-max gap-3.5 px-3">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex gap-3.5">
                {bottomRowItems.map((item, i) => (
                  <TextOnlyCard
                    key={`${dup}-${item.id}`}
                    item={item}
                    index={i + 4}
                    onSelect={setSelectedItem}
                    compact
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop (lg:+): Spacious 360-Degree Elliptical Orbit of Upright Text-Only Cards */}
      <div
        data-slot="beyond-cloud-stage"
        className="relative mx-auto hidden min-h-[840px] w-full max-w-7xl px-6 lg:block xl:min-h-[880px]"
      >
        {/* Subtle Architectural Orbit Rings */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 840"
          className="pointer-events-none absolute inset-0 size-full"
          preserveAspectRatio="xMidYMid meet"
        >
          <ellipse
            cx="600"
            cy="420"
            rx="445"
            ry="295"
            fill="none"
            stroke="#141413"
            strokeOpacity="0.1"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <ellipse
            cx="600"
            cy="420"
            rx="240"
            ry="155"
            fill="none"
            stroke="#141413"
            strokeOpacity="0.06"
            strokeWidth="1"
          />
        </svg>

        {/* Protected Center Display Heading (compact so orbiting cards never collide or clip) */}
        <div className="pointer-events-none absolute top-1/2 left-1/2 z-20 flex w-full max-w-[300px] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2.5 rounded-2xl bg-background/90 px-5 py-5 text-center backdrop-blur-xs xl:max-w-[340px]">
          <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
            {copy.eyebrow}
          </span>
          <h2
            id="beyond-heading"
            className="font-serif text-3xl leading-[1.08] font-normal tracking-tight text-foreground xl:text-4xl"
          >
            {copy.headline}
          </h2>
          <p className="text-xs leading-relaxed text-muted-foreground xl:text-sm">
            {copy.description}
          </p>
        </div>

        {/* 8 Upright Text-Only Cards Orbiting Continuously Without Clipping */}
        {BEYOND_WORK_ITEMS.map((item, idx) => {
          const theta = angle + (idx / BEYOND_WORK_ITEMS.length) * Math.PI * 2;
          // Elliptical coordinates with generous safe margins inside the 840px+ stage
          const xPct = 50 + Math.cos(theta) * 37;
          const yPct = 50 + Math.sin(theta) * 35;
          const depth = (Math.sin(theta) + 1) / 2;
          const scale = 0.96 + depth * 0.05;
          const zIndex = Math.round(10 + depth * 8);

          return (
            <div
              key={item.id}
              style={{
                left: `${xPct}%`,
                top: `${yPct}%`,
                zIndex,
                transform: `translate(-50%, -50%) scale(${scale.toFixed(3)})`,
                willChange: "left, top, transform",
              }}
              className="absolute"
            >
              <TextOnlyCard
                item={item}
                index={idx}
                onSelect={setSelectedItem}
              />
            </div>
          );
        })}
      </div>

      {/* Text-Only Detail Lightbox Dialog */}
      <Dialog
        open={Boolean(selectedItem)}
        onOpenChange={(open) => {
          if (!open) setSelectedItem(null);
        }}
      >
        <DialogContent
          data-slot="beyond-lightbox"
          className="max-h-[90vh] overflow-y-auto bg-background p-6 sm:max-w-xl sm:p-8"
        >
          {selectedItem ? (
            <div className="flex flex-col gap-5">
              <DialogHeader className="gap-2 text-left">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">
                    {pick(selectedItem.category)}
                  </Badge>
                  <span className="font-mono text-xs text-muted-foreground">
                    {selectedItem.year}
                  </span>
                </div>
                <DialogTitle className="font-serif text-3xl leading-tight font-normal tracking-tight">
                  {pick(selectedItem.title)}
                </DialogTitle>
                <DialogDescription className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {pick(selectedItem.description)}
                </DialogDescription>
              </DialogHeader>

              {selectedItem.attributionNote ? (
                <div className="flex flex-col gap-1.5 rounded-lg border border-border bg-secondary/70 p-4">
                  <span className="font-mono text-xs tracking-wider uppercase text-muted-foreground">
                    {copy.attributionHeading}
                  </span>
                  <p className="text-sm leading-relaxed text-foreground">
                    {pick(selectedItem.attributionNote)}
                  </p>
                </div>
              ) : null}

              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs tracking-wider uppercase text-muted-foreground">
                  {copy.stackLabel}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedItem.stack.map((tag) => (
                    <Badge key={tag} variant="outline" className="font-mono text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <DialogFooter className="border-t border-border pt-4">
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={() => setSelectedItem(null)}
                  className="min-h-11 rounded-full"
                >
                  {closeLabel}
                </Button>
              </DialogFooter>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
