import type {
  CommunityInitiative,
  ContactChannel,
  EducationItem,
  EngagementTrack,
  HighlightMetric,
  InstitutionalConnection,
  MethodStep,
  ProjectCategory,
  ProjectItem,
  RadialNode,
  TimelineEntry,
  TrajectoryItem,
  VertenteOption,
} from "@/types/portfolio";

export const PROFILE = {
  name: "Anderson Marcolino",
  initials: "AM",
  roleLine:
    "Engenheiro Eletricista (CREA-PE 1817074296) · Administrador · Mestre · Doutorando em Engenharia de Sistemas · Professor Universitário",
  crea: "CREA-PE 1817074296",
  location: "Recife / Região Metropolitana, PE — Brasil",
  email: "marcolinoee@yahoo.com.br",
  linkedin: "https://linkedin.com/in/andersonmarcolino",
  linkedinLabel: "linkedin.com/in/andersonmarcolino",
  github: "https://github.com/marcolinoee",
  githubLabel: "github.com/marcolinoee",
  lattes: "https://lattes.cnpq.br/9878162856787484",
  lattesLabel: "lattes.cnpq.br/9878162856787484",
  orcid: "https://orcid.org/0000-0001-5851-4969",
  orcidLabel: "0000-0001-5851-4969",
  lastUpdated: "2026.12",
  heroPillars: [
    { label: "Engenharia", accent: "eng" as const },
    { label: "Dados & Gestão", accent: "data" as const },
    { label: "Educação & Comunidades", accent: "edu" as const },
  ],
  heroHeadline:
    "Rigor de engenharia, inteligência de dados e formação de pessoas em contextos reais.",
  heroSubheadline:
    "Entre operações industriais de missão crítica, consultoria analítica, docência universitária e comunidades técnicas, atuo construindo pontes confiáveis entre diagnóstico técnico, decisão gerencial e autonomia coletiva.",
  aboutLead:
    "A prática profissional que sustenta este portfólio nasceu na interseção entre três mundos raramente isolados: sistemas elétricos que exigem precisão normativa, gestão orientada por evidências e educação como alavanca de autonomia.",
  aboutParagraphs: [
    "Graduado em Engenharia Elétrica pela UFPE e em Administração pela FAFIRE, construí minha atuação combinando chão de operação industrial, governança de contratos e modelagem analítica. Essa base me permitiu enxergar falhas técnicas, custos operacionais e comportamento de equipes dentro do mesmo sistema.",
    "Com especialização em Gestão de Projetos, Mestrado em Gestão do Desenvolvimento Local Sustentável (UPE), pós-graduação em Business Intelligence, Analytics e Big Data (UNIFAFIRE) e ingresso no Doutorado em Engenharia de Sistemas (UPE), mantenho a gestão de dados como fio condutor transversal de cada entrega.",
    "No ensino superior, na pesquisa aplicada e em comunidades como o GDG Recife e o Engenheiros Sem Fronteiras – Núcleo Recife, traduzo problemas complexos em trilhas práticas, arquiteturas reprodutíveis e documentação clara.",
  ],
  editorialQuote:
    "Dados sem contexto viram ruído; técnica sem gente não se sustenta. A função da engenharia, da gestão e da educação é transformar evidência em autonomia real para quem opera, decide e constrói.",
  quoteAttribution: "Anderson Marcolino — Perspectiva autoral sobre método, dados e docência",
};

export const NAV_LINKS = [
  { href: "#sobre", label: "Sobre" },
  { href: "#alcance", label: "Alcance" },
  { href: "#trajetoria", label: "Trajetória" },
  { href: "#projetos", label: "Projetos" },
  { href: "#voluntariado", label: "Voluntariado" },
  { href: "#como-atuo", label: "Como atuo" },
  { href: "#contato", label: "Contato" },
];

export const VERTENTE_OPTIONS: VertenteOption[] = [
  {
    id: "todos",
    label: "Visão Geral",
    shortLabel: "Geral",
    description: "Leitura integrada dos três eixos transversais.",
  },
  {
    id: "engenharia",
    label: "Engenharia",
    shortLabel: "Engenharia",
    description: "Destaque para confiabilidade elétrica, NR-10 e operação crítica.",
  },
  {
    id: "gestao",
    label: "Gestão",
    shortLabel: "Gestão",
    description: "Destaque para governança, OPEX/CAPEX, contratos e pessoas.",
  },
  {
    id: "dados",
    label: "Tecnologia & Dados",
    shortLabel: "Dados",
    description: "Destaque para ETL, BI, analytics, saneamento de bases e docência tech.",
  },
];

