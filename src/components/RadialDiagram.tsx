"use client";

import { useState } from "react";
import { RADIAL_NODES, PROFILE } from "@/data/portfolio";
import { ACCENT_STYLES } from "@/lib/accent";
import type { RadialNode, Vertente } from "@/types/portfolio";

interface RadialDiagramProps {
  activeVertente: Vertente;
  onSelectVertente: (vertente: Vertente) => void;
}

export function RadialDiagram({
  activeVertente,
  onSelectVertente,
}: RadialDiagramProps) {
  const [selectedId, setSelectedId] = useState<RadialNode["id"]>("dados");

  const activeNode =
    RADIAL_NODES.find((node) => node.id === selectedId) ?? RADIAL_NODES[1];
  const accent = ACCENT_STYLES[activeNode.accent];

  const handleSelect = (node: RadialNode) => {
    setSelectedId(node.id);
    if (activeVertente === node.vertente) {
      onSelectVertente("todos");
    }
  };

  return (
    <div className="bg-surface border border-hairline p-5 sm:p-6 flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-hairline/80 pb-3">
        <span className="tabular-nums-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-muted whitespace-nowrap">
          Mapa de conexões
        </span>
        <span className="tabular-nums-mono text-[10.5px] text-ink-muted whitespace-nowrap">
          Interativo · clique nos eixos
        </span>
      </div>

      {/* Interactive SVG radial diagram */}
      <div className="relative mx-auto w-full max-w-[400px]">
        <svg
          viewBox="0 0 420 380"
          className="w-full h-auto overflow-visible"
          role="img"
          aria-label="Diagrama radial conectando Engenharia e Confiabilidade, Dados e Gestão e Educação e Comunidades ao núcleo Anderson Marcolino"
        >
          {/* Outer reference rings */}
          <circle
            cx="210"
            cy="210"
            r="146"
            fill="none"
            stroke="#DCD6CA"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
          <circle
            cx="210"
            cy="210"
            r="102"
            fill="none"
            stroke="#E5E0D5"
            strokeWidth="1"
          />

          {/* Connecting chords between outer nodes */}
          <polygon
            points="210,72 336,294 84,294"
            fill="none"
            stroke="#CFC8B9"
            strokeWidth="1"
            strokeLinejoin="round"
          />

          {/* Radial spokes from core to nodes */}
          {RADIAL_NODES.map((node) => {
            const isSelected = node.id === selectedId;
            const nodeAccent = ACCENT_STYLES[node.accent];
            return (
              <line
                key={`spoke-${node.id}`}
                x1="210"
                y1="210"
                x2={node.cx}
                y2={node.cy}
                stroke={isSelected ? nodeAccent.stroke : "#BFB7A7"}
                strokeWidth={isSelected ? 2.2 : 1.1}
                strokeDasharray={isSelected ? "none" : "4 4"}
                className="transition-all duration-300"
              />
            );
          })}

          {/* Cross-cutting data orbit ring around AM */}
          <circle
            cx="210"
            cy="210"
            r="56"
            fill="#F7F5F0"
            stroke="#BFB7A7"
            strokeWidth="1"
          />

          {/* Core AM button-like SVG group */}
          <g
            role="button"
            tabIndex={0}
            aria-label="Núcleo Anderson Marcolino — Gestão de dados como fio condutor transversal"
            onClick={() => onSelectVertente("todos")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelectVertente("todos");
              }
            }}
            className="cursor-pointer focus-visible:outline-none"
          >
            <circle
              cx="210"
              cy="210"
              r="42"
              fill="#141619"
              stroke={accent.stroke}
              strokeWidth="2.5"
              className="transition-all duration-300"
            />
            <text
              x="210"
              y="207"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#FDFCFA"
              style={{
                fontFamily: "var(--font-editorial)",
                fontSize: "24px",
                fontWeight: 500,
                letterSpacing: "0.06em",
              }}
            >
              {PROFILE.initials}
            </text>
            <text
              x="210"
              y="228"
              textAnchor="middle"
              fill="#DCD6CA"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "8px",
                letterSpacing: "0.14em",
              }}
            >
              NÚCLEO
            </text>
          </g>

          {/* 3 orbital interactive nodes */}
          {RADIAL_NODES.map((node) => {
            const isSelected = node.id === selectedId;
            const isLensMatch =
              activeVertente !== "todos" && activeVertente === node.vertente;
            const nodeAccent = ACCENT_STYLES[node.accent];

            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                aria-label={`${node.title}: ${node.subtitle}`}
                onClick={() => handleSelect(node)}
                onMouseEnter={() => setSelectedId(node.id)}
                onFocus={() => setSelectedId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelect(node);
                  }
                }}
                className="cursor-pointer outline-none"
              >
                {/* Halo */}
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r={isSelected || isLensMatch ? 30 : 24}
                  fill={isSelected ? nodeAccent.fill : "#FDFCFA"}
                  stroke={isSelected || isLensMatch ? nodeAccent.stroke : "#BFB7A7"}
                  strokeWidth={isSelected ? 2 : 1.2}
                  className="transition-all duration-200"
                />
                {/* Inner indicator dot */}
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r={isSelected ? 7 : 5}
                  fill={isSelected ? nodeAccent.stroke : "#5C636D"}
                  className="transition-all duration-200"
                />
                {/* Label */}
                <text
                  x={node.labelX}
                  y={node.labelY}
                  textAnchor={node.textAnchor}
                  fill={isSelected ? "#141619" : "#434952"}
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "12.5px",
                    fontWeight: isSelected ? 700 : 500,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {node.shortTitle}
                </text>
                <text
                  x={node.labelX}
                  y={node.labelY + 14}
                  textAnchor={node.textAnchor}
                  fill={isSelected ? nodeAccent.stroke : "#5C636D"}
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "9px",
                    letterSpacing: "0.1em",
                  }}
                >
                  {node.code}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Live caption panel */}
      <div
        aria-live="polite"
        className={`border-t border-hairline pt-4 animate-fade-in`}
        key={activeNode.id}
      >
        <div className="flex items-center justify-between gap-3 mb-2">
          <span
            className={`tabular-nums-mono text-[10.5px] uppercase tracking-[0.12em] font-medium ${accent.text}`}
          >
            {activeNode.code} · {activeNode.title}
          </span>
          <button
            type="button"
            onClick={() => onSelectVertente(activeNode.vertente)}
            className="tabular-nums-mono text-[10.5px] uppercase tracking-[0.06em] text-ink-secondary hover:text-ink underline underline-offset-4 cursor-pointer shrink-0"
          >
            Destacar eixo
          </button>
        </div>
        <p className="text-[13.5px] leading-relaxed text-ink-secondary mb-3">
          {activeNode.description}
        </p>
        <ul className="space-y-1">
          {activeNode.highlights.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 text-[12.5px] text-ink"
            >
              <span
                className={`h-1.5 w-1.5 rounded-full shrink-0 ${accent.dot}`}
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
