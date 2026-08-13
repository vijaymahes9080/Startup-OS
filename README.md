# 🚀 Startup OS

**The AI-powered Operating System for building startups from Idea to Series A investment.**

Startup OS guides founders through **Idea Validation → Competitor Analysis → MVP Roadmap → Financial Projections → Investor Deck → Funding**, continuously computing a **Startup Health Score** (0–100) and actionable **Next Best Action**.

> 📖 **Documentation**: [`docs/vision.md`](docs/vision.md) · [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) · [`docs/API.md`](docs/API.md)

---

## 📐 System Architecture

```mermaid
graph TD
    User([Founder / User]) -->|React + Vite + Tailwind| WebApp[apps/web]
    WebApp -->|REST API / JSON| API[apps/api NestJS]
    API -->|Prisma ORM| Postgres[(PostgreSQL DB)]
    API -->|Cache / Queues| Redis[(Redis)]
    API -->|Agent Orchestrator| Agents[packages/agents]
    
    subgraph AI Agents Suite
        Agents --> IdeaAgent[IdeaValidator Agent]
        Agents --> IntelAgent[Intelligence Health Agent]
        Agents --> DeckAgent[PitchDeck Agent]
        Agents --> PitchEmailAgent[PitchEmail Agent]
        Agents --> MarketAgent[MarketResearch Agent]
        Agents --> RiskAgent[RiskScorer Agent]
    end
```

---

## 🖼️ Interface Showcase

### 📊 Founder Command Center & Startup Health Score
![Startup OS Command Center Dashboard](docs/assets/dashboard_preview.png)

### 💡 AI Idea Validator & Missing Evidence Detector
![Idea Validator UI](docs/assets/idea_validator_preview.png)

### 📊 12-Slide AI Pitch Deck Generator
![Investor Pitch Deck UI](docs/assets/investor_deck_preview.png)

---

## ✨ AI Modules & Capabilities

| Module | Status | Description |
|--------|--------|-------------|
| 💡 **Idea Validator** | ✅ Live | Scores idea feasibility, uniqueness, and lists missing validation evidence. |
| 🎯 **Competitor Intelligence** | ✅ Live | Builds competitor feature matrix, pricing comparison, and market gap analysis. |
| 🚀 **MVP Planner** | ✅ Live | Classifies must-have features vs V1/V2 roadmap, technical stack, and estimates. |
| 📈 **Financial Forecast** | ✅ Live | 12-month MRR/ARR, burn rate, runway, CAC/LTV, with Best/Expected/Worst cases. |
| 📊 **Startup Health Score** | ✅ Live | 7-vector radar analysis (Problem, Market, Product, Competition, Revenue, Team, Finance). |
| 📊 **12-Slide Investor Deck** | ✅ Live | AI pitch deck generator with PDF export & copy-to-clipboard. |
| ✉️ **Pitch Email Generator** | ✅ Live | Investor outreach email drafts with tone presets (Formal, Conversational, Bold). |
| 🧭 **Founder Onboarding** | ✅ Live | Guided 4-step startup setup wizard for new founders. |

---

## 🛠️ Stack & Technologies

- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS, shadcn/ui, Recharts, Lucide Icons
- **Backend**: NestJS (Node.js 20+), Prisma ORM, PostgreSQL, Redis
- **AI Engine**: Modular Agent Orchestrator, LLM JSON parser, offline deterministic mock fallbacks
- **DevOps**: Docker Compose, GitHub Actions CI, npm workspaces monorepo

---

## 🌐 GitHub Pages Deployment

This project includes automated continuous deployment to **GitHub Pages** via GitHub Actions ([`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml)).

### How to Enable GitHub Pages:
1. Go to your repository on GitHub: `https://github.com/<username>/<repo>`
2. Open **Settings** ⚙️ → **Pages** (in the sidebar).
3. Under **Build and deployment**:
   - **Source**: Select **GitHub Actions** from the dropdown menu.
4. Push any commit to `main` (or run the workflow manually under **Actions** → **Deploy to GitHub Pages** → **Run workflow**).
5. GitHub Actions will automatically build the web app and publish your live site!

---

## ⚡ Quick Start

```bash
# 1. Install all monorepo workspace dependencies
npm install

# 2. Start PostgreSQL & Redis databases via Docker
docker compose up -d

# 3. Setup environment variables (works offline by default!)
cp .env.example .env

# 4. Start API (:4000) and Web Client (:5173) concurrently
npm run dev
```

---

## 📜 Available Scripts

| Command | Action |
|---------|--------|
| `npm run dev` | Start both `@startup-os/api` and `@startup-os/web` concurrently |
| `npm run dev:web` | Start frontend React application only |
| `npm run dev:api` | Start NestJS backend API server only |
| `npm run build` | Build all monorepo packages in dependency order |
| `npm run typecheck` | Run TypeScript typechecking across all workspaces |
| `npm run lint` | Run ESLint across all workspaces |
| `npm run test` | Run unit tests across all workspaces |

---

## 📁 Repository Layout

```
apps/web           Founder Dashboard UI (React + Vite)
apps/api           NestJS API Server & Domain Controllers
packages/shared    Shared TypeScript Interfaces & DTOs
packages/agents    AI Agent Orchestration & Agent Suite
docs/              Vision & Architecture documentation
.github/workflows/ GitHub Actions CI Pipeline
```

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).