export const RADIAL_NODES: RadialNode[] = [
  {
    id: "engenharia",
    code: "EIXO I",
    title: "Engenharia & Confiabilidade",
    shortTitle: "Engenharia",
    subtitle: "Sistemas de potência, NR-10 e ativos críticos",
    description:
      "Atuação em instalações elétricas, termografia, análise de falhas (MTBF/MTTR), laudos técnicos, prontuários e conformidade normativa em ambientes industriais e de infraestrutura.",
    highlights: [
      "Confiabilidade elétrica e obsolescência",
      "Laudos técnicos e prontuário de instalações",
      "Treinamentos NR-10 e cultura de zero acidentes",
    ],
    vertente: "engenharia",
    accent: "eng",
    cx: 210,
    cy: 72,
    labelX: 210,
    labelY: 32,
    textAnchor: "middle",
  },
  {
    id: "dados",
    code: "EIXO II",
    title: "Dados & Gestão",
    shortTitle: "Dados & Gestão",
    subtitle: "Fio condutor entre operação e decisão",
    description:
      "Saneamento e auditoria de bases, pipelines ETL em Python/SQL, dashboards executivos em Power BI e Streamlit, governança de contratos e eficiência financeira (CAPEX/OPEX).",
    highlights: [
      "Pipelines ETL e governança de dados",
      "Eficiência OPEX e gestão de contratos",
      "BI executivo e suporte à tomada de decisão",
    ],
    vertente: "dados",
    accent: "data",
    cx: 336,
    cy: 294,
    labelX: 336,
    labelY: 344,
    textAnchor: "middle",
  },
  {
    id: "educacao",
    code: "EIXO III",
    title: "Educação & Comunidades",
    shortTitle: "Educação",
    subtitle: "Docência, NDE, pesquisa e ecossistema",
    description:
      "Ensino superior em engenharia, administração e computação, participação em NDE, projetos de extensão aplicada e articulação comunitária no GDG Recife e ESF-Recife.",
    highlights: [
      "Docência superior, NDE e orientações",
      "Organização no GDG Recife",
      "Extensão: Clean Energy e IdeaHub",
    ],
    vertente: "gestao",
    accent: "edu",
    cx: 84,
    cy: 294,
    labelX: 84,
    labelY: 344,
    textAnchor: "middle",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "doutorado-upe",
    level: "Doutorado",
    title: "Doutorado em Engenharia de Sistemas",
    institution: "UPE — Universidade de Pernambuco",
    period: "2026–presente",
    status: "Em andamento",
    detail:
      "Pesquisa aplicada na interface entre modelagem sistêmica, confiabilidade e suporte analítico à decisão.",
    vertentes: ["engenharia", "dados"],
  },
  {
    id: "pos-bi-unifafire",
    level: "Pós-graduação Lato Sensu",
    title: "Business Intelligence, Analytics e Big Data",
    institution: "UNIFAFIRE — Centro Universitário Frassinetti do Recife",
    period: "2025–2026",
    status: "Em curso / conclusão",
    detail:
      "Aplicação de arquitetura analítica, modelagem dimensional, visualização executiva e governança de dados para negócios.",
    vertentes: ["dados", "gestao"],
  },
  {
    id: "mestrado-upe",
    level: "Mestrado",
    title: "Mestrado em Gestão do Desenvolvimento Local Sustentável",
    institution: "UPE — Universidade de Pernambuco (FCAP/UPE)",
    period: "2018–2020",
    status: "Concluído",
    detail:
      "Dissertação: “Energia Solar no Contexto do Empreendedorismo Sustentável”.",
    vertentes: ["engenharia", "gestao"],
  },
  {
    id: "grad-adm-fafire",
    level: "Graduação",
    title: "Administração de Empresas",
    institution: "FAFIRE — Faculdade Frassinetti do Recife",
    period: "2017–2019",
    status: "Concluído",
    detail:
      "Base estruturada em estratégia, finanças, controladoria, operações e comportamento organizacional.",
    vertentes: ["gestao"],
  },
  {
    id: "mba-projetos-fafire",
    level: "MBA / Especialização",
    title: "Gestão de Projetos",
    institution: "FAFIRE — Faculdade Frassinetti do Recife",
    period: "2015–2016",
    status: "Concluído",
    detail:
      "Planejamento de escopo, cronograma, custos, riscos e governança aplicada a projetos multidisciplinares.",
    vertentes: ["gestao", "engenharia"],
  },
  {
    id: "grad-eng-ufpe",
    level: "Graduação",
    title: "Engenharia Elétrica",
    institution: "UFPE — Universidade Federal de Pernambuco",
    period: "2004–2013",
    status: "Concluído",
    detail:
      "Ênfase em eletrotécnica e sistemas elétricos de potência; base analítica, física e normativa da carreira.",
    vertentes: ["engenharia"],
  },
];

export const HIGHLIGHT_METRICS: HighlightMetric[] = [
  {
    id: "opex",
    value: "+20%",
    label: "Eficiência financeira (OPEX) em contrato industrial de missão crítica",
    period: "Recorte operacional consolidado",
    attribution: "Coletivo",
    note: "Resultado alcançado em atuação conjunta com equipes de operação, manutenção e gestão contratual sob governança de indicadores.",
    accent: "data",
    vertentes: ["gestao", "engenharia"],
  },
  {
    id: "turnover",
    value: "19% → 8%",
    label: "Redução de turnover com 0 acidentes registráveis no recorte reportado",
    period: "Ciclo de gestão operacional",
    attribution: "Coletivo",
    note: "Evolução associada a liderança próxima, clareza de processos, capacitação técnica contínua e reforço de cultura de segurança.",
    accent: "eng",
    vertentes: ["gestao", "engenharia"],
  },
  {
    id: "consultoria",
    value: "2017–",
    unit: "presente",
    label: "Atuação contínua em consultoria analítica, engenharia elétrica e NR-10",
    period: "Master Management & autônomo",
    attribution: "Individual e Coletivo",
    note: "Projetos de prontuário elétrico, dashboards de manutenção, laudos técnicos e treinamentos normativos para múltiplas indústrias.",
    accent: "data",
    vertentes: ["dados", "engenharia"],
  },
  {
    id: "docencia",
    value: "2019–",
    unit: "presente",
    label: "Docência no ensino superior, NDE, orientações e pesquisa aplicada",
    period: "Graduação, pós-graduação e extensão",
    attribution: "Individual",
    note: "Disciplinas em engenharia, administração e computação, 10+ bancas de TCC registradas no Lattes e atuação em Núcleo Docente Estruturante.",
    accent: "edu",
    vertentes: ["dados", "gestao", "engenharia"],
  },
];

