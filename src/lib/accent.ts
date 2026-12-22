import type { Vertente } from "@/types/portfolio";

export type AccentKey = "eng" | "data" | "edu";

export const ACCENT_STYLES: Record<
  AccentKey,
  {
    text: string;
    bgSoft: string;
    border: string;
    dot: string;
    stroke: string;
    fill: string;
  }
> = {
  eng: {
    text: "text-eng",
    bgSoft: "bg-eng-soft",
    border: "border-eng/25",
    dot: "bg-eng",
    stroke: "#1B3A5C",
    fill: "#EBF0F5",
  },
  data: {
    text: "text-data",
    bgSoft: "bg-data-soft",
    border: "border-data/25",
    dot: "bg-data",
    stroke: "#9A4A2E",
    fill: "#F7ECE8",
  },
  edu: {
    text: "text-edu",
    bgSoft: "bg-edu-soft",
    border: "border-edu/25",
    dot: "bg-edu",
    stroke: "#25594A",
    fill: "#EAF2EF",
  },
};

export function matchesVertente(
  items: Exclude<Vertente, "todos">[],
  active: Vertente
): boolean {
  if (active === "todos") return true;
  return items.includes(active);
}
