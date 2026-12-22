# Portfólio Editorial — Anderson Marcolino

Site portfólio construído com **Next.js 16 (App Router)**, **TypeScript** e **Tailwind CSS v4**, com arquitetura editorial numerada (`01` a `06`), diagrama radial interativo em SVG, seletor de ênfase por vertente, filtros por eixo/categoria e ficha técnica de projetos em drawer acessível.

## Estrutura principal

```text
src/
├── app/
│   ├── api/contact/route.ts   # Validação POST do formulário de contato
│   ├── globals.css            # Design tokens editoriais, skip-link e foco acessível
│   ├── layout.tsx             # Fontes Google (Newsreader, Plus Jakarta Sans, JetBrains Mono) + SEO pt-BR
│   └── page.tsx               # Server Component principal
├── components/                # Seções e componentes interativos reutilizáveis
├── data/portfolio.ts          # Dados estruturados (fáceis de atualizar sem alterar layout)
├── lib/accent.ts              # Mapa de cores semânticas e filtro por vertente
└── types/portfolio.ts         # Interfaces TypeScript
```

## Como executar localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## Deploy na Vercel

1. Acesse [vercel.com/new](https://vercel.com/new) e importe este repositório (`marcolinoee/portfolio-anderson-marcolino`).
2. Mantenha o preset automático **Next.js** (nenhuma variável de ambiente é obrigatória para o build inicial).
3. Clique em **Deploy**.

> Para envio real de e-mails em produção pelo formulário (`src/app/api/contact/route.ts`), conecte um provedor como Resend, Formspree ou SMTP via variáveis de ambiente na Vercel.

## Rigor e privacidade

Este repositório não contém dados pessoais sensíveis (CPF, RG, PIS/NIT, endereço residencial, telefone, data de nascimento ou contracheques). As métricas operacionais exibem atribuição coletiva e notas metodológicas explícitas.