export const METHODOLOGY_NOTE = {
  title: "Nota metodológica e transparência de escopo",
  points: [
    "Os indicadores operacionais (+20% de eficiência OPEX, turnover de 19% para 8% e 0 acidentes registráveis) refletem recortes temporais consolidados de gestão em contratos industriais de missão crítica e representam conquistas coletivas de equipe, nunca atribuídas de forma isolada.",
    "Valores técnicos, índices e métricas utilizam ponto (.) como separador decimal e ausência de separador de milhares quando aplicável.",
    "Este site é um portfólio pessoal independente. Menções a empresas, universidades, núcleos e comunidades contextualizam trajetória e colaborações, não configurando comunicação oficial ou endosso institucional.",
  ],
};

export const CONNECTIONS: InstitutionalConnection[] = [
  {
    id: "unifg",
    name: "UniFG",
    role: "Professor em tempo integral e membro do NDE",
    period: "2019–presente",
    axis: "Acadêmico",
    summary:
      "Docência em Engenharia Elétrica, Produção, Administração e Ciência da Computação; NDE e extensão aplicada.",
    vertentes: ["engenharia", "gestao", "dados"],
  },
  {
    id: "unifafire",
    name: "UNIFAFIRE / FAFIRE",
    role: "Professor visitante (pós) e pós-graduando em BI",
    period: "2019–presente",
    axis: "Acadêmico",
    summary:
      "Metodologia da pesquisa, empreendedorismo social e formação em Business Intelligence, Analytics e Big Data.",
    vertentes: ["dados", "gestao"],
  },
  {
    id: "upe",
    name: "UPE",
    role: "Mestre (GDLS) e Doutorando em Engenharia de Sistemas",
    period: "2018–presente",
    axis: "Acadêmico",
    summary:
      "Pesquisa sobre energia solar sustentável e doutorado focado em modelagem e engenharia de sistemas.",
    vertentes: ["engenharia", "dados"],
  },
  {
    id: "unit-universo",
    name: "UNIT & UNIVERSO",
    role: "Atuação docente em ensino superior",
    period: "Trajetória docente",
    axis: "Acadêmico",
    summary:
      "Contribuição formativa em disciplinas técnicas, quantitativas e de gestão para turmas de graduação.",
    vertentes: ["engenharia", "gestao"],
  },
  {
    id: "master-management",
    name: "Master Management",
    role: "Fundador e consultor de dados e engenharia",
    period: "2017–presente",
    axis: "Corporativo",
    summary:
      "Consultoria em modelagem analítica, BI, prontuários elétricos, laudos técnicos e treinamentos NR-10.",
    vertentes: ["dados", "engenharia", "gestao"],
  },
  {
    id: "sigma-alpek",
    name: "Sigma / Alpek Polyester",
    role: "Operações industriais e governança de contratos",
    period: "Atuação industrial",
    axis: "Corporativo",
    summary:
      "Gestão de rotina crítica, eficiência financeira (OPEX), estabilidade de equipes e segurança operacional.",
    vertentes: ["gestao", "engenharia"],
  },
  {
    id: "celpe",
    name: "CELPE",
    role: "Base operacional em engenharia elétrica",
    period: "2010–2012",
    axis: "Corporativo",
    summary:
      "Leitura e interpretação de projetos elétricos, análise de banco de dados e auditoria de projetos externos.",
    vertentes: ["engenharia", "dados"],
  },
  {
    id: "gdg-recife",
    name: "GDG Recife",
    role: "Organização e articulação comunitária",
    period: "Comunidade",
    axis: "Comunitário",
    summary:
      "Promoção de encontros técnicos, difusão de tecnologia e aproximação entre academia e mercado local.",
    vertentes: ["dados", "gestao"],
  },
  {
    id: "esf-recife",
    name: "ESF – Núcleo Recife",
    role: "Membro fundador, ex-diretor-presidente e orientador",
    period: "2017–2020+",
    axis: "Comunitário",
    summary:
      "Engenheiros Sem Fronteiras: engenharia cívica, projetos alinhados aos ODS e formação cidadã.",
    vertentes: ["engenharia", "gestao"],
  },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: "t-2026-doutorado",
    year: "2026",
    period: "2026–presente",
    axis: "Acadêmico",
    title: "Ingresso no Doutorado em Engenharia de Sistemas",
    organization: "UPE — Universidade de Pernambuco",
    summary:
      "Aprofundamento científico em engenharia de sistemas, confiabilidade e métodos analíticos aplicados.",
    vertentes: ["engenharia", "dados"],
  },
  {
    id: "t-2025-bi",
    year: "2025",
    period: "2025–2026",
    axis: "Acadêmico",
    title: "Pós-graduação em BI, Analytics e Big Data e atuação no NDE",
    organization: "UNIFAFIRE & UniFG",
    summary:
      "Consolidação em engenharia de dados e analytics aliada à dedicação integral docente, NDE e coordenação do projeto de extensão IdeaHub.",
    vertentes: ["dados", "gestao"],
  },
  {
    id: "t-2025-consultoria",
    year: "2025",
    period: "2025",
    axis: "Corporativo",
    title: "Prontuário digital de instalações elétricas e dashboards de manutenção",
    organization: "Master Management",
    summary:
      "Estruturação de banco de dados técnico, painéis gerenciais de manutenção e laudo técnico de infraestrutura de redes.",
    vertentes: ["dados", "engenharia"],
  },
  {
    id: "t-2023-operacoes",
    year: "2021–2024",
    period: "Ciclo industrial",
    axis: "Corporativo",
    title: "Governança de operações críticas e eficiência OPEX",
    organization: "Ambiente industrial (Sigma / Alpek Polyester)",
    summary:
      "Atuação coletiva que entregou +20% de eficiência financeira em OPEX, redução de turnover de 19% para 8% e 0 acidentes registráveis no recorte.",
    vertentes: ["gestao", "engenharia"],
  },
  {
    id: "t-2020-clean-energy",
    year: "2020",
    period: "2020–presente",
    axis: "Comunitário",
    title: "Projeto de extensão Clean Energy (micro-GD / SIGFIs)",
    organization: "Extensão universitária e impacto social",
    summary:
      "Estudos e projetos de microgeração distribuída para comunidades em áreas remotas e instituições com foco em energia limpa.",
    vertentes: ["engenharia", "gestao"],
  },
  {
    id: "t-2020-mestrado",
    year: "2020",
    period: "2018–2020",
    axis: "Acadêmico",
    title: "Conclusão do Mestrado em Desenvolvimento Local Sustentável",
    organization: "UPE — FCAP/UPE",
    summary:
      "Defesa da dissertação “Energia Solar no Contexto do Empreendedorismo Sustentável” e publicações em eventos e periódicos.",
    vertentes: ["engenharia", "gestao"],
  },
  {
    id: "t-2019-docencia",
    year: "2019",
    period: "2019–presente",
    axis: "Acadêmico",
    title: "Início da docência superior e conclusão de Administração",
    organization: "UniFG & FAFIRE",
    summary:
      "Docência em engenharia e pós-graduação, participação em 10 bancas de TCC em Engenharia Mecânica e de Produção no primeiro ciclo.",
    vertentes: ["engenharia", "gestao", "dados"],
  },
  {
    id: "t-2017-esf",
    year: "2017",
    period: "2017–2020",
    axis: "Comunitário",
    title: "Fundação e direção do Núcleo Recife do ESF",
    organization: "Engenheiros Sem Fronteiras – Núcleo Recife",
    summary:
      "Atuação como membro fundador, diretor-presidente (2017–2019) e orientador acadêmico (2019–2020) em ações de engenharia cívica e ODS.",
    vertentes: ["gestao", "engenharia"],
  },
  {
    id: "t-2017-consultoria",
    year: "2017",
    period: "2017–presente",
    axis: "Corporativo",
    title: "Estruturação da consultoria técnica e treinamentos NR-10",
    organization: "Master Management & atuação independente",
    summary:
      "Atendimento a plantas industriais e operações corporativas (entre elas Gerdau, Amcor, Tigre, Ferreira Costa, Seara/JBS, CBTU e Globo).",
    vertentes: ["engenharia", "dados"],
  },
  {
    id: "t-2010-celpe",
    year: "2010",
    period: "2010–2012",
    axis: "Corporativo",
    title: "Base operacional em distribuição de energia e análise de dados",
    organization: "CELPE — Companhia Energética de Pernambuco",
    summary:
      "Estágio em engenharia elétrica com leitura de projetos, plotagem técnica, auditoria de projetos externos e análise de banco de dados.",
    vertentes: ["engenharia", "dados"],
  },
];

