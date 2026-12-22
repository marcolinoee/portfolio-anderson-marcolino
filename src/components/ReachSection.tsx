"use client";

import { useState } from "react";
import { Info } from "lucide-react";
import {
  CONNECTIONS,
  HIGHLIGHT_METRICS,
  METHODOLOGY_NOTE,
  TIMELINE_ENTRIES,
} from "@/data/portfolio";
import { ACCENT_STYLES, matchesVertente } from "@/lib/accent";
import type { AxisCategory, Vertente } from "@/types/portfolio";
import { SectionHeader } from "./SectionHeader";

interface ReachSectionProps {
  activeVertente: Vertente;
}

const AXIS_FILTERS: Array<"Todos" | AxisCategory> = [
  "Todos",
  "Corporativo",
  "Acadêmico",
  "Comunitário",
];

const AXIS_BADGE_STYLES: Record<AxisCategory, string> = {
  Corporativo: "text-eng bg-eng-soft border-eng/20",
  Acadêmico: "text-edu bg-edu-soft border-edu/20",
  Comunitário: "text-data bg-data-soft border-data/20",
};

export function ReachSection({ activeVertente }: ReachSectionProps) {
  const [selectedAxis, setSelectedAxis] = useState<"Todos" | AxisCategory>(
    "Todos"
  );

  const filteredTimeline = TIMELINE_ENTRIES.filter((entry) =>
    selectedAxis === "Todos" ? true : entry.axis === selectedAxis
  );

  return (
    <section
      id="alcance"
      className="py-20 sm:py-24 lg:py-28 border-b border-hairline bg-subtle/40"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <SectionHeader
          number="02"
          eyebrow="Alcance"
          title="Realizações, métricas e recorte histórico"
          description="Indicadores selecionados com distinção explícita entre entregas individuais e resultados coletivos, acompanhados de nota metodológica e registro por ano."
        />

        {/* Highlight metrics grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {HIGHLIGHT_METRICS.map((metric) => {
            const accent = ACCENT_STYLES[metric.accent];
            const highlighted = matchesVertente(
              metric.vertentes,
              activeVertente
            );
            return (
              <article
                key={metric.id}
                className={`bg-surface border border-hairline p-5 sm:p-6 flex flex-col justify-between transition-opacity duration-200 ${
                  highlighted ? "opacity-100" : "opacity-40"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`tabular-nums-mono text-[10px] uppercase tracking-[0.1em] px-2 py-0.5 border ${accent.border} ${accent.bgSoft} ${accent.text}`}
                    >
                      {metric.attribution}
                    </span>
                  </div>
                  <p className="tabular-nums-mono text-[29px] sm:text-[31px] leading-none font-medium tracking-[-0.03em] text-ink mb-2">
                    {metric.value}
                    {metric.unit && (
                      <span className="text-[15px] font-normal text-ink-secondary ml-1">
                        {metric.unit}
                      </span>
                    )}
                  </p>
                  <p className="text-[14px] leading-snug font-medium text-ink mb-3">
                    {metric.label}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-hairline/80 mt-auto">
                  <p className="tabular-nums-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted mb-1">
                    {metric.period}
                  </p>
                  <p className="text-[12px] leading-relaxed text-ink-secondary">
                    {metric.note}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Methodological transparency note */}
        <aside
          aria-label="Nota metodológica"
          className="bg-surface border border-hairline p-5 sm:p-6 mb-16 flex flex-col sm:flex-row gap-4"
        >
          <div className="shrink-0 mt-0.5">
            <Info className="h-4.5 w-4.5 text-eng" strokeWidth={1.6} />
          </div>
          <div>
            <h3 className="tabular-nums-mono text-[11px] uppercase tracking-[0.12em] font-medium text-ink mb-2.5">
              {METHODOLOGY_NOTE.title}
            </h3>
            <ul className="space-y-1.5 text-[13px] leading-relaxed text-ink-secondary">
              {METHODOLOGY_NOTE.points.map((point, idx) => (
                <li key={idx} className="flex gap-2.5">
                  <span
                    className="tabular-nums-mono text-[11px] text-ink-muted mt-0.5 shrink-0"
                    aria-hidden="true"
                  >
                    0{idx + 1}.
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Institutional, academic & community connections grid */}
        <div className="mb-16">
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
            <h3 className="font-editorial text-[24px] font-medium text-ink">
              Conexões institucionais, acadêmicas e comunitárias
            </h3>
            <span className="tabular-nums-mono text-[11px] text-ink-muted">
              {CONNECTIONS.length} registros · sem vínculo oficial de comunicação
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-hairline bg-surface">
            {CONNECTIONS.map((conn) => {
              const highlighted = matchesVertente(
                conn.vertentes,
                activeVertente
              );
              return (
                <div
                  key={conn.id}
                  className={`p-5 border-r border-b border-hairline transition-opacity duration-200 ${
                    highlighted ? "opacity-100" : "opacity-40"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h4 className="font-editorial text-[19px] font-medium text-ink leading-tight">
                      {conn.name}
                    </h4>
                    <span
                      className={`tabular-nums-mono text-[9.5px] uppercase tracking-[0.08em] px-1.5 py-0.5 border shrink-0 ${AXIS_BADGE_STYLES[conn.axis]}`}
                    >
                      {conn.axis}
                    </span>
                  </div>
                  <p className="text-[12.5px] font-medium text-ink-secondary mb-1">
                    {conn.role}
                  </p>
                  <p className="tabular-nums-mono text-[10.5px] text-ink-muted mb-2">
                    {conn.period}
                  </p>
                  <p className="text-[13px] leading-relaxed text-ink-secondary">
                    {conn.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Filterable historical timeline / log */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h3 className="font-editorial text-[24px] font-medium text-ink">
                Registro histórico por ano e eixo
              </h3>
              <p className="text-[13.5px] text-ink-secondary mt-1">
                Filtre para separar realizações corporativas, acadêmicas e
                comunitárias.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filtrar linha do tempo por eixo"
              className="flex flex-wrap items-center gap-1.5"
            >
              {AXIS_FILTERS.map((axis) => {
                const active = selectedAxis === axis;
                return (
                  <button
                    key={axis}
                    type="button"
                    onClick={() => setSelectedAxis(axis)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 text-[12px] font-medium border transition-colors cursor-pointer rounded-[2px] ${
                      active
                        ? "border-ink bg-ink text-surface"
                        : "border-hairline bg-surface text-ink-secondary hover:border-ink/50 hover:text-ink"
                    }`}
                  >
                    {axis}
                  </button>
                );
              })}
            </div>
          </div>

          <ol className="bg-surface border border-hairline divide-y divide-hairline">
            {filteredTimeline.map((entry) => {
              const highlighted = matchesVertente(
                entry.vertentes,
                activeVertente
              );
              return (
                <li
                  key={entry.id}
                  className={`grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 px-5 sm:px-6 py-5 transition-opacity duration-200 ${
                    highlighted ? "opacity-100" : "opacity-40"
                  }`}
                >
                  <div className="md:col-span-2 flex md:flex-col items-baseline md:items-start justify-between gap-2">
                    <span className="tabular-nums-mono text-[15px] font-medium text-ink">
                      {entry.year}
                    </span>
                    <span className="tabular-nums-mono text-[10.5px] text-ink-muted">
                      {entry.period}
                    </span>
                  </div>
                  <div className="md:col-span-2 flex items-start">
                    <span
                      className={`tabular-nums-mono text-[10px] uppercase tracking-[0.08em] px-2 py-0.5 border ${AXIS_BADGE_STYLES[entry.axis]}`}
                    >
                      {entry.axis}
                    </span>
                  </div>
                  <div className="md:col-span-8">
                    <h4 className="font-editorial text-[19px] font-medium text-ink leading-snug">
                      {entry.title}
                    </h4>
                    <p className="tabular-nums-mono text-[11px] text-ink-muted mt-0.5 mb-2">
                      {entry.organization}
                    </p>
                    <p className="text-[13.5px] leading-relaxed text-ink-secondary">
                      {entry.summary}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
