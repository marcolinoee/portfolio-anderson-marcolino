export type Vertente = "todos" | "engenharia" | "gestao" | "dados";

export type AxisCategory = "Corporativo" | "Acadêmico" | "Comunitário";

export type ProjectCategory =
  | "Todos"
  | "Dados & BI"
  | "Engenharia & Confiabilidade"
  | "Gestão & Operações"
  | "Educação & Comunidade";

export interface VertenteOption {
  id: Vertente;
  label: string;
  shortLabel: string;
  description: string;
}

export interface RadialNode {
  id: "engenharia" | "dados" | "educacao";
  code: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  highlights: string[];
  vertente: Vertente;
  accent: "eng" | "data" | "edu";
  cx: number;
  cy: number;
  labelX: number;
  labelY: number;
  textAnchor: "start" | "middle" | "end";
}

export interface EducationItem {
  id: string;
  level: string;
  title: string;
  institution: string;
  period: string;
  status: string;
  detail?: string;
  vertentes: Exclude<Vertente, "todos">[];
}

export interface HighlightMetric {
  id: string;
  value: string;
  unit?: string;
  label: string;
  period: string;
  attribution: "Coletivo" | "Individual" | "Individual e Coletivo";
  note: string;
  accent: "eng" | "data" | "edu";
  vertentes: Exclude<Vertente, "todos">[];
}

export interface InstitutionalConnection {
  id: string;
  name: string;
  role: string;
  period: string;
  axis: AxisCategory;
  summary: string;
  vertentes: Exclude<Vertente, "todos">[];
}

export interface TimelineEntry {
  id: string;
  year: string;
  period: string;
  axis: AxisCategory;
  title: string;
  organization: string;
  summary: string;
  vertentes: Exclude<Vertente, "todos">[];
}

export interface TrajectoryItem {
  number: string;
  title: string;
  organization: string;
  period: string;
  axisLabel: string;
  accent: "eng" | "data" | "edu";
  summary: string;
  bullets: string[];
  vertentes: Exclude<Vertente, "todos">[];
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  year: string;
  category: Exclude<ProjectCategory, "Todos">;
  accent: "eng" | "data" | "edu";
  stack: string[];
  summary: string;
  context: string;
  architecture: string[];
  contribution: string;
  outcomes: string[];
  privacyNote: string;
  vertentes: Exclude<Vertente, "todos">[];
}

export interface CommunityInitiative {
  id: string;
  code: string;
  title: string;
  role: string;
  period: string;
  accent: "eng" | "data" | "edu";
  summary: string;
  highlights: string[];
  vertentes: Exclude<Vertente, "todos">[];
}

export interface MethodStep {
  number: string;
  title: string;
  summary: string;
  deliverable: string;
  accent: "eng" | "data" | "edu";
}

export interface ContactChannel {
  id: string;
  label: string;
  value: string;
  href: string;
  external: boolean;
  description: string;
}

export interface EngagementTrack {
  id: string;
  title: string;
  description: string;
}