export const TRAJECTORY_ITEMS: TrajectoryItem[] = [
  {
    number: "01",
    title: "Consultoria de Dados, Modelagem Analítica e Engenharia",
    organization: "Master Management Soluções Empresariais",
    period: "2017–presente",
    axisLabel: "Corporativo & Dados",
    accent: "data",
    summary:
      "Desenvolvimento de soluções sob medida unindo saneamento de bases, BI executivo, prontuários elétricos digitais, laudos técnicos e capacitação normativa.",
    bullets: [
      "Pipelines ETL em Python/SQL e painéis em Power BI e Streamlit para manutenção e gestão.",
      "Banco de dados estruturado para prontuário de instalações elétricas e conformidade.",
      "Treinamentos técnicos de NR-10 e inspeções para empresas industriais e de serviços.",
    ],
    vertentes: ["dados", "engenharia"],
  },
  {
    number: "02",
    title: "Operações Industriais e Governança de Contratos",
    organization: "Sigma / Alpek Polyester",
    period: "Ciclo industrial",
    axisLabel: "Operações & Gestão",
    accent: "eng",
    summary:
      "Atuação em ambiente industrial de missão crítica com foco em estabilidade operacional, gestão de equipes técnicas, indicadores financeiros e segurança do trabalho.",
    bullets: [
      "Governança de rotina CAPEX/OPEX com ganho coletivo de +20% em eficiência financeira.",
      "Redução de turnover operacional de 19% para 8% via capacitação e liderança próxima.",
      "Manutenção de 0 acidentes registráveis no recorte operacional reportado.",
    ],
    vertentes: ["gestao", "engenharia"],
  },
  {
    number: "03",
    title: "Docência Superior, NDE e Pesquisa Aplicada",
    organization: "UniFG, UNIT, UNIVERSO, UNIFAFIRE e UPE",
    period: "2019–presente",
    axisLabel: "Acadêmico & Pesquisa",
    accent: "edu",
    summary:
      "Construção de currículos, ensino em graduação e pós-graduação, orientação científica e participação ativa em colegiados e Núcleo Docente Estruturante.",
    bullets: [
      "Disciplinas em sistemas de potência, proteção, eletrônica, gestão de operações, custos e decisão.",
      "Atuação em NDE (Engenharia Elétrica e Mecânica) e projetos de extensão (Clean Energy e IdeaHub).",
      "Pesquisa de doutorado (UPE) e artigos sobre inovação, gestão de projetos e sustentabilidade.",
    ],
    vertentes: ["engenharia", "gestao", "dados"],
  },
  {
    number: "04",
    title: "Infraestrutura e Bases Operacionais de Energia",
    organization: "CELPE — Histórico de base",
    period: "2010–2012",
    axisLabel: "Infraestrutura",
    accent: "eng",
    summary:
      "Formação prática inicial em concessionária de energia elétrica, conectando engenharia de distribuição, conformidade documental e análise de bancos de dados.",
    bullets: [
      "Leitura, interpretação e plotagem de projetos elétricos de infraestrutura.",
      "Auditoria técnica de projetos externos frente aos padrões da concessionária.",
      "Primeiro contato estruturado com saneamento e análise de bancos de dados técnicos.",
    ],
    vertentes: ["engenharia", "dados"],
  },
  {
    number: "05",
    title: "Voluntariado, Liderança Comunitária e Impacto Social",
    organization: "GDG Recife & Engenheiros Sem Fronteiras – Núcleo Recife",
    period: "2017–presente",
    axisLabel: "Ecossistema & Impacto",
    accent: "edu",
    summary:
      "Engajamento voluntário contínuo voltado à educação tecnológica, engenharia cívica, inclusão e conexão entre universidade, mercado e sociedade civil.",
    bullets: [
      "Organização e articulação de encontros técnicos e trocas comunitárias no GDG Recife.",
      "Membro fundador, diretor-presidente (2017–2019) e orientador acadêmico no ESF-Recife.",
      "Mentoria de carreira, bancas acadêmicas e disseminação aberta de boas práticas.",
    ],
    vertentes: ["dados", "gestao"],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Todos",
  "Dados & BI",
  "Engenharia & Confiabilidade",
  "Gestão & Operações",
  "Educação & Comunidade",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "pipelines-etl-dashboards",
    code: "PRJ-01",
    title: "Pipelines ETL Automatizados e Dashboards Executivos",
    subtitle: "Saneamento, auditoria de bases e suporte à decisão em Python/SQL e BI",
    year: "2024–2026",
    category: "Dados & BI",
    accent: "data",
    stack: ["Python", "SQL", "Power BI", "Streamlit", "DAX", "Qualidade de Dados"],
    summary:
      "Fluxos reprodutíveis para extração, tratamento, auditoria de inconsistências e visualização executiva de indicadores operacionais e gerenciais.",
    context:
      "Organizações operacionais e de serviços frequentemente concentram registros críticos em planilhas dispersas e sistemas legados sem padronização, dificultando fechamento confiável de indicadores e priorização rápida.",
    architecture: [
      "Ingestão automatizada de fontes heterogêneas com validação de schema e regras de negócio em Python.",
      "Camada de saneamento e auditoria registrando duplicidades, lacunas temporais e outliers antes do carregamento.",
      "Modelagem analítica em SQL orientada a métricas comparáveis ao longo do tempo.",
      "Entrega em painéis executivos (Power BI / Streamlit) com recorte temporal claro e filtros por unidade/ativo.",
    ],
    contribution:
      "Definição do dicionário de dados, arquitetura do pipeline, codificação das rotinas de limpeza e auditoria, modelagem de indicadores e capacitação dos times para operação autônoma.",
    outcomes: [
      "Redução expressiva do esforço manual em consolidação periódica de relatórios.",
      "Maior rastreabilidade das alterações de base e confiabilidade nas reuniões de resultado.",
      "Base documental padronizada pronta para evoluir para análises preditivas.",
    ],
    privacyNote:
      "Arquitetura e aprendizados descritos de forma genérica e anonimizada, sem exposição de bases, credenciais ou métricas confidenciais de terceiros.",
    vertentes: ["dados", "gestao"],
  },
  {
    id: "prontuario-eletrico-manutencao",
    code: "PRJ-02",
    title: "Banco de Dados para Prontuário Elétrico e Dashboards de Manutenção",
    subtitle: "Digitalização de documentação normativa e acompanhamento de ativos críticos",
    year: "2025",
    category: "Dados & BI",
    accent: "data",
    stack: ["Modelagem Relacional", "SQL", "Power BI", "NR-10", "Governança Técnica"],
    summary:
      "Estruturação de banco de dados centralizado para prontuário de instalações elétricas integrado a painéis de acompanhamento de manutenção.",
    context:
      "A documentação exigida por normas de segurança elétrica (como NR-10) e o histórico de intervenções de manutenção costumavam permanecer fragmentados em arquivos estáticos, prejudicando auditorias e planejamento.",
    architecture: [
      "Estruturação taxonômica de ativos, quadros, circuitos, laudos e inspeções periódicas.",
      "Relacionamento lógico entre histórico de falhas, ordens de serviço e requisitos documentais.",
      "Painéis gerenciais destacando vencimentos de inspeção, pendências normativas e distribuição de criticidade.",
      "Protocolo de atualização contínua compatível com a rotina de campo.",
    ],
    contribution:
      "Concepção técnica da modelagem em parceria com engenharia mecânica/manutenção, estruturação dos indicadores e validação da aderência normativa do prontuário.",
    outcomes: [
      "Visibilidade unificada de conformidade documental e status de manutenção por ativo.",
      "Apoio direto a auditorias internas e externas sem retrabalho emergencial.",
      "Registro técnico formalizado na produção de consultoria (Lattes 2025).",
    ],
    privacyNote:
      "Escopo apresentado sem identificação de planta, ativos específicos ou dados proprietários do contratante.",
    vertentes: ["dados", "engenharia"],
  },
  {
    id: "confiabilidade-eletrica-nr10",
    code: "PRJ-03",
    title: "Confiabilidade Elétrica, Predição e Conformidade Normativa",
    subtitle: "Termografia, análise de falhas (MTBF/MTTR), obsolescência e NR-10",
    year: "2017–2025",
    category: "Engenharia & Confiabilidade",
    accent: "eng",
    stack: ["Termografia", "MTBF / MTTR", "NR-10", "Laudos Técnicos", "Sistemas de Potência"],
    summary:
      "Programa integrado de diagnóstico de instalações elétricas, priorização de risco por obsolescência e capacitação técnica em segurança elétrica.",
    context:
      "Sistemas elétricos industriais e prediais sob operação contínua acumulam pontos quentes, componentes obsoletos e lacunas de procedimento que elevam o risco de paradas não programadas e incidentes.",
    architecture: [
      "Inspeções técnicas e termográficas com classificação de severidade e criticidade do ativo.",
      "Cálculo e leitura de indicadores de confiabilidade (MTBF, MTTR e recorrência de modos de falha).",
      "Mapeamento de obsolescência de componentes para planejar substituição escalonada.",
      "Capacitação prática de equipes em NR-10 e emissão de laudos técnicos de baixa tensão e infraestrutura de redes.",
    ],
    contribution:
      "Execução e coordenação técnica de inspeções, análise normativa, elaboração de laudos (com responsabilidade técnica CREA-PE 1817074296) e condução de treinamentos presenciais.",
    outcomes: [
      "Priorização objetiva de intervenções preventivas antes da falha catastrófica.",
      "Aumento da consciência de risco e aderência a procedimentos de bloqueio e segurança.",
      "Histórico de atendimentos técnicos em diversos setores industriais e de infraestrutura.",
    ],
    privacyNote:
      "Sem divulgação de imagens termográficas, diagramas unifilares ou relatórios internos de clientes.",
    vertentes: ["engenharia"],
  },
  {
    id: "governanca-operacional-opex",
    code: "PRJ-04",
    title: "Governança Operacional, CAPEX/OPEX e Segurança em Ambiente Crítico",
    subtitle: "Gestão orientada por rotina, pessoas e disciplina orçamentária",
    year: "2021–2024",
    category: "Gestão & Operações",
    accent: "eng",
    stack: ["CAPEX / OPEX", "KPIs Operacionais", "Gestão de Contratos", "Liderança", "SSMA"],
    summary:
      "Estruturação de ritos de gestão, controle orçamentário e desenvolvimento de equipes técnicas em contrato industrial de missão crítica.",
    context:
      "Contratos de operação e manutenção industrial exigem equilíbrio simultâneo entre disponibilidade de ativos, controle rigoroso de custos (OPEX/CAPEX), retenção de profissionais qualificados e segurança inegociável.",
    architecture: [
      "Ritos periódicos de acompanhamento de desvios de custo, produtividade e backlog crítico.",
      "Desdobramento transparente de metas operacionais para lideranças e equipes de campo.",
      "Plano de estabilização de equipe com clareza de escopo, feedback contínuo e reciclagem técnica.",
      "Integração da agenda de segurança (SSMA) à tomada de decisão diária da operação.",
    ],
    contribution:
      "Atuação em gestão operacional e governança contratual, conectando leitura financeira, liderança de pessoas e exigências técnicas de confiabilidade.",
    outcomes: [
      "Eficiência financeira coletiva de +20% em OPEX no recorte consolidado.",
      "Redução de turnover operacional de 19% para 8% no ciclo acompanhado.",
      "Zero acidentes registráveis no período reportado.",
    ],
    privacyNote:
      "Métricas consolidadas e atribuídas explicitamente à construção coletiva da equipe; sem exposição de valores contratuais absolutos ou P&L.",
    vertentes: ["gestao", "engenharia"],
  },
  {
    id: "curriculos-trilhas-praticas",
    code: "PRJ-05",
    title: "Currículos, NDE e Trilhas Práticas de Computação, Matemática e BI",
    subtitle: "Desenho pedagógico alinhado a problemas reais de engenharia e dados",
    year: "2019–presente",
    category: "Educação & Comunidade",
    accent: "edu",
    stack: ["NDE", "Algoritmos", "Estruturas de Dados", "Matemática Computacional", "BI"],
    summary:
      "Elaboração e atualização de ementas, trilhas práticas e projetos integradores articulando fundamentos quantitativos e aplicação profissional.",
    context:
      "A formação superior em engenharia, administração e computação enfrenta o desafio de aproximar rigor conceitual — algoritmos, estruturas de dados, matemática e estatística — da resolução de problemas reais de mercado.",
    architecture: [
      "Diagnóstico de competências e aderência às diretrizes curriculares no âmbito do NDE.",
      "Sequenciamento modular de conteúdos combinando base matemática, código e tomada de decisão.",
      "Atividades práticas orientadas a dados reais e projetos interdisciplinares.",
      "Rubricas objetivas de avaliação com foco em autonomia argumentativa e técnica.",
    ],
    contribution:
      "Atuação como docente titular e visitante, membro de NDE (Engenharia Elétrica e Mecânica), orientador de pós-graduação e avaliador em bancas de conclusão de curso.",
    outcomes: [
      "Formação continuada de estudantes com visão sistêmica entre técnica, gestão e ética.",
      "Mais de 10 bancas de TCC documentadas no Currículo Lattes já no primeiro ciclo docente.",
      "Integração consistente entre sala de aula, extensão e comunidades técnicas locais.",
    ],
    privacyNote:
      "Sem publicação de listas de alunos, avaliações individuais ou documentos internos de instituições de ensino.",
    vertentes: ["dados", "gestao"],
  },
  {
    id: "extensao-clean-energy-ideahub",
    code: "PRJ-06",
    title: "Extensão Aplicada: Clean Energy & IdeaHub",
    subtitle: "Microgeração distribuída (SIGFIs) e repositório colaborativo de desafios locais",
    year: "2020–presente",
    category: "Educação & Comunidade",
    accent: "edu",
    stack: ["Micro-GD / SIGFIs", "Energia Solar", "Metodologias Ágeis", "Extensão", "ODS"],
    summary:
      "Dois programas contínuos de extensão universitária voltados a energia limpa para comunidades e desenvolvimento colaborativo de soluções digitais.",
    context:
      "Comunidades afastadas, associações e organizações sociais lidam tanto com vulnerabilidade energética quanto com desafios locais pouco visíveis para projetos acadêmicos de inovação.",
    architecture: [
      "Clean Energy (2020–presente): projetos e análise de desempenho de microgeração distribuída (SIGFIs) e consumo consciente para comunidades e entidades.",
      "IdeaHub (2025–presente): aplicativo colaborativo estruturado por estudantes para cadastrar, categorizar e buscar problemas reais da comunidade.",
      "Uso de metodologias ágeis, levantamento de dados de campo e documentação aberta.",
    ],
    contribution:
      "Professor responsável pela concepção metodológica, orientação técnica das equipes estudantis e articulação com demandas comunitárias e critérios de sustentabilidade.",
    outcomes: [
      "Protagonismo estudantil conectado a demandas concretas de impacto socioambiental.",
      "Acervo estruturado de problemas reais para inspirar TCCs, pesquisa e inovação.",
      "Continuidade direta da agenda de pesquisa do Mestrado em energia solar sustentável.",
    ],
    privacyNote:
      "Dados de comunidades parceiras tratados com discrição e foco estritamente educacional e extensionista.",
    vertentes: ["engenharia", "dados", "gestao"],
  },
];

