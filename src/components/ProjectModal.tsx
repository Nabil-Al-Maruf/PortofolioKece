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
import { COPY } from "@/data/i18n";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { language, pick } = useLanguage();
  const labels = COPY[language].projects.labels;
  const [activeImageIndex, setActiveImageIndex] = React.useState(0);

  React.useEffect(() => {
    setActiveImageIndex(0);
  }, [project?.id]);

  const activeMedia =
    project?.gallery[activeImageIndex] ?? project?.gallery[0] ?? null;

  return (
    <Dialog
      open={Boolean(project)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent
        data-slot="project-modal-content"
        className="max-h-[90vh] overflow-y-auto bg-background p-6 sm:max-w-3xl sm:p-8"
      >
        {project ? (
          <div data-slot="project-modal-body" className="flex flex-col gap-6">
            <DialogHeader className="gap-3 text-left">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs tracking-widest text-muted-foreground">
                  {project.index}
                </span>
                <Badge variant="secondary">
                  {pick(project.categoryLabel)}
                </Badge>
                <span className="font-mono text-xs text-muted-foreground">
                  {pick(project.timeframe)}
                </span>
                <span className="text-xs text-muted-foreground">·</span>
                <span className="text-xs font-medium text-muted-foreground">
                  {pick(project.role)}
                </span>
              </div>

              <DialogTitle className="font-serif text-3xl leading-tight font-normal tracking-tight sm:text-4xl">
                {project.title}
              </DialogTitle>

              <DialogDescription className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {pick(project.subtitle)}
              </DialogDescription>
            </DialogHeader>

            {activeMedia ? (
              <div
                data-slot="project-modal-gallery"
                className="flex flex-col gap-3"
              >
                {project.imageKind === "icon" ? (
                  <div className="flex aspect-[16/9] w-full items-center justify-center rounded-xl border border-border bg-secondary p-8">
                    <img
                      src={`${import.meta.env.BASE_URL}${activeMedia.src}`}
                      alt={pick(activeMedia.alt)}
                      width={160}
                      height={160}
                      className="size-32 rounded-2xl object-contain sm:size-40"
                    />
                  </div>
                ) : (
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-muted">
                    <img
                      src={`${import.meta.env.BASE_URL}${activeMedia.src}`}
                      alt={pick(activeMedia.alt)}
                      width={1280}
                      height={800}
                      className="size-full object-cover object-top"
                    />
                  </div>
                )}

                {project.gallery.length > 1 ? (
                  <div
                    className="flex flex-wrap gap-2"
                    role="tablist"
                    aria-label={`${project.title} gallery`}
                  >
                    {project.gallery.map((item, idx) => {
                      const isActive = idx === activeImageIndex;
                      return (
                        <button
                          key={item.src}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-label={pick(item.alt)}
                          onClick={() => setActiveImageIndex(idx)}
                          className={cn(
                            "h-14 w-24 overflow-hidden rounded-lg border bg-muted transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                            isActive
                              ? "border-foreground ring-1 ring-foreground"
                              : "border-border opacity-70 hover:opacity-100"
                          )}
                        >
                          <img
                            src={`${import.meta.env.BASE_URL}${item.src}`}
                            alt={pick(item.alt)}
                            width={96}
                            height={56}
                            className="size-full object-cover object-top"
                          />
                        </button>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            ) : null}

            <div className="grid grid-cols-1 gap-6 border-t border-border pt-6 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <h3 className="font-mono text-xs tracking-wider uppercase text-muted-foreground">
                  {labels.problem}
                </h3>
                <p className="text-sm leading-relaxed text-foreground">
                  {pick(project.problem)}
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="font-mono text-xs tracking-wider uppercase text-muted-foreground">
                  {labels.solution}
                </h3>
                <p className="text-sm leading-relaxed text-foreground">
                  {pick(project.solution)}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 rounded-lg border border-border bg-secondary/60 p-4">
              <h3 className="font-mono text-xs tracking-wider uppercase text-muted-foreground">
                {labels.architecture}
              </h3>
              <p className="text-sm leading-relaxed text-foreground">
                {pick(project.architecture)}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-mono text-xs tracking-wider uppercase text-muted-foreground">
                {labels.features}
              </h3>
              <ul className="grid grid-cols-1 gap-2">
                {project.features[language].map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-foreground"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-mono text-xs tracking-wider uppercase text-muted-foreground">
                {labels.stack}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <Badge key={tech} variant="outline" className="font-mono text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            <DialogFooter className="border-t border-border pt-4 sm:justify-between">
              <div>
                {project.liveUrl ? (
                  <Button asChild size="lg" className="min-h-11 rounded-full">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{labels.visitLive}</span>
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  </Button>
                ) : null}
              </div>
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={onClose}
                className="min-h-11 rounded-full"
              >
                {labels.closeModal}
              </Button>
            </DialogFooter>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
