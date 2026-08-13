# 🚀 Startup OS

**The operating system for building a startup from idea to investment.**

Startup OS is an AI-powered workspace that guides a founder through
**idea → validation → MVP → launch → funding → growth**, ending every cycle with a
**Startup Health Score** and a **Next Best Action**.

> Full product vision: [`docs/vision.md`](docs/vision.md) · Architecture: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)

## Core modules

1. **Idea Validator** — scores an idea, lists risks, and — most importantly — tells
   the founder what evidence is still missing.
2. **Competitor Intelligence** — competitor matrix (pricing / features / target) + AI
   gap detection.
3. **MVP Planner** — must-have MVP features vs. V1/V2, roadmap, stack, schema, user
   stories, effort estimates.
4. **Financial Forecast** — MRR/ARR, burn rate, runway, break-even, CAC/LTV, with
   best/expected/worst scenarios.
5. **Investor Deck** — 12-slide deck generated from the startup's own data.
6. **Team Management** — members, roles, tasks, projects, deadlines, permissions.
7. **Startup Intelligence Engine** ⭐ — continuous analysis → Health Score → next best action.

## Stack

| Layer      | Tech |
| ---------- | ---- |
| Frontend   | React + Vite, TypeScript, Tailwind CSS, shadcn/ui, Recharts |
| Backend    | NestJS (Node.js), PostgreSQL, Redis |
| AI         | OpenAI-compatible LLM client, agent orchestration, RAG (future: pgvector) |
| Infra      | Docker Compose, npm workspaces, GitHub Actions (TBD) |

## Quick start

```bash
npm install                # install all workspaces
docker compose up -d       # Postgres + Redis
cp .env.example .env       # configure LLM provider (local models work out of the box)
npm run dev                # API on :4000, web on :5173
```

Without an LLM API key the agents return deterministic mock data, so the whole
stack runs offline.

## Scripts

```bash
npm run dev          # api + web concurrently
npm run dev:web      # web only
npm run dev:api      # api only
npm run build        # build all workspaces in dependency order
npm run typecheck    # TS typecheck everywhere
```

## Repo layout

```
apps/web       Founder dashboard (React)
apps/api       NestJS API (domain modules, agents wiring)
packages/shared  Shared types & DTOs
packages/agents  AI orchestration layer
docs           vision.md + ARCHITECTURE.md
```
