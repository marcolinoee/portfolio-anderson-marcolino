"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { ACCENT_STYLES } from "@/lib/accent";
import { RadialDiagram } from "./RadialDiagram";
import type { Vertente } from "@/types/portfolio";

interface HeroSectionProps {
  activeVertente: Vertente;
  onSelectVertente: (vertente: Vertente) => void;
}

export function HeroSection({
  activeVertente,
  onSelectVertente,
}: HeroSectionProps) {
  return (
    <section
      id="topo"
      className="relative pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28 border-b border-hairline"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial intro column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Three pillar markers (static editorial typography, no pulsing dot) */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-6">
              {PROFILE.heroPillars.map((pillar, idx) => (
                <span key={pillar.label} className="inline-flex items-center gap-2">
                  <span
                    className={`h-2 w-2 rounded-full ${ACCENT_STYLES[pillar.accent].dot}`}
                    aria-hidden="true"
                  />
                  <span className="tabular-nums-mono text-[11px] uppercase tracking-[0.12em] text-ink-secondary">
                    {pillar.label}
                  </span>
                  {idx < PROFILE.heroPillars.length - 1 && (
                    <span className="text-hairline-strong ml-2" aria-hidden="true">
                      /
                    </span>
                  )}
                </span>
              ))}
            </div>

            <h1 className="font-editorial text-[clamp(2.25rem,4.6vw,3.9rem)] leading-[1.08] tracking-[-0.025em] text-ink font-medium mb-6 text-balance">
              {PROFILE.heroHeadline}
            </h1>

            <p className="text-[16.5px] sm:text-[18px] leading-[1.65] text-ink-secondary max-w-[60ch] mb-6">
              {PROFILE.heroSubheadline}
            </p>

            {/* Author credentials line */}
            <p className="tabular-nums-mono text-[11.5px] leading-relaxed text-ink-muted border-l-2 border-hairline-strong pl-3.5 mb-9 max-w-[64ch]">
              {PROFILE.roleLine}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 mb-10">
              <a
                href="#projetos"
                className="inline-flex items-center gap-2 bg-ink text-surface px-6 py-3 text-[13.5px] font-medium tracking-[0.01em] hover:bg-eng transition-colors rounded-[2px]"
              >
                <span>Ver projetos e realizações</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </a>
              <a
                href="#trajetoria"
                className="inline-flex items-center gap-2 border border-ink/30 bg-surface text-ink px-6 py-3 text-[13.5px] font-medium tracking-[0.01em] hover:border-ink hover:bg-subtle transition-colors rounded-[2px]"
              >
                <span>Minha trajetória</span>
              </a>
            </div>

            {/* Quiet editorial index metadata + scroll cue */}
            <div className="w-full pt-5 border-t border-hairline flex flex-wrap items-center justify-between gap-4 text-[12px] text-ink-muted">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 tabular-nums-mono text-[11px]">
                <span>{PROFILE.location}</span>
                <span className="hidden sm:inline" aria-hidden="true">
                  ·
                </span>
                <span>Revisão {PROFILE.lastUpdated}</span>
              </div>
              <a
                href="#sobre"
                className="inline-flex items-center gap-1.5 tabular-nums-mono text-[11px] uppercase tracking-[0.1em] text-ink-secondary hover:text-ink transition-colors"
              >
                <span>Rolar</span>
                <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Interactive Radial Diagram column */}
          <div className="lg:col-span-5">
            <RadialDiagram
              activeVertente={activeVertente}
              onSelectVertente={onSelectVertente}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