export const COMMUNITY_INITIATIVES: CommunityInitiative[] = [
  {
    id: "gdg-recife",
    code: "COM-01",
    title: "GDG Recife — Google Developer Group",
    role: "Organização e articulação comunitária",
    period: "Atuação contínua",
    accent: "data",
    summary:
      "Atuação voluntária na organização e fortalecimento de encontros técnicos, promovendo acesso aberto ao conhecimento e diálogo direto entre academia, mercado e novos talentos de tecnologia.",
    highlights: [
      "Articulação de trilhas, palestrantes e conexões com o ecossistema local.",
      "Ponte prática entre estudantes universitários e profissionais de engenharia e dados.",
      "Valorização de ambientes acolhedores, colaborativos e tecnicamente consistentes.",
    ],
    vertentes: ["dados", "gestao"],
  },
  {
    id: "esf-recife",
    code: "COM-02",
    title: "Engenheiros Sem Fronteiras — Núcleo Recife",
    role: "Membro fundador, ex-diretor-presidente (2017–2019) e orientador acadêmico (2019–2020)",
    period: "2017–2020+",
    accent: "edu",
    summary:
      "Participação na fundação e estruturação institucional do núcleo local de engenharia cívica, orientando projetos voluntários alinhados aos Objetivos de Desenvolvimento Sustentável (ODS) e inclusão social.",
    highlights: [
      "Governança inicial do núcleo, captação de voluntários e alinhamento institucional.",
      "Orientação acadêmica e técnica em iniciativas comunitárias de engenharia aplicada.",
      "Consolidação de cultura de serviço público, ética e responsabilidade socioambiental.",
    ],
    vertentes: ["engenharia", "gestao"],
  },
  {
    id: "mentoria-nde",
    code: "COM-03",
    title: "Mentoria, Bancas Acadêmicas e NDE",
    role: "Mentor, avaliador e membro de Núcleo Docente Estruturante",
    period: "2019–presente",
    accent: "eng",
    summary:
      "Compartilhamento estruturado de boas práticas em engenharia, dados, pesquisa científica e carreira, apoiando estudantes e jovens profissionais em transições técnicas e acadêmicas.",
    highlights: [
      "Participação ativa no NDE dos cursos de Engenharia Elétrica e Mecânica (UniFG).",
      "10+ bancas de TCC e orientações concluídas em pós-graduação (registro Lattes).",
      "Disseminação de rigor metodológico, documentação reprodutível e segurança normativa.",
    ],
    vertentes: ["engenharia", "dados", "gestao"],
  },
];

