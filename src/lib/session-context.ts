import { z } from "zod";
import type { LearningResponse } from "@/lib/learning-schema";

type LessonCardComponent = Extract<
  LearningResponse["components"][number],
  { type: "LessonCard" }
>;

type KeyPointsStripComponent = Extract<
  LearningResponse["components"][number],
  { type: "KeyPointsStrip" }
>;

export const compactTurnSchema = z.object({
  prompt: z.string(),
  lessonTitle: z.string(),
  lessonSummary: z.string(),
  keyPoints: z.array(z.string()),
});

export const sessionContextSchema = z.object({
  rollingSummary: z.string().nullable(),
  recentTurns: z.array(compactTurnSchema),
  path: z.array(z.string()).nullable(),
  currentIndex: z.number().nullable(),
});

export type CompactTurn = z.infer<typeof compactTurnSchema>;
export type SessionContext = z.infer<typeof sessionContextSchema>;

export const EMPTY_SESSION_CONTEXT: SessionContext = {
  rollingSummary: null,
  recentTurns: [],
  path: null,
  currentIndex: null,
};

export const CONTEXT_SUMMARY_THRESHOLD = 20;
export const CONTEXT_RECENT_TURNS_TO_KEEP = 2;

export function createCompactTurn(
  prompt: string,
  response: LearningResponse,
): CompactTurn {
  const lessonCard = response.components.find(
    (component): component is LessonCardComponent => component.type === "LessonCard",
  )?.props;
  const keyPointsStrip = response.components.find(
    (component): component is KeyPointsStripComponent => component.type === "KeyPointsStrip",
  )?.props;

  return {
    prompt,
    lessonTitle: lessonCard?.title ?? "Topic",
    lessonSummary: lessonCard?.summary ?? "Summary not provided",
    keyPoints: keyPointsStrip?.points ?? [],
  };
}

export function buildSessionContextText(sessionContext: SessionContext) {
  const sections: string[] = [];

  if (sessionContext.path && sessionContext.path.length > 0) {
    const pathText = sessionContext.path
      .map(
        (step, index) =>
          `${index + 1}. ${step}${index === (sessionContext.currentIndex ?? 0) ? " (current)" : ""}`,
      )
      .join("\n");
    sections.push(`Learning path:\n${pathText}\n\nCurrent lesson index: ${sessionContext.currentIndex ?? 0}`);
  }

  if (sessionContext.rollingSummary) {
    sections.push(`Rolling summary:\n${sessionContext.rollingSummary}`);
  }

  if (sessionContext.recentTurns.length > 0) {
    const turnsText = sessionContext.recentTurns
      .map(
        (turn, index) =>
          `Turn ${index + 1} prompt: ${turn.prompt}\nTitle: ${turn.lessonTitle}\nSummary: ${turn.lessonSummary}\nKey points: ${turn.keyPoints.join("; ")}`,
      )
      .join("\n\n");

    sections.push(`Recent raw turns:\n${turnsText}`);
  }

  return sections.join("\n\n").trim();
}

export function compactSessionContextLocally(
  sessionContext: SessionContext,
): SessionContext {
  if (sessionContext.recentTurns.length < CONTEXT_SUMMARY_THRESHOLD) {
    return sessionContext;
  }

  const turnsToKeep = sessionContext.recentTurns.slice(
    -CONTEXT_RECENT_TURNS_TO_KEEP,
  );
  const turnsToSummarize = sessionContext.recentTurns.slice(
    0,
    Math.max(
      0,
      sessionContext.recentTurns.length - CONTEXT_RECENT_TURNS_TO_KEEP,
    ),
  );

  const summaryFromTurns = turnsToSummarize
    .map(
      (turn, index) =>
        `Earlier turn ${index + 1}: ${turn.prompt}. ${turn.lessonSummary}. Key points: ${turn.keyPoints.join(", ")}.`,
    )
    .join(" ");

  return {
    rollingSummary: [sessionContext.rollingSummary, summaryFromTurns]
      .filter(Boolean)
      .join("\n\n")
      .trim(),
    recentTurns: turnsToKeep,
    path: sessionContext.path,
    currentIndex: sessionContext.currentIndex,
  };
}
