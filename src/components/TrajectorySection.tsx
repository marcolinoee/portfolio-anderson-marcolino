"use client";

import { TRAJECTORY_ITEMS } from "@/data/portfolio";
import { ACCENT_STYLES, matchesVertente } from "@/lib/accent";
import type { Vertente } from "@/types/portfolio";
import { SectionHeader } from "./SectionHeader";

interface TrajectorySectionProps {
  activeVertente: Vertente;
}

export function TrajectorySection({ activeVertente }: TrajectorySectionProps) {
  return (
    <section
      id="trajetoria"
      className="py-20 sm:py-24 lg:py-28 border-b border-hairline"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <SectionHeader
          number="03"
          eyebrow="Trajetória"
          title="Jornadas complementares"
          description="Cinco frentes que se retroalimentam na prática profissional. A numeração organiza temas e escopos de atuação — não substitui a ordem cronológica do currículo acadêmico completo."
        />

        <div className="divide-y divide-hairline border-t border-b border-hairline">
          {TRAJECTORY_ITEMS.map((item) => {
            const accent = ACCENT_STYLES[item.accent];
            const highlighted = matchesVertente(item.vertentes, activeVertente);
            return (
              <article
                key={item.number}
                className={`py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 transition-opacity duration-200 ${
                  highlighted ? "opacity-100" : "opacity-40"
                }`}
              >
                {/* Index & metadata column */}
                <div className="lg:col-span-3 flex lg:flex-col justify-between lg:justify-start gap-2">
                  <div className="flex items-baseline gap-3">
                    <span className="font-editorial text-[38px] sm:text-[44px] leading-none text-ink/85 font-normal tracking-[-0.03em]">
                      {item.number}
                    </span>
                    <span
                      className={`tabular-nums-mono text-[10px] uppercase tracking-[0.1em] px-2 py-0.5 border ${accent.border} ${accent.bgSoft} ${accent.text}`}
                    >
                      {item.axisLabel}
                    </span>
                  </div>
                  <p className="tabular-nums-mono text-[11px] text-ink-muted lg:mt-3">
                    {item.period}
                  </p>
                </div>

                {/* Title & narrative column */}
                <div className="lg:col-span-5">
                  <h3 className="font-editorial text-[24px] sm:text-[26px] leading-[1.2] font-medium text-ink mb-2">
                    {item.title}
                  </h3>
                  <p className="tabular-nums-mono text-[11.5px] text-ink-muted mb-3.5">
                    {item.organization}
                  </p>
                  <p className="text-[14.5px] leading-[1.68] text-ink-secondary">
                    {item.summary}
                  </p>
                </div>

                {/* Scope bullets column */}
                <div className="lg:col-span-4 flex flex-col justify-center">
                  <ul className="space-y-2.5">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-ink"
                      >
                        <span
                          className={`mt-2 h-1.5 w-1.5 rounded-full shrink-0 ${accent.dot}`}
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-5 tabular-nums-mono text-[11px] text-ink-muted">
          Nota: frentes organizadas por complementaridade temática (01 a 05).
          Consulte o Currículo Lattes ou LinkedIn para registro cronológico
          exaustivo.
        </p>
      </div>
    </section>
  );
}