export const METHOD_STEPS: MethodStep[] = [
  {
    number: "01",
    title: "Diagnosticar contexto e qualidade dos dados",
    summary:
      "Antes de propor ferramenta ou modelo, mapeio como o trabalho realmente acontece, quais dados existem, onde estão as lacunas de confiabilidade e qual pergunta precisa ser respondida.",
    deliverable: "Mapa de diagnóstico, premissas e lacunas",
    accent: "data",
  },
  {
    number: "02",
    title: "Alinhar atores, normas e restrições reais",
    summary:
      "Reúno restrições técnicas, normas (como NR-10), orçamento (OPEX/CAPEX), metas de negócio e expectativas de quem executa na ponta para evitar soluções elegantes que falham na prática.",
    deliverable: "Escopo pactuado, critérios e matriz de riscos",
    accent: "eng",
  },
  {
    number: "03",
    title: "Executar com arquitetura reprodutível",
    summary:
      "Implemento rotinas, painéis, planos operacionais ou trilhas de ensino com versionamento lógico, código ou documentação clara e padrões auditáveis — nunca caixas-pretas dependentes de uma única pessoa.",
    deliverable: "Entrega documentada, auditável e testada",
    accent: "data",
  },
  {
    number: "04",
    title: "Acompanhar impacto, governança e transferência",
    summary:
      "Defino indicadores de acompanhamento, comparo o realizado com a linha de base e transfiro conhecimento para que equipes e comunidades ganhem autonomia real após a entrega.",
    deliverable: "Indicadores, ritos e handover estruturado",
    accent: "edu",
  },
];

