import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";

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
import { cn } from "@/lib/utils";

interface CloudPlacement {
  positionClass: string;
  driftX: number;
  driftY: number;
  duration: number;
}

const DESKTOP_CLOUD_LAYOUT: Record<string, CloudPlacement> = {
  "self-order-restoran": {
    positionClass: "top-[3%] left-[2%] w-[200px] xl:w-[235px]",
    driftX: 4,
    driftY: -6,
    duration: 8.5,
  },
  "cbfashion-rest": {
    positionClass: "top-[1%] left-[33%] w-[185px] xl:w-[205px]",
    driftX: -5,
    driftY: 5,
    duration: 9.2,
  },
  "blender-mcp-exploration": {
    positionClass: "top-[3%] right-[2%] w-[210px] xl:w-[245px]",
    driftX: -4,
    driftY: -5,
    duration: 8.8,
  },
  "tokoku-detail-study": {
    positionClass: "top-[37%] left-[1%] w-[195px] xl:w-[230px]",
    driftX: 5,
    driftY: 4,
    duration: 9.6,
  },
  "webagenci-anim-study": {
    positionClass: "top-[36%] right-[1%] w-[195px] xl:w-[230px]",
    driftX: -5,
    driftY: 5,
    duration: 9.0,
  },
  "webagenci-mobile-study": {
    positionClass: "bottom-[4%] left-[5%] w-[170px] xl:w-[190px]",
    driftX: 4,
    driftY: -5,
    duration: 8.4,
  },
  "laundryemme-icon-study": {
    positionClass: "bottom-[2%] left-[41%] w-[175px] xl:w-[195px]",
    driftX: -4,
    driftY: -6,
    duration: 9.4,
  },
  "myuinsa-icon-study": {
    positionClass: "bottom-[4%] right-[5%] w-[175px] xl:w-[195px]",
    driftX: -4,
    driftY: 4,
    duration: 8.7,
  },
};

function BeyondCardVisual({
  item,
  compact = false,
}: {
  item: BeyondWorkItem;
  compact?: boolean;
}) {
  const { pick } = useLanguage();

  if (item.image) {
    if (item.imageKind === "icon") {
      return (
        <div
          className={cn(
            "flex w-full items-center justify-center bg-secondary/70",
            compact ? "h-28 p-4" : "h-40 p-6"
          )}
        >
          <img
            src={`${import.meta.env.BASE_URL}${item.image}`}
            alt={pick(item.title)}
            loading="lazy"
            width={120}
            height={120}
            className={cn(
              "rounded-xl object-contain",
              compact ? "size-16" : "size-24"
            )}
          />
        </div>
      );
    }

    return (
      <div
        className={cn(
          "w-full overflow-hidden bg-muted",
          compact
            ? item.aspectHint === "tall"
              ? "h-36"
              : "h-28"
            : "aspect-[16/10]"
        )}
      >
        <img
          src={`${import.meta.env.BASE_URL}${item.image}`}
          alt={pick(item.title)}
          loading="lazy"
          width={640}
          height={400}
          className="size-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex w-full flex-col justify-between bg-secondary/60 text-left",
        compact ? "min-h-[112px] p-3.5" : "min-h-[168px] p-5"
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] tracking-wider uppercase text-muted-foreground">
          {pick(item.category)}
        </span>
        <span className="font-mono text-[11px] text-muted-foreground">
          {item.year}
        </span>
      </div>
      <p
        className={cn(
          "line-clamp-3 leading-relaxed text-foreground/85",
          compact ? "text-xs" : "text-sm"
        )}
      >
        {pick(item.description)}
      </p>
    </div>
  );
}

