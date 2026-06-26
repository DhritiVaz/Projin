<div align="center">
  <img src="logo.png" alt="Projin" width="120" />
  <h1>Projin</h1>
  <p><strong>From idea to implementation, the right way.</strong></p>
  <p>Paste a project idea. Projin researches the market, analyzes competitors, scores how novel it is, and generates everything you need to start building something people actually want.</p>
</div>

---

## What it does

Projin turns a one-line idea into a full pre-build report through a multi-step AI pipeline:

- **Novelty score** — rates the idea 0–100 with market potential, competition, uniqueness, and implementation complexity.
- **Competitor analysis** — finds direct, indirect, and adjacent competitors with their features, pricing, user base, and gaps.
- **Gap analysis** — surfaces unmet needs in the market and how your idea fills them.
- **Pros & cons + novelty suggestions** — honest trade-offs plus concrete ways to make the idea more differentiated.
- **User base & willingness to pay** — estimated addressable audience and pricing signal.
- **Tech stack recommendation** — frontend, backend, database, auth, AI layer, hosting, plus cost projections at 0 / 100 / 1,000 users and free APIs to use.
- **PRD generator** — a product requirements doc with goals, user stories, acceptance criteria, success metrics, and ready-to-paste "vibe prompts" for building with AI.
- **Excalidraw canvas** — sketch and plan visually inside the app.
- **GitHub repo insights** — pull live stats (languages, contributors, recent commits) for any public repo.
- **AI brainstorm interview** — not sure what to build? An interactive interview helps shape an idea brief.

## Tech stack

| Layer | Choice |
|-------|--------|
| Framework | [Next.js 16](https://nextjs.org) (App Router) + React 19 |
| Styling | Tailwind CSS v4 |
| Auth & DB | [Supabase](https://supabase.com) (Postgres + Row Level Security) |
| AI | [OpenRouter](https://openrouter.ai) with a free-model fallback chain |
| Validation | Zod |
| Canvas | Excalidraw |
| Icons | lucide-react |

## Getting started

### Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com) project
- An [OpenRouter](https://openrouter.ai) API key (free models work out of the box)

### Setup

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.local.example .env.local
# then fill in the values (see below)

# 3. Set up the database
# In the Supabase dashboard: SQL Editor > New query > paste supabase/schema.sql > Run

# 4. Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | yes | Supabase project URL (Settings > API) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | yes | Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | yes | Supabase service-role key (server only) |
| `OPENROUTER_API_KEY` | yes | OpenRouter API key for the AI pipeline |
| `GITHUB_TOKEN` | no | Raises the GitHub API rate limit for repo insights |

## Project structure

```
app/
  (marketing)/      Landing page
  (app)/            Authenticated app (dashboard, interview, projects, login)
  api/              Pipeline, reports, GitHub, and auth routes
components/         UI, landing, app-shell, pipeline, competitors, prd, excalidraw
lib/
  pipeline/         The AI analysis steps (novelty, competitors, prd, etc.)
  openrouter.ts     OpenRouter client with free-model fallback chain
  supabase/         Browser & server Supabase clients
supabase/schema.sql Database schema (run once)
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Run the production build |
| `npm run lint` | Lint with ESLint |

## License

[MIT](LICENSE)
