"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECT_CATEGORIES, PROJECTS } from "@/data/portfolio";
import { ACCENT_STYLES, matchesVertente } from "@/lib/accent";
import type { ProjectCategory, ProjectItem, Vertente } from "@/types/portfolio";
import { SectionHeader } from "./SectionHeader";

interface ProjectsSectionProps {
  activeVertente: Vertente;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({
  activeVertente,
  onSelectProject,
}: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("Todos");

  const filteredProjects = PROJECTS.filter((project) =>
    selectedCategory === "Todos" ? true : project.category === selectedCategory
  );

  return (
    <section
      id="projetos"
      className="py-20 sm:py-24 lg:py-28 border-b border-hairline bg-subtle/40"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <SectionHeader
          number="04"
          eyebrow="Projetos"
          title="Catálogo de aplicações práticas"
          description="Estudos de caso e frentes de execução estruturados com contexto, arquitetura, contribuição individual e resultados — preservando o sigilo de terceiros. Clique em qualquer card para abrir a ficha técnica completa."
        />

        {/* Category filter bar */}
        <div
          role="group"
          aria-label="Filtrar projetos por categoria"
          className="flex flex-wrap items-center gap-2 mb-8"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            const count =
              category === "Todos"
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === category).length;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={`px-3.5 py-2 text-[12.5px] font-medium border transition-colors cursor-pointer rounded-[2px] inline-flex items-center gap-2 ${
                  active
                    ? "border-ink bg-ink text-surface"
                    : "border-hairline bg-surface text-ink-secondary hover:border-ink/50 hover:text-ink"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`tabular-nums-mono text-[10px] ${
                    active ? "text-surface/75" : "text-ink-muted"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Project cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredProjects.map((project) => {
            const accent = ACCENT_STYLES[project.accent];
            const highlighted = matchesVertente(
              project.vertentes,
              activeVertente
            );
            return (
              <article
                key={project.id}
                className={`group bg-surface border border-hairline hover:border-ink/60 transition-all duration-200 flex flex-col ${
                  highlighted ? "opacity-100" : "opacity-45"
                }`}
              >
                <div className="p-6 sm:p-7 flex-1 flex flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="tabular-nums-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-muted">
                      {project.code} · {project.year}
                    </span>
                    <span
                      className={`tabular-nums-mono text-[10px] uppercase tracking-[0.08em] px-2 py-0.5 border ${accent.border} ${accent.bgSoft} ${accent.text}`}
                    >
                      {project.category}
                    </span>
                  </div>

                  <h3 className="font-editorial text-[23px] sm:text-[25px] leading-[1.2] font-medium text-ink mb-2 group-hover:text-eng transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[13.5px] font-medium text-ink-secondary mb-3">
                    {project.subtitle}
                  </p>
                  <p className="text-[14px] leading-[1.68] text-ink-secondary mb-5">
                    {project.summary}
                  </p>

                  {/* Tech / method tags */}
                  <div className="flex flex-wrap gap-1.5 mt-auto pt-4 border-t border-hairline/80">
                    {project.stack.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="tabular-nums-mono text-[10.5px] px-2 py-0.5 bg-paper border border-hairline text-ink-muted"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span className="tabular-nums-mono text-[10.5px] px-2 py-0.5 text-ink-muted">
                        +{project.stack.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                {/* Drawer trigger footer */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Abrir ficha técnica de ${project.title}`}
                  className="w-full px-6 sm:px-7 py-3.5 border-t border-hairline bg-paper/50 hover:bg-ink hover:text-surface text-ink text-[12.5px] font-medium flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span>Ler ficha técnica e resultados</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
