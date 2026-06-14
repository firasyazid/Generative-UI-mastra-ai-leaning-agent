# LearnAI Platform

An AI-powered learning workspace that turns a single prompt into a structured, interactive lesson. The backend uses Mastra and Groq to generate educational content, then streams a typed UI payload that the Next.js frontend renders into lessons, flashcards, quizzes, comparisons, and image cards.

## What It Does

- Generates adaptive lesson layouts from a prompt
- Maintains lightweight session memory across turns
- Renders structured educational blocks instead of plain text
- Supports optional live web grounding for current facts via Tavily
- Falls back to a polished local image placeholder when a remote image is unavailable

## Tech Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS v4
- Mastra
- Groq via `@ai-sdk/groq`
- Framer Motion
- Zod

## Project Structure

- `src/app/api/lesson/route.ts` - prompt orchestration, memory compaction, optional search routing, and streamed lesson generation
- `src/components/learning-workspace.tsx` - session shell, prompt input, turn switching, and presentation mode
- `src/components/learning-blocks.tsx` - renderer for the structured learning components
- `src/lib/learning-schema.ts` - schema that defines the allowed response shape
- `src/lib/session-context.ts` - session memory compaction and context formatting helpers
- `src/lib/theme-engine.ts` - theme and layout registry used by the UI
- `src/prompts/*.md` - runtime agent instructions

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Environment Variables

Create a local `.env` file from `.env.example`:

```bash
GROQ_API_KEY=your_groq_api_key_here
TAVILY_API_KEY=your_tavily_api_key_here
```

- `GROQ_API_KEY` is required for the lesson generator
- `TAVILY_API_KEY` is optional and enables live search context for current events and fresh facts

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run typecheck
```

## Notes For Reviewers

- The UI is fully theme-driven through the AI response
- Lesson responses are validated with Zod before rendering
- Session memory is compacted locally to keep prompts short
- The repository is safe to share publicly because the example env file now contains placeholders only
