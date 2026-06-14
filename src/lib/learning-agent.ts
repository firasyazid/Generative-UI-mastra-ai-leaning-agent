import { Agent } from "@mastra/core/agent";
import { groq } from "@ai-sdk/groq";
import fs from "fs";
import path from "path";

function loadPrompt(fileName: string) {
  return fs.readFileSync(path.join(process.cwd(), "src/prompts", fileName), "utf8");
}

const agentInstructions = loadPrompt("learning-agent.md");
const summarizerInstructions = loadPrompt("session-summarizer.md");

export const learningAgent = new Agent({
  name: "LearnAI-Teacher",
  id: "teacher-agent",
  instructions: agentInstructions,
  model: groq("meta-llama/llama-4-scout-17b-16e-instruct"),
});

export const summarizerAgent = new Agent({
  name: "Session-Summarizer",
  id: "summarizer-agent",
  instructions: summarizerInstructions,
  model: groq("meta-llama/llama-4-scout-17b-16e-instruct"),
});
