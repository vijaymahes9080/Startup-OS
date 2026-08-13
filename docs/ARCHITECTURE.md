# Startup OS — Architecture

> The single workspace where founders go from **IDEA → VALIDATE → RESEARCH → PLAN → BUILD → LAUNCH → MEASURE → GROW → FUND → SCALE**.

## Repo layout

```
Startup OS/
├── apps/
│   ├── web/          React + Vite + TS + Tailwind + shadcn/ui + Recharts (founder dashboard)
│   └── api/          NestJS REST API (domain modules, persistence, auth)
├── packages/
│   ├── shared/       Shared TypeScript types & DTOs (Startup, Idea, Finance, HealthScore...)
│   └── agents/       AI agent layer: orchestrator + specialized agents + LLM client
├── docs/
│   ├── vision.md     Product vision (source of truth for features)
│   └── architecture  This file
├── docker-compose.yml  PostgreSQL + Redis (and later a vector DB)
└── .env.example      Environment template
```

Dependency direction: **web → api → agents/shared** (types flow through `@startup-os/shared`).

## Module map

The API is split into modules mirroring the product flow. Each module owns its data
and exposes REST endpoints consumed by the web app.

```
apps/api/src/
├── modules/
│   ├── idea/          Idea Validator (score, risks, missing evidence)
│   ├── competitor/    Competitor Intelligence (matrix + gap detection)
│   ├── mvp/           MVP Planner (roadmap, stack, schema, user stories)
│   ├── business/      Business Model
│   ├── finance/       Financial Forecast (MRR/ARR/burn/runway/break-even, scenarios)
│   ├── deck/          Investor Deck Generator (12 slides, data-connected)
│   ├── team/          Team Management (members, roles, tasks, permissions)
│   └── intelligence/  Startup Intelligence Engine (health score + next best action)
├── agents/            Wire-up for @startup-os/agents
└── common/            Guards, filters, DTO validation
```

## Agent architecture

```
                  STARTUP OS
                      │
              ┌───────┴───────┐
              │ AI ORCHESTRATOR│
              └───────┬───────┘
                      │
    ┌─────────────────┼─────────────────┐
    ↓                 ↓                 ↓
Market Agent     Product Agent      Finance Agent
    ↓                 ↓                 ↓
Competitor       MVP Agent          Investor Agent
Research          Tech Agent        Growth Agent
    └─────────────────┼─────────────────┘
                      ↓
              Startup Intelligence
```

- **Orchestrator** (`packages/agents/src/orchestrator.ts`) routes a request to one or
  more agents, merges results, and emits structured output.
- **LLM client** (`packages/agents/src/llm.ts`) is OpenAI-compatible: point it at
  OpenAI, Azure, or a local model (Ollama / LM Studio) via `LLM_PROVIDER` + `LLM_BASE_URL`.
- Agents are **context-injectable**: the API passes the startup's persisted state
  (idea, competitors, finance, team) so answers are grounded in real data — this is
  the *Founder Copilot* / *Startup Intelligence* differentiator.

## Data model (conceptual)

```
Startup
 ├── Idea            (problem, target, market size, scores, missing evidence)
 ├── Competitors[]   (name, pricing, features, target, weakness)
 ├── MvpPlan         (mvp[], later[], roadmap, stack, schema, user stories)
 ├── BusinessModel   (revenue model, pricing tiers)
 ├── Finance         (price, users, expenses, mrr, arr, burn, runway, break-even, scenarios)
 ├── Deck            (12 slides, generated from the above)
 ├── Team[]          (member, role, tasks, projects, deadlines, goals)
 ├── Activity[]      (audit/activity log)
 └── HealthScore     (problem, market, product, competition, revenue, team, finance + next best action)
```

Persistence is PostgreSQL (Prisma/Drizzle) with Redis for caching agent results and
queueing long-running generation jobs. A vector store (pgvector) will back RAG over
research + docs.

## Environment

Copy `.env.example` → `.env`. Without an LLM provider, agents fall back to
deterministic mock data so the full stack runs offline.

## Scripts (from repo root)

```bash
npm install          # install all workspaces
docker compose up -d # Postgres + Redis
npm run dev          # API (localhost:4000) + web (localhost:5173)
npm run typecheck    # TS across all workspaces
npm run build        # build shared → agents → api → web
```
