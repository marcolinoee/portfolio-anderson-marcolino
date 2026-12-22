"use client";

import { useEffect, useRef } from "react";
import { ShieldCheck, X } from "lucide-react";
import { ACCENT_STYLES } from "@/lib/accent";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const accent = ACCENT_STYLES[project.accent];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-ink/45 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-over panel */}
      <div className="relative z-10 w-full max-w-[640px] h-full bg-surface border-l border-hairline-strong shadow-2xl flex flex-col animate-drawer-in">
        {/* Drawer header */}
        <div className="px-6 sm:px-8 py-5 border-b border-hairline flex items-start justify-between gap-4 shrink-0 bg-paper/70">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="tabular-nums-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-muted">
                {project.code} · {project.year}
              </span>
              <span
                className={`tabular-nums-mono text-[10px] uppercase tracking-[0.08em] px-2 py-0.5 border ${accent.border} ${accent.bgSoft} ${accent.text}`}
              >
                {project.category}
              </span>
            </div>
            <h2
              id="drawer-project-title"
              className="font-editorial text-[24px] sm:text-[28px] leading-[1.18] font-medium text-ink"
            >
              {project.title}
            </h2>
            <p className="text-[13.5px] text-ink-secondary mt-1">
              {project.subtitle}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes do projeto"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-hairline bg-surface text-ink hover:border-ink hover:bg-subtle transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-7">
          {/* Context */}
          <section>
            <h3 className="tabular-nums-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-muted mb-2">
              Contexto
            </h3>
            <p className="text-[14.5px] leading-[1.7] text-ink-secondary">
              {project.context}
            </p>
          </section>

          {/* Architecture / Approach */}
          <section>
            <h3 className="tabular-nums-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-muted mb-2.5">
              Arquitetura e Abordagem
            </h3>
            <ol className="space-y-2.5 border-l border-hairline-strong pl-4">
              {project.architecture.map((step, idx) => (
                <li
                  key={step}
                  className="text-[14px] leading-relaxed text-ink"
                >
                  <span className="tabular-nums-mono text-[11px] text-ink-muted mr-2">
                    0{idx + 1}.
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </section>

          {/* Contribution */}
          <section>
            <h3 className="tabular-nums-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-muted mb-2">
              Minha Contribuição
            </h3>
            <p className="text-[14.5px] leading-[1.7] text-ink-secondary">
              {project.contribution}
            </p>
          </section>

          {/* Outcomes / Learnings */}
          <section>
            <h3 className="tabular-nums-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-muted mb-2.5">
              Aprendizados e Resultados
            </h3>
            <ul className="space-y-2">
              {project.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2.5 text-[14px] leading-relaxed text-ink"
                >
                  <span
                    className={`mt-2 h-1.5 w-1.5 rounded-full shrink-0 ${accent.dot}`}
                    aria-hidden="true"
                  />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Stack */}
          <section className="pt-4 border-t border-hairline">
            <h3 className="tabular-nums-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-muted mb-2.5">
              Métodos e Tecnologias
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="tabular-nums-mono text-[11px] px-2.5 py-1 border border-hairline bg-paper text-ink-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* NDA / Privacy notice */}
          <aside className="bg-subtle border border-hairline p-4 flex items-start gap-3">
            <ShieldCheck
              className="h-4 w-4 text-ink-secondary shrink-0 mt-0.5"
              strokeWidth={1.6}
            />
            <p className="text-[12.5px] leading-relaxed text-ink-secondary">
              {project.privacyNote}
            </p>
          </aside>
        </div>

        {/* Drawer footer */}
        <div className="px-6 sm:px-8 py-4 border-t border-hairline bg-paper/70 flex items-center justify-between gap-4 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="text-[13px] font-medium text-ink-secondary hover:text-ink underline underline-offset-4 cursor-pointer"
          >
            Voltar ao catálogo
          </button>
          <a
            href="#contato"
            onClick={onClose}
            className="bg-ink text-surface px-4 py-2 text-[12.5px] font-medium hover:bg-eng transition-colors rounded-[2px]"
          >
            Conversar sobre tema similar
          </a>
        </div>
      </div>
    </div>
  );
}
