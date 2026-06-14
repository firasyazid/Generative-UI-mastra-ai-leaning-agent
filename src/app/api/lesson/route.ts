import { streamObject, generateText, generateObject } from "ai";
import { groq } from "@ai-sdk/groq";
import { z } from "zod";
import { learningResponseSchema } from "@/lib/learning-schema";
import { learningAgent, summarizerAgent } from "@/lib/learning-agent";
import {
  buildSessionContextText,
  compactSessionContextLocally,
  CONTEXT_SUMMARY_THRESHOLD,
  EMPTY_SESSION_CONTEXT,
  type SessionContext,
} from "@/lib/session-context";

export const maxDuration = 60;

const lessonRequestSchema = z.object({
  prompt: z.string().min(1, "Prompt cannot be empty"),
  sessionContext: z.unknown().optional(),
});

const searchIntentSchema = z.object({
  needsSearch: z.boolean().describe(
    "True if the prompt asks for real-time facts, recent news, or specific data not in general knowledge."
  ),
  searchQuery: z.string().describe(
    "A concise search query for Google/Tavily if needsSearch is true. If false, return an empty string."
  ),
});

export async function POST(req: Request) {
  try {
    if (!process.env.GROQ_API_KEY) {
      console.error("CRITICAL: GROQ_API_KEY is missing from environment variables.");
      return new Response(JSON.stringify({ error: "Missing API Key Configuration" }), { status: 500 });
    }

    const body = await req.json();

    const parsed = lessonRequestSchema.safeParse(body);
    if (!parsed.success) {
      return new Response(
        JSON.stringify({ error: "Invalid request body", details: parsed.error }),
        { status: 400 }
      );
    }

    const { prompt, sessionContext } = parsed.data;
    let activeContext: SessionContext =
      (sessionContext as SessionContext | undefined) ?? EMPTY_SESSION_CONTEXT;

    if (activeContext.recentTurns.length >= CONTEXT_SUMMARY_THRESHOLD) {
      const fullContextText = buildSessionContextText(activeContext);

      const summaryResult = await generateText({
        model: groq("meta-llama/llama-4-scout-17b-16e-instruct"),
        system: summarizerAgent.getInstructions() as string,
        prompt: `Here is the user's history so far. Summarize their learning level, topics, and preferences:\n\n${fullContextText}`,
      });

      activeContext = compactSessionContextLocally(activeContext);

      activeContext.rollingSummary = [
        activeContext.rollingSummary,
        summaryResult.text,
      ]
        .filter(Boolean)
        .join("\n\n");
    }

    const contextText = buildSessionContextText(activeContext);

    let webContextText = "";
    if (process.env.TAVILY_API_KEY) {
      try {
        const intentCheck = await generateObject({
          model: groq("meta-llama/llama-4-scout-17b-16e-instruct"),
          system:
            "You are a fast routing agent. Determine if the user's prompt requires recent news, current events, live market data, or highly specific facts from the internet to answer accurately. Return needsSearch: true and a query if so.",
          prompt,
          schema: searchIntentSchema,
        });

        if (intentCheck.object.searchQuery && intentCheck.object.needsSearch) {
          console.log(`[Tavily] Executing web search for: "${intentCheck.object.searchQuery}"`);
          const tavilyRes = await fetch("https://api.tavily.com/search", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              api_key: process.env.TAVILY_API_KEY,
              query: intentCheck.object.searchQuery,
              search_depth: "basic",
              include_answer: true,
            }),
          });

          if (tavilyRes.ok) {
            const tavilyData = await tavilyRes.json();
            if (tavilyData && tavilyData.answer) {
              webContextText = `\n=== LIVE INTERNET RAG CONTEXT (via Tavily) ===\nSearch Query: ${intentCheck.object.searchQuery}\nLive Answer: ${tavilyData.answer}\n=====================================\n`;
              console.log("[Tavily] Successfully retrieved and injected live web data.");
            }
          }
        }
      } catch (err) {
        console.warn("[Tavily] Web search integration failed seamlessly, continuing without live data:", err);
      }
    }

    const teacherSystemPrompt = `
${learningAgent.getInstructions()}

=== SESSION MEMORY & USER CONTEXT ===
${contextText}
=====================================
${webContextText}
    `.trim();

    const result = await streamObject({
      model: groq("meta-llama/llama-4-scout-17b-16e-instruct"),
      system: teacherSystemPrompt,
      prompt,
      schema: learningResponseSchema,
      temperature: 0.7,
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error("API Route Error:", error);
    return new Response(JSON.stringify({ error: "Internal Server Error" }), {
      status: 500,
    });
  }
}
