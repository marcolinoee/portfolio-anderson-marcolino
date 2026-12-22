"use client";

import { COMMUNITY_INITIATIVES } from "@/data/portfolio";
import { ACCENT_STYLES, matchesVertente } from "@/lib/accent";
import type { Vertente } from "@/types/portfolio";
import { SectionHeader } from "./SectionHeader";

interface CommunitySectionProps {
  activeVertente: Vertente;
}

export function CommunitySection({ activeVertente }: CommunitySectionProps) {
  return (
    <section
      id="voluntariado"
      className="py-20 sm:py-24 lg:py-28 border-b border-hairline"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <SectionHeader
          eyebrow="Voluntariado & Ecossistema"
          title="Realizações comunitárias e impacto social"
          description="Iniciativas sem fins lucrativos onde engenharia, dados e educação atuam como bens públicos para fortalecer talentos locais, inclusão e cidadania técnica."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-l border-hairline bg-surface">
          {COMMUNITY_INITIATIVES.map((initiative) => {
            const accent = ACCENT_STYLES[initiative.accent];
            const highlighted = matchesVertente(
              initiative.vertentes,
              activeVertente
            );
            return (
              <article
                key={initiative.id}
                className={`p-6 sm:p-7 border-r border-b border-hairline flex flex-col justify-between transition-opacity duration-200 ${
                  highlighted ? "opacity-100" : "opacity-40"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="tabular-nums-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-muted">
                      {initiative.code}
                    </span>
                    <span className="tabular-nums-mono text-[10.5px] text-ink-muted">
                      {initiative.period}
                    </span>
                  </div>

                  <h3 className="font-editorial text-[22px] leading-[1.24] font-medium text-ink mb-2">
                    {initiative.title}
                  </h3>
                  <p
                    className={`text-[12.5px] font-medium mb-4 ${accent.text}`}
                  >
                    {initiative.role}
                  </p>
                  <p className="text-[14px] leading-[1.68] text-ink-secondary mb-5">
                    {initiative.summary}
                  </p>
                </div>

                <ul className="space-y-2 pt-4 border-t border-hairline/80 mt-auto">
                  {initiative.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13px] leading-relaxed text-ink"
                    >
                      <span
                        className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${accent.dot}`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
