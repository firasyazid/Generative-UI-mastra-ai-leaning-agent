import { z } from "zod";

export const learningThemeSchema = z.enum([
  "default",
  "space",
  "parchment",
  "blueprint",
  "nature",
  "atelier",
  "wellness",
  "signal",
]);

export const layoutModeSchema = z.enum([
  "immersive",
  "editorial",
  "split-focus",
  "notebook",
]);

export const interactionModeSchema = z.enum([
  "guided",
  "exploratory",
  "scholarly",
  "playful",
]);

export const quizQuestionSchema = z.object({
  question: z.string(),
  options: z.array(z.string()).min(2).max(4),
  correctIndex: z.number().min(0),
  explanation: z.string(),
});

export const lessonCardSchema = z.object({
  eyebrow: z.string(),
  title: z.string(),
  summary: z.string(),
  detail: z.string(),
});

export const progressMarkerSchema = z.object({
  label: z.string(),
  steps: z.array(
    z.object({
      name: z.string(),
      status: z.enum(["complete", "current", "upcoming"]),
    }),
  ),
});

export const keyPointsStripSchema = z.object({
  title: z.string(),
  points: z.array(z.string()).min(1).max(5),
});

export const stepStackSchema = z.object({
  title: z.string(),
  steps: z.array(
    z.object({
      title: z.string(),
      body: z.string(),
    }),
  ),
});

export const comparisonGridSchema = z.object({
  title: z.string(),
  left: z.object({
    title: z.string(),
    points: z.array(z.string()),
  }),
  right: z.object({
    title: z.string(),
    points: z.array(z.string()),
  }),
});

export const formulaPanelSchema = z.object({
  title: z.string(),
  formula: z.string(),
  explanation: z.string(),
});

export const imagePanelSchema = z.object({
  title: z.string(),
  caption: z.string(),
  imageUrl: z.string(),
  alt: z.string(),
});

export const flashcardDeckSchema = z.object({
  title: z.string(),
  cards: z
    .array(
      z.object({
        front: z.string(),
        back: z.string(),
      }),
    )
    .min(2)
    .max(6),
});

export const quizBlockSchema = z.object({
  title: z.string(),
  questions: z.array(quizQuestionSchema).min(1).max(5),
});

export const toolCalloutSchema = z.object({
  title: z.string(),
  body: z.string(),
  actions: z.array(z.string()).min(2).max(4),
});

export const chartPanelSchema = z.object({
  title: z.string(),
  description: z.string(),
  chartType: z.enum(["bar", "line", "area"]),
  data: z.array(
    z.object({
      label: z.string(),
      value: z.number(),
    })
  ).min(2).max(12),
  xAxisLabel: z.string(),
  yAxisLabel: z.string(),
});

export const timelineTrackSchema = z.object({
  title: z.string(),
  description: z.string(),
  events: z.array(
    z.object({
      date: z.string(),
      title: z.string(),
      description: z.string(),
    })
  ).min(2).max(8),
});

export const a2uiComponentSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("LessonCard"), props: lessonCardSchema }),
  z.object({ type: z.literal("ProgressMarker"), props: progressMarkerSchema }),
  z.object({ type: z.literal("KeyPointsStrip"), props: keyPointsStripSchema }),
  z.object({ type: z.literal("StepStack"), props: stepStackSchema }),
  z.object({ type: z.literal("ComparisonGrid"), props: comparisonGridSchema }),
  z.object({ type: z.literal("FormulaPanel"), props: formulaPanelSchema }),
  z.object({ type: z.literal("ImagePanel"), props: imagePanelSchema }),
  z.object({ type: z.literal("FlashcardDeck"), props: flashcardDeckSchema }),
  z.object({ type: z.literal("QuizPanel"), props: quizBlockSchema }),
  z.object({ type: z.literal("ToolCallout"), props: toolCalloutSchema }),
  z.object({ type: z.literal("ChartPanel"), props: chartPanelSchema }),
  z.object({ type: z.literal("TimelineTrack"), props: timelineTrackSchema })
]);

export type A2UIComponent = z.infer<typeof a2uiComponentSchema>;

export const learningResponseSchema = z.object({
  responseType: z.enum(["path", "lesson"]),
  theme: learningThemeSchema,
  topic: z.string(),
  layout: layoutModeSchema,
  interactionMode: interactionModeSchema,
  components: z.array(a2uiComponentSchema)
});

export type QuizQuestion = z.infer<typeof quizQuestionSchema>;
export type LearningResponse = z.infer<typeof learningResponseSchema>;

export type LessonCardProps = z.infer<typeof lessonCardSchema>;
export type ProgressMarkerProps = z.infer<typeof progressMarkerSchema>;
export type KeyPointsStripProps = z.infer<typeof keyPointsStripSchema>;
export type StepStackProps = z.infer<typeof stepStackSchema>;
export type ComparisonGridProps = z.infer<typeof comparisonGridSchema>;
export type FormulaPanelProps = z.infer<typeof formulaPanelSchema>;
export type ImagePanelProps = z.infer<typeof imagePanelSchema>;
export type FlashcardDeckProps = z.infer<typeof flashcardDeckSchema>;
export type QuizBlockProps = z.infer<typeof quizBlockSchema>;
export type ToolCalloutProps = z.infer<typeof toolCalloutSchema>;
export type ChartPanelProps = z.infer<typeof chartPanelSchema>;
export type TimelineTrackProps = z.infer<typeof timelineTrackSchema>;
