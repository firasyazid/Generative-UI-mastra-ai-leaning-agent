# LearnAI Platform - Architecture

This document outlines the strict Agentic Generative UI architectural pipeline used in this project. It clearly separates the data format, the delivery system, and the visual result.

## The 5 Core Concepts

1. **Vercel AI SDK (The Plumbing)** 
   Handles the basic transport layer. It sends user messages to the backend and handles the HTTP streams coming back.

2. **Mastra (The Brain)** 
   The AI agent orchestration framework. It runs on the server, receives the user's intent, generates the educational content, and decides *which* components are best to display.

3. **A2UI (The Language)** 
   Agent-to-UI communication protocol. This is the strict, agreed-upon JSON format (`{ type, props }`) enforced by Zod schemas that the explicit "brain" uses to speak to the frontend.

4. **AG-UI (The Delivery System)** 
   Agentic Generative UI orchestration. The conceptual delivery system and event format that streams the A2UI payloads from Mastra to the browser.

5. **GenUI (The Result)** 
   Generative UI. The final outcome on the screen. The frontend React application dynamically consumes the streamed payloads and renders Interactive Flashcards, Diagrams, and Quizzes instead of static text blocks.

---

## The Request / Response Data Flow

**Inbound (User -> Brain) :**
1. User types a prompt.
2. **Vercel AI SDK** transports the prompt to the Next.js API Route (`/api/lesson`).
3. The API Route invokes the **Mastra** agent.

**Outbound (Brain -> Screen) :**
1. **Mastra** thinks and orchestrates the response.
2. **A2UI** formats those thoughts into structured UI JSON components.
3. **Vercel AI SDK / AG-UI** streams these partial JSON chunks to the browser. (Note: While Vercel SDK acts as our streaming runtime here, in robust setups AG-UI frameworks offer parallel dedicated runtimes).
4. **GenUI** React layer maps the incoming `type` identifiers to actual React/Framer Motion components. Security and safety are enforced here: the frontend solely drives what renders by only executing components that exist in its hardcoded registry, safely ignoring anything unknown.
