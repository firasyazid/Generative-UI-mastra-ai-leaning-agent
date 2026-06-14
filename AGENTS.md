# Agent Instructions — LearnAI Platform

## Project Type
Single-package Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4.
Uses `@ai-sdk/groq` and `@mastra/core` for AI agent orchestration.

## This is NOT the Next.js you know
Next.js 16 has breaking changes. Read the relevant guide in `node_modules/next/dist/docs/` before writing code. Heed deprecation notices.

## Developer Commands
- `npm run dev` — start dev server (port 3000)
- `npm run build` — production build
- `npm run lint` — ESLint via flat config (`eslint.config.mjs`)

There are **no** test, format, or typecheck scripts in `package.json`. Run `npx tsc --noEmit` manually if you need type-checking.

## Environment Requirements
- `GROQ_API_KEY` is required for live AI responses. Set it in `.env` (see `.env.example`).
- **If `GROQ_API_KEY` is missing, the app silently falls back to static mock responses** (`src/lib/mock-learning-response.ts`). This is intentional for safe development without API costs.

## Architecture Overview
- **API entrypoint**: `src/app/api/lesson/route.ts` — POST handler receives `{ prompt, sessionContext }` and returns `{ response, sessionContext, source }`.
- **Frontend shell**: `src/components/learning-workspace.tsx` (client component) manages session turns, input, and layout state.
- **Renderer**: `src/components/learning-blocks.tsx` maps the structured AI response into themed UI blocks.
- **Agent logic**: `src/lib/learning-agent.ts` uses Mastra `Agent` with `groq("meta-llama/llama-4-scout-17b-16e-instruct")` and Zod structured output.
- **Schema**: `src/lib/learning-schema.ts` defines the exact Zod shape the agent must return.

## Prompt Loading Convention
Prompts are loaded at runtime via sync `fs.readFileSync` from `src/prompts/*.md`:
- `src/prompts/learning-agent.md` — instructions for the teaching agent
- `src/prompts/session-summarizer.md` — instructions for the session summarizer

**If you edit these `.md` files, the dev server must be restarted** for changes to take effect.

## Session Memory
- `src/lib/session-context.ts` implements rolling summaries + recent turns.
- Threshold: summarizes when `recentTurns.length >= 5`, keeps last 2 raw.
- Context is passed through the API chain; nothing is persisted to a database.

## Theme / Layout / Interaction Engine
- The AI returns `theme`, `layout`, and `interactionMode` as part of every response.
- `src/lib/theme-engine.ts` is the registry of valid values and their UI mappings.
- `src/lib/learning-response-normalizer.ts` infers fallback values when the LLM omits them.
- **Keep inference logic in sync** — `learning-response-normalizer.ts` and `mock-learning-response.ts` both contain similar `inferTheme` / `inferLayout` / `inferInteractionMode` heurics. If you change one, check the other.
- Themes are applied via `data-theme`, `data-layout`, and `data-interaction` attributes on the root element; CSS variables in `globals.css` handle the rest.

## Styling Rules
- Tailwind v4 with `@import "tailwindcss"` (no traditional `tailwind.config.js`).
- Custom CSS variables in `src/app/globals.css` are the source of truth for colors, fonts, and spacing.
- Visual design authority is `system_design.md`. Product scope is in `PROJECT_BRIEF.md`.
- **Design constraints**: no emojis, no text gradients, no generic purple-on-white AI design. Lucide icons only.

## TypeScript Conventions
- Path alias `@/*` maps to `./src/*`.
- `next-env.d.ts` is auto-generated; do not edit it.
- `strict: true` is enabled.

## Linting
- Flat config (`eslint.config.mjs`) using `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`.
- `.next/`, `out/`, `build/`, and `next-env.d.ts` are explicitly ignored.
