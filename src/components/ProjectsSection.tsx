import * as React from "react";
import { ArrowUpRight } from "lucide-react";

import { ProjectModal } from "@/components/ProjectModal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLanguage } from "@/context/LanguageContext";
import { COPY } from "@/data/i18n";
import {
  PROJECTS,
  type Project,
  type ProjectCategory,
} from "@/data/projects";

type FilterValue = "all" | ProjectCategory;

const MAX_VISIBLE_STACK = 4;

export function ProjectsSection() {
  const { language, pick } = useLanguage();
  const copy = COPY[language].projects;

  const [filter, setFilter] = React.useState<FilterValue>("all");
  const [selectedProject, setSelectedProject] = React.useState<Project | null>(
    null
  );

  const filteredProjects = React.useMemo(() => {
    if (filter === "all") return PROJECTS;
    return PROJECTS.filter((project) => project.category === filter);
  }, [filter]);

  return (
    <section
      id="works"
      data-slot="projects-section"
      aria-labelledby="works-heading"
      className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28"
    >
      <div className="flex flex-col gap-10">
        {/* Section Header + Filter Controls */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-2xl flex-col gap-3">
            <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
              {copy.eyebrow}
            </span>
            <h2
              id="works-heading"
              className="font-serif text-4xl leading-[1.08] font-normal tracking-tight text-foreground sm:text-5xl"
            >
              {copy.headline}
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              {copy.description}
            </p>
          </div>

          <Tabs
            value={filter}
            onValueChange={(value) => setFilter(value as FilterValue)}
            className="w-full md:w-auto"
          >
            <TabsList
              aria-label={copy.eyebrow}
              className="grid h-auto w-full grid-cols-2 gap-1 rounded-xl bg-secondary p-1 sm:inline-flex sm:w-auto"
            >
              <TabsTrigger
                value="all"
                className="min-h-11 rounded-lg px-3.5 py-2 text-xs font-medium sm:text-sm"
              >
                {copy.filters.all}
              </TabsTrigger>
              <TabsTrigger
                value="mobile"
                className="min-h-11 rounded-lg px-3.5 py-2 text-xs font-medium sm:text-sm"
              >
                {copy.filters.mobile}
              </TabsTrigger>
              <TabsTrigger
                value="web"
                className="min-h-11 rounded-lg px-3.5 py-2 text-xs font-medium sm:text-sm"
              >
                {copy.filters.web}
              </TabsTrigger>
              <TabsTrigger
                value="enterprise"
                className="min-h-11 rounded-lg px-3.5 py-2 text-xs font-medium sm:text-sm"
              >
                {copy.filters.enterprise}
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Sticky-Stacking Project Cards (desktop md:+) / Clean Vertical Cards (mobile) */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-10 text-center text-sm text-muted-foreground">
            {copy.labels.emptyState}
          </div>
        ) : (
          <div
            data-slot="projects-stack"
            className="flex flex-col gap-6 md:gap-10"
          >
            {filteredProjects.map((project, idx) => {
              const visibleStack = project.techStack.slice(
                0,
                MAX_VISIBLE_STACK
              );
              const remainingStackCount =
                project.techStack.length - visibleStack.length;
              const stickyTopOffset = `calc(5.25rem + ${idx * 1.15}rem)`;

              return (
                <article
                  key={project.id}
                  data-slot="project-card"
                  style={
                    {
                      "--stack-top": stickyTopOffset,
                    } as React.CSSProperties
                  }
                  className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow duration-200 hover:shadow-md md:sticky md:top-[var(--stack-top)]"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12">
                    {/* Left Editorial Column */}
                    <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 md:col-span-6 lg:p-10">
                      <div className="flex flex-col gap-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
                          <div className="flex items-center gap-2.5">
                            <span className="font-mono text-xs font-medium tracking-widest text-muted-foreground">
                              {project.index}
                            </span>
                            <Badge variant="secondary">
                              {pick(project.categoryLabel)}
                            </Badge>
                          </div>
                          <span className="font-mono text-xs text-muted-foreground">
                            {project.year}
                          </span>
                        </div>

                        <div className="flex flex-col gap-2">
                          <h3 className="font-serif text-3xl leading-tight font-normal tracking-tight text-foreground sm:text-4xl">
                            {project.title}
                          </h3>
                          <p className="text-sm leading-relaxed font-medium text-foreground/85 sm:text-base">
                            {pick(project.subtitle)}
                          </p>
                          <p className="text-sm leading-relaxed text-muted-foreground">
                            {pick(project.summary)}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col gap-5">
                        <div
                          className="flex flex-wrap gap-1.5"
                          aria-label={copy.labels.stack}
                        >
                          {visibleStack.map((tech) => (
                            <Badge
                              key={tech}
                              variant="outline"
                              className="font-mono text-xs"
                            >
                              {tech}
                            </Badge>
                          ))}
                          {remainingStackCount > 0 ? (
                            <Badge
                              variant="secondary"
                              className="font-mono text-xs"
                            >
                              +{remainingStackCount}
                            </Badge>
                          ) : null}
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          <Button
                            type="button"
                            size="lg"
                            onClick={() => setSelectedProject(project)}
                            className="min-h-11 rounded-full px-6"
                          >
                            {copy.labels.viewDetails}
                          </Button>

                          {project.liveUrl ? (
                            <Button
                              asChild
                              variant="outline"
                              size="lg"
                              className="min-h-11 rounded-full px-5"
                            >
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <span>{copy.labels.visitLive}</span>
                                <ArrowUpRight
                                  className="size-4"
                                  aria-hidden="true"
                                />
                              </a>
                            </Button>
                          ) : null}
                        </div>
                      </div>
                    </div>

                    {/* Right Visual Preview Column */}
                    <div className="border-t border-border bg-secondary/50 md:col-span-6 md:border-t-0 md:border-l">
                      {project.imageKind === "icon" ? (
                        <div className="flex h-64 w-full items-center justify-center p-10 md:h-full md:min-h-[380px]">
                          <img
                            src={`${import.meta.env.BASE_URL}${project.image}`}
                            alt={project.title}
                            loading="lazy"
                            width={160}
                            height={160}
                            className="size-32 rounded-2xl object-contain sm:size-40"
                          />
                        </div>
                      ) : (
                        <div className="h-64 w-full overflow-hidden bg-muted md:h-full md:min-h-[380px]">
                          <img
                            src={`${import.meta.env.BASE_URL}${project.image}`}
                            alt={project.title}
                            loading="lazy"
                            width={1280}
                            height={800}
                            className="size-full object-cover object-top"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
