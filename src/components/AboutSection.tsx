"use client";

import { GraduationCap } from "lucide-react";
import { EDUCATION, PROFILE } from "@/data/portfolio";
import { matchesVertente } from "@/lib/accent";
import type { Vertente } from "@/types/portfolio";
import { SectionHeader } from "./SectionHeader";

interface AboutSectionProps {
  activeVertente: Vertente;
}

export function AboutSection({ activeVertente }: AboutSectionProps) {
  return (
    <section
      id="sobre"
      className="py-20 sm:py-24 lg:py-28 border-b border-hairline"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <SectionHeader
          number="01"
          eyebrow="Sobre"
          title="Prática, rigor e pessoas"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Narrative column */}
          <div className="lg:col-span-6 space-y-5">
            <p className="font-editorial text-[21px] sm:text-[23px] leading-[1.42] tracking-[-0.01em] text-ink">
              {PROFILE.aboutLead}
            </p>
            <div className="space-y-4 text-[15.5px] leading-[1.72] text-ink-secondary">
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Transversal thesis callout */}
            <div className="mt-8 border-l-2 border-data bg-subtle/70 px-5 py-4">
              <p className="tabular-nums-mono text-[10.5px] uppercase tracking-[0.12em] text-data mb-1.5">
                Fio condutor transversal
              </p>
              <p className="text-[14px] leading-relaxed text-ink">
                Gestão de dados como linguagem comum entre engenharia elétrica,
                governança operacional e formação universitária — permitindo
                medir com transparência, reduzir ruído e transferir autonomia.
              </p>
            </div>
          </div>

          {/* Structured Education column */}
          <div className="lg:col-span-6">
            <div className="bg-surface border border-hairline">
              <div className="px-5 sm:px-6 py-4 border-b border-hairline flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <GraduationCap
                    className="h-4 w-4 text-ink-secondary"
                    strokeWidth={1.5}
                  />
                  <h3 className="tabular-nums-mono text-[11px] uppercase tracking-[0.12em] text-ink font-medium">
                    Formação Acadêmica
                  </h3>
                </div>
                <span className="tabular-nums-mono text-[10.5px] text-ink-muted">
                  6 titulações · 2004–2026
                </span>
              </div>

              <ol className="divide-y divide-hairline/80">
                {EDUCATION.map((item) => {
                  const highlighted = matchesVertente(
                    item.vertentes,
                    activeVertente
                  );
                  return (
                    <li
                      key={item.id}
                      className={`px-5 sm:px-6 py-4 transition-opacity duration-200 ${
                        highlighted ? "opacity-100" : "opacity-40"
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-1">
                        <span className="tabular-nums-mono text-[10.5px] uppercase tracking-[0.09em] text-ink-muted">
                          {item.level}
                        </span>
                        <span className="tabular-nums-mono text-[11px] text-ink-secondary">
                          {item.period}
                        </span>
                      </div>
                      <p className="font-editorial text-[18px] leading-snug text-ink font-medium">
                        {item.title}
                      </p>
                      <p className="text-[13.5px] text-ink-secondary mt-0.5">
                        {item.institution}
                      </p>
                      {item.detail && (
                        <p className="text-[12.5px] leading-relaxed text-ink-muted mt-1.5">
                          {item.detail}
                        </p>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