export function BeyondWorkSection() {
  const { language, pick } = useLanguage();
  const copy = COPY[language].beyondWork;
  const closeLabel = COPY[language].projects.labels.closeModal;
  const prefersReducedMotion = useReducedMotion();

  const [selectedItem, setSelectedItem] = React.useState<BeyondWorkItem | null>(
    null
  );

  return (
    <section
      id="beyond"
      data-slot="beyond-work-section"
      aria-label={copy.headline}
      className="mx-auto w-full max-w-7xl px-6 py-20 md:py-28"
    >
      {/* Mobile & Tablet (< lg): Header cleanly above 2-col responsive grid */}
      <div className="flex flex-col gap-10 lg:hidden">
        <div className="flex max-w-2xl flex-col gap-3">
          <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
            {copy.eyebrow}
          </span>
          <h2
            id="beyond-heading-mobile"
            className="font-serif text-4xl leading-[1.08] font-normal tracking-tight text-foreground sm:text-5xl"
          >
            {copy.headline}
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            {copy.description}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {BEYOND_WORK_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              data-slot="beyond-card"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.42,
                delay: prefersReducedMotion ? 0 : (idx % 2) * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() => setSelectedItem(item)}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card text-left shadow-xs transition-all hover:border-foreground/30 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <BeyondCardVisual item={item} compact />
              <div className="flex flex-1 flex-col gap-1 border-t border-border p-3 sm:p-4">
                <div className="flex items-center justify-between gap-1.5">
                  <span className="truncate font-mono text-[10px] uppercase text-muted-foreground sm:text-[11px]">
                    {pick(item.category)}
                  </span>
                  <span className="shrink-0 font-mono text-[10px] text-muted-foreground sm:text-[11px]">
                    {item.year}
                  </span>
                </div>
                <span className="line-clamp-2 font-serif text-base leading-snug text-foreground sm:text-xl">
                  {pick(item.title)}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Desktop (lg:+): Pin-di-Web inspired radial floating card cloud around protected center heading */}
      <div
        data-slot="beyond-cloud-stage"
        className="relative hidden min-h-[760px] w-full lg:block"
      >
        {/* Protected Center Display Heading */}
        <div className="pointer-events-none absolute top-1/2 left-1/2 z-20 flex w-full max-w-sm -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3 rounded-2xl bg-background/85 px-6 py-6 text-center backdrop-blur-xs xl:max-w-md">
          <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
            {copy.eyebrow}
          </span>
          <h2
            id="beyond-heading"
            className="font-serif text-4xl leading-[1.06] font-normal tracking-tight text-foreground xl:text-5xl"
          >
            {copy.headline}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground xl:text-base">
            {copy.description}
          </p>
        </div>

        {/* Perimeter Cards with Reduced-Motion-Safe Entrance & Hover Lift */}
        {BEYOND_WORK_ITEMS.map((item, idx) => {
          const layout = DESKTOP_CLOUD_LAYOUT[item.id] ?? {
            positionClass: "top-[5%] left-[5%] w-[200px]",
            driftX: 4,
            driftY: -4,
            duration: 9,
          };

          return (
            <motion.div
              key={item.id}
              className={cn("absolute z-10", layout.positionClass)}
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: layout.driftY * 2 }
              }
              whileInView={
                prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, amount: 0.15 }}
              transition={
                prefersReducedMotion
                  ? undefined
                  : {
                      duration: 0.5,
                      delay: idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
            >
              <button
                type="button"
                data-slot="beyond-card"
                onClick={() => setSelectedItem(item)}
                className="group flex min-h-11 w-full flex-col overflow-hidden rounded-xl border border-border bg-card text-left shadow-sm transition-all duration-200 hover:-translate-y-1.5 hover:border-foreground/35 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <BeyondCardVisual item={item} compact />
                <div className="flex flex-col gap-1 border-t border-border px-3.5 py-2.5">
                  <span className="truncate font-mono text-[10px] tracking-wider uppercase text-muted-foreground">
                    {pick(item.category)}
                  </span>
                  <span className="line-clamp-1 font-serif text-lg leading-tight text-foreground">
                    {pick(item.title)}
                  </span>
                </div>
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Lightbox Dialog */}
      <Dialog
        open={Boolean(selectedItem)}
        onOpenChange={(open) => {
          if (!open) setSelectedItem(null);
        }}
      >
        <DialogContent
          data-slot="beyond-lightbox"
          className="max-h-[90vh] overflow-y-auto bg-background p-6 sm:max-w-2xl sm:p-8"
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

              {selectedItem.image ? (
                selectedItem.imageKind === "icon" ? (
                  <div className="flex aspect-[16/9] w-full items-center justify-center rounded-xl border border-border bg-secondary p-8">
                    <img
                      src={`${import.meta.env.BASE_URL}${selectedItem.image}`}
                      alt={pick(selectedItem.title)}
                      width={160}
                      height={160}
                      className="size-32 rounded-2xl object-contain sm:size-36"
                    />
                  </div>
                ) : (
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-muted">
                    <img
                      src={`${import.meta.env.BASE_URL}${selectedItem.image}`}
                      alt={pick(selectedItem.title)}
                      width={1280}
                      height={800}
                      className="size-full object-cover object-top"
                    />
                  </div>
                )
              ) : null}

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