export const ENGAGEMENT_TRACKS: EngagementTrack[] = [
  {
    id: "consultoria",
    title: "Consultoria técnica e confiabilidade",
    description:
      "Diagnóstico de instalações elétricas, prontuários, laudos técnicos, indicadores de falha e treinamentos NR-10.",
  },
  {
    id: "dados-bi",
    title: "Projetos de dados, ETL e BI",
    description:
      "Saneamento de bases, automação de rotinas analíticas (Python/SQL) e dashboards executivos de operação e manutenção.",
  },
  {
    id: "docencia",
    title: "Docência, palestras e bancas",
    description:
      "Aulas, oficinas, palestras e colaboração acadêmica em engenharia, dados, gestão de projetos e sustentabilidade.",
  },
  {
    id: "comunidade",
    title: "Parcerias comunitárias e extensão",
    description:
      "Iniciativas sem fins lucrativos, ecossistema de tecnologia, projetos de extensão universitária e impacto social.",
  },
];

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    value: PROFILE.linkedinLabel,
    href: PROFILE.linkedin,
    external: true,
    description: "Histórico executivo, conexões e publicações",
  },
  {
    id: "github",
    label: "GitHub",
    value: PROFILE.githubLabel,
    href: PROFILE.github,
    external: true,
    description: "Repositórios, scripts e estudos aplicados",
  },
  {
    id: "lattes",
    label: "Currículo Lattes",
    value: "CNPq · ID 9878162856787484",
    href: PROFILE.lattes,
    external: true,
    description: "Produção bibliográfica, técnica, bancas e projetos",
  },
  {
    id: "orcid",
    label: "ORCID",
    value: PROFILE.orcidLabel,
    href: PROFILE.orcid,
    external: true,
    description: "Identificador científico persistente",
  },
];
