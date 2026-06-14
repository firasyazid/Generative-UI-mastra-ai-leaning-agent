"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { LearningResponse, LessonCardProps, ProgressMarkerProps, KeyPointsStripProps, StepStackProps, ComparisonGridProps, FormulaPanelProps, ImagePanelProps, FlashcardDeckProps, QuizBlockProps, ToolCalloutProps } from "@/lib/learning-schema";
import { LAYOUT_REGISTRY, THEME_REGISTRY } from "@/lib/theme-engine";

type LearningBlocksProps = {
  response: LearningResponse;
  onActionClick?: (prompt: string) => void;
};

function AnimatedBlock({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32, scale: 0.96, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

function GlassCard({
  children,
  className = "",
  hoverEffect = false,
}: {
  children: ReactNode;
  className?: string;
  hoverEffect?: boolean;
}) {
  return (
    <motion.article
      whileHover={hoverEffect ? { y: -4, scale: 1.01 } : {}}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={`rounded-[28px] border border-[var(--card-border)] bg-[var(--card-bg)]/80 p-6 sm:p-8 shadow-[var(--card-shadow)] backdrop-blur-2xl transition-colors duration-300 ${
        hoverEffect ? "hover:border-[var(--accent-mid)] cursor-pointer hover:shadow-xl" : ""
      } ${className}`}
    >
      {children}
    </motion.article>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center rounded-full border border-[var(--accent-mid)] bg-[var(--accent-light)] px-3 py-1 font-[family:var(--theme-label-font)] text-[11px] uppercase tracking-[0.12em] text-[var(--accent-text)]">
      {children}
    </p>
  );
}

function LessonCard({ data }: { data: LessonCardProps }) {
  return (
    <GlassCard className="min-h-[270px]" hoverEffect>
      <Eyebrow>{data?.eyebrow}</Eyebrow>
      <h3 className="mt-5 max-w-3xl font-[family:var(--theme-display-font)] text-3xl font-medium tracking-tight leading-[1.15] text-[var(--text-primary)] md:text-5xl">
        {data?.title}
      </h3>
      <p className="mt-6 max-w-3xl text-[17px] leading-relaxed text-[var(--text-secondary)] md:text-xl">
        {data?.summary}
      </p>
      <div className="mt-8 rounded-[24px] border border-[var(--panel-border)] bg-[var(--card-bg-strong)] p-6 md:p-8 transition-colors hover:border-[var(--accent-mid)]/50">
        <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">{data?.detail}</p>
      </div>
    </GlassCard>
  );
}

function ProgressMarker({ data }: { data: ProgressMarkerProps }) {
  return (
    <GlassCard className="h-full">
      <Eyebrow>{data?.label}</Eyebrow>
      <div className="mt-5 space-y-4">
        {(data.steps || []).map((step, index) => {
          const isCurrent = step.status === "current";
          const isComplete = step.status === "complete";

          return (
            <div key={step.name} className="flex items-start gap-3">
              <div className="flex flex-col items-center">
                <span
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-full border text-sm font-medium ${
                    isCurrent
                      ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                      : isComplete
                        ? "border-[var(--accent-mid)] bg-[var(--accent-light)] text-[var(--accent-text)]"
                        : "border-[var(--panel-border)] bg-[var(--card-bg-strong)] text-[var(--text-tertiary)]"
                  }`}
                >
                  {index + 1}
                </span>
                {index < data.steps.length - 1 ? (
                  <span className="mt-2 h-8 w-px bg-[var(--panel-border)]" />
                ) : null}
              </div>
              <div className="pt-1">
                <p className="font-[family:var(--theme-heading-font)] text-sm font-semibold text-[var(--text-primary)]">
                  {step.name}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[var(--text-tertiary)]">
                  {step.status}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}

function KeyPointsStrip({ data }: { data: KeyPointsStripProps }) {
  return (
    <GlassCard>
      <Eyebrow>{data?.title}</Eyebrow>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {(data.points || []).map((point) => (
          <motion.div
            key={point}
            whileHover={{ y: -4, scale: 1.02 }}
            className="flex flex-col justify-center rounded-[24px] border border-[var(--panel-border)] bg-[var(--card-bg-strong)] p-5 text-[14.5px] leading-relaxed text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-mid)]/60 hover:bg-[var(--card-bg)] shadow-sm"
          >
            <div className="mb-3 h-2 w-8 rounded-full bg-[var(--accent)]/30" />
            {point}
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
}

function StepStack({ data }: { data: StepStackProps }) {
  return (
    <GlassCard>
      <Eyebrow>{data?.title}</Eyebrow>
      <div className="mt-8 space-y-4">
        {(data.steps || []).map((step, index) => (
          <motion.div
            key={step.title}
            whileHover={{ scale: 1.01, x: 4 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="rounded-[24px] border border-[var(--panel-border)] bg-[var(--card-bg-strong)] p-6 transition-colors hover:border-[var(--accent-text)]/20 cursor-default"
          >
            <div className="flex items-center gap-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent-light)] text-sm font-bold text-[var(--accent-text)] shadow-sm">
                {index + 1}
              </span>
              <h4 className="font-[family:var(--theme-heading-font)] text-[19px] font-semibold tracking-tight text-[var(--text-primary)]">
                {step.title}
              </h4>
            </div>
            <p className="mt-4 pl-14 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {step.body}
            </p>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
}

function ComparisonGrid({ data }: { data: ComparisonGridProps }) {
  return (
    <GlassCard>
      <Eyebrow>Comparison</Eyebrow>
      <h3 className="mt-4 font-[family:var(--theme-heading-font)] text-2xl font-semibold text-[var(--text-primary)]">
        {data?.title}
      </h3>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {[data.left, data.right].map((column) => (
          <div
            key={column.title}
            className="rounded-[24px] border border-[var(--panel-border)] bg-[var(--card-bg-strong)] p-5"
          >
            <h4 className="font-[family:var(--theme-heading-font)] text-lg font-semibold text-[var(--text-primary)]">
              {column.title}
            </h4>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[var(--text-secondary)]">
              {column.points.map((point) => (
                <li key={point} className="rounded-[18px] bg-[var(--bg-subtle)]/88 px-4 py-3">
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}

function FormulaPanel({ data }: { data: FormulaPanelProps }) {
  return (
    <GlassCard className="h-full">
      <Eyebrow>Formula</Eyebrow>
      <h3 className="mt-4 font-[family:var(--theme-heading-font)] text-xl font-semibold text-[var(--text-primary)]">
        {data?.title}
      </h3>
      <div className="mt-5 rounded-[24px] border border-[var(--accent-mid)] bg-[var(--accent-light)]/80 px-5 py-6 text-center">
        <p className="font-[family:var(--theme-label-font)] text-sm uppercase tracking-[0.2em] text-[var(--accent-text)]">
          {data?.formula}
        </p>
      </div>
      <p className="mt-5 text-sm leading-7 text-[var(--text-secondary)]">{data?.explanation}</p>
    </GlassCard>
  );
}

function ThemedPlaceholderSVG({
  theme,
  title,
}: {
  theme: LearningResponse["theme"];
  title: string;
}) {
  const palette: Record<
    LearningResponse["theme"],
    { bg: string; accent: string; text: string; mid: string }
  > = {
    default: { bg: "#eef2ff", accent: "#5b5bd6", text: "#1e1e6a", mid: "#c7c9fb" },
    space: { bg: "#0a0e27", accent: "#60a5fa", text: "#dbeafe", mid: "#4338ca" },
    parchment: { bg: "#f4ecdf", accent: "#8b5e34", text: "#5b3715", mid: "#d6b98b" },
    blueprint: { bg: "#eef4ff", accent: "#2563eb", text: "#1e3a8a", mid: "#93c5fd" },
    nature: { bg: "#eff8f0", accent: "#15803d", text: "#14532d", mid: "#86efac" },
    atelier: { bg: "#fff3ed", accent: "#db2777", text: "#831843", mid: "#f9a8d4" },
    wellness: { bg: "#eff8f8", accent: "#0f766e", text: "#134e4a", mid: "#5eead4" },
    signal: { bg: "#06110a", accent: "#22c55e", text: "#dcfce7", mid: "#15803d" },
  };

  const colors = palette[theme];
  const safeTitle = title
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .slice(0, 32);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 800 450"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="800" height="450" fill={colors.bg} />
      <circle cx="650" cy="120" r="150" fill={colors.accent} opacity="0.15" />
      <circle cx="150" cy="350" r="180" fill={colors.mid} opacity="0.12" />
      <circle cx="500" cy="320" r="100" fill={colors.accent} opacity="0.1" />
      <rect
        x="60"
        y="60"
        width="680"
        height="330"
        rx="24"
        fill="none"
        stroke={colors.accent}
        strokeOpacity="0.2"
        strokeWidth="2"
      />
      <text
        x="100"
        y="200"
        fill={colors.text}
        fontFamily="Georgia, serif"
        fontSize="18"
        letterSpacing="4"
        opacity="0.5"
      >
        LEARNING TOPIC
      </text>
      <text
        x="100"
        y="260"
        fill={colors.text}
        fontFamily="Georgia, serif"
        fontSize="40"
        fontWeight="700"
      >
        {safeTitle}
      </text>
      <rect x="100" y="280" width="60" height="4" rx="2" fill={colors.accent} opacity="0.7" />
    </svg>
  );
}

function ImagePanel({
  data,
  topic,
  theme,
}: {
  data: ImagePanelProps;
  topic: string;
  theme: LearningResponse["theme"];
}) {
  const [hasError, setHasError] = useState(false);
  const resolvedImageSource = data?.imageUrl?.startsWith("http")
    ? data.imageUrl
    : `https://image.pollinations.ai/prompt/${encodeURIComponent(
        data?.imageUrl || topic,
      )}`;
  const proxiedImageUrl = `/api/image-proxy?u=${encodeURIComponent(
    resolvedImageSource,
  )}`;

  return (
    <GlassCard className="overflow-hidden p-0">
      <div className="px-6 pb-0 pt-6">
        <Eyebrow>{topic}</Eyebrow>
        <h3 className="mt-4 font-[family:var(--theme-heading-font)] text-2xl font-semibold text-[var(--text-primary)]">
          {data?.title}
        </h3>
        <p className="mt-3 pb-5 text-[15px] leading-8 text-[var(--text-secondary)]">
          {data?.caption}
        </p>
      </div>

      <div className="px-4 pb-4">
        <div className="relative overflow-hidden rounded-[24px] border border-[var(--panel-border)] bg-[var(--image-frame-bg)]">
          {hasError ? (
            <div className="h-[300px] w-full md:h-[420px]">
              <ThemedPlaceholderSVG theme={theme} title={topic} />
            </div>
          ) : (
            <Image
              src={proxiedImageUrl}
              alt={data?.alt}
              width={800}
              height={420}
              unoptimized
              onError={() => setHasError(true)}
              className={`h-[300px] w-full p-4 md:h-[420px] md:p-6 ${
                THEME_REGISTRY[theme].imageFit === "cover"
                  ? "object-cover"
                  : "object-contain"
              }`}
            />
          )}
        </div>
      </div>
    </GlassCard>
  );
}

function Flashcard({ card }: { card: { front: string; back: string } }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      className="relative h-64 w-full cursor-pointer perspective-[1000px]"
      onClick={() => setFlipped(!flipped)}
      whileHover={{ scale: 1.02 }}
    >
      <motion.div
        className="h-full w-full preserve-3d"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 260, damping: 20 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          className="absolute inset-0 rounded-[24px] border border-[var(--panel-border)] bg-[var(--card-bg-strong)] p-6 flex flex-col justify-center text-center shadow-sm"
          style={{ backfaceVisibility: "hidden" }}
        >
          <p className="absolute top-5 left-0 right-0 font-[family:var(--theme-label-font)] text-[11px] uppercase tracking-[0.12em] text-[var(--accent-text)]">
            Tap to reveal
          </p>
          <p className="mt-4 text-[17px] font-medium leading-relaxed text-[var(--text-primary)]">
            {card.front}
          </p>
        </div>

        <div
          className="absolute inset-0 rounded-[24px] border border-[var(--accent-mid)] bg-[var(--accent-light)] p-6 flex flex-col justify-center text-center shadow-md"
          style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}
        >
          <p className="absolute top-5 left-0 right-0 font-[family:var(--theme-label-font)] text-[11px] uppercase tracking-[0.12em] text-[var(--accent-text)]/70">
            Answer
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-secondary)]">
            {card.back}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

function FlashcardDeck({
  data,
}: {
  data: FlashcardDeckProps;
}) {
  return (
    <GlassCard hoverEffect>
      <Eyebrow>Flashcards</Eyebrow>
      <h3 className="mt-4 font-[family:var(--theme-heading-font)] text-2xl font-semibold text-[var(--text-primary)]">
        {data?.title}
      </h3>

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {(data.cards || []).map((card) => (
          <Flashcard key={card.front} card={card} />
        ))}
      </div>
    </GlassCard>
  );
}

function QuizPanel({
  data,
  onAnswer,
}: {
  data: QuizBlockProps;
  onAnswer?: (questionIndex: number, selectedIndex: number) => void;
}) {
  const [localAnswers, setLocalAnswers] = useState<Record<number, number>>({});

  const handleSelect = (questionIndex: number, selectedIndex: number) => {
    setLocalAnswers((prev) => ({ ...prev, [questionIndex]: selectedIndex }));
    onAnswer?.(questionIndex, selectedIndex);
  };

  const correctCount = data.questions.filter((q, i) => {
    const selected = localAnswers[i];
    return selected !== undefined && selected === q.correctIndex;
  }).length;

  return (
    <GlassCard>
      <Eyebrow>Quiz</Eyebrow>
      <h3 className="mt-4 font-[family:var(--theme-heading-font)] text-2xl font-semibold text-[var(--text-primary)]">
        {data?.title}
      </h3>

      <div className="mt-6 space-y-6">
        {(data.questions || []).map((q, qi) => {
          const selected = localAnswers[qi];
          const hasAnswered = selected !== undefined;

          return (
            <div key={q.question} className="space-y-3">
              <p className="font-[family:var(--theme-heading-font)] text-base font-semibold text-[var(--text-primary)]">
                {qi + 1}. {q.question}
              </p>

              <div className="grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, oi) => {
                  const isCorrect = oi === q.correctIndex;
                  const showCorrect = hasAnswered && isCorrect;
                  const showWrong = hasAnswered && selected === oi && !isCorrect;

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelect(qi, oi)}
                      disabled={hasAnswered}
                      className={`rounded-[18px] border px-4 py-3 text-left text-sm transition ${
                        showCorrect
                          ? "border-green-500 bg-green-500/10 text-green-700"
                          : showWrong
                            ? "border-red-500 bg-red-500/10 text-red-700"
                            : "border-[var(--panel-border)] bg-[var(--card-bg-strong)] text-[var(--text-secondary)] hover:border-[var(--accent-mid)]"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {hasAnswered ? (
                <p className="text-sm leading-7 text-[var(--text-secondary)]">
                  {q.explanation}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>

      {data.questions.length > 0 ? (
        <div className="mt-6 rounded-[22px] border border-[var(--panel-border)] bg-[var(--card-bg-strong)] px-5 py-4 text-center text-sm font-medium text-[var(--text-primary)]">
          {correctCount} / {data.questions.length} correct
        </div>
      ) : null}
    </GlassCard>
  );
}

function ToolCallout({
  data,
  onActionClick,
}: {
  data: ToolCalloutProps;
  onActionClick?: (prompt: string) => void;
}) {
  return (
    <GlassCard className="h-full bg-[var(--callout-bg)]">
      <Eyebrow>Go deeper</Eyebrow>
      <h3 className="mt-4 font-[family:var(--theme-heading-font)] text-xl font-semibold text-[var(--text-primary)]">
        {data?.title}
      </h3>
      <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">{data.body}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {(data.actions || []).map((action) => (
          <button
            key={action}
            type="button"
            onClick={() => onActionClick?.(action)}
            className="rounded-full border border-[var(--panel-border)] bg-[var(--card-bg-strong)] px-3 py-2 text-sm text-[var(--text-secondary)] transition hover:border-[var(--accent-mid)] hover:text-[var(--accent-text)]"
          >
            {action}
          </button>
        ))}
      </div>
    </GlassCard>
  );
}

function renderLayout(
  response: LearningResponse,
  onActionClick?: (prompt: string) => void,
) {
  let delay = 0;
  const next = () => {
    const d = delay;
    delay += 0.08;
    return d;
  };

  const wrap = (node: ReactNode, key: string) => (
    <AnimatedBlock key={key} delay={next()}>
      {node}
    </AnimatedBlock>
  );

  return (
    <>
      {response.components.map((component, index) => {
        const key = component.type + "-" + index;
        switch (component.type) {
          case "LessonCard":
            return wrap(<LessonCard data={component.props} />, key);
          case "ProgressMarker":
            return wrap(<ProgressMarker data={component.props} />, key);
          case "KeyPointsStrip":
            return wrap(<KeyPointsStrip data={component.props} />, key);
          case "StepStack":
            return wrap(<StepStack data={component.props} />, key);
          case "ComparisonGrid":
            return wrap(<ComparisonGrid data={component.props} />, key);
          case "FormulaPanel":
            return wrap(<FormulaPanel data={component.props} />, key);
          case "ImagePanel":
            return wrap(
              <ImagePanel
                data={component.props}
                topic={response.topic}
                theme={response.theme}
              />,
              key
            );
          case "FlashcardDeck":
            return wrap(<FlashcardDeck data={component.props} />, key);
          case "QuizPanel":
            return wrap(<QuizPanel data={component.props} onAnswer={()=>{}} />, key);
          case "ToolCallout":
            return wrap(
              <ToolCallout data={component.props} onActionClick={onActionClick} />,
              key
            );
          default:
            return null;
        }
      })}
    </>
  );
}
export function LearningBlocks({ response, onActionClick }: LearningBlocksProps) {
  const layoutConfig = LAYOUT_REGISTRY[response.layout];

  return (
    <div className={layoutConfig.blockSpacing}>
      {renderLayout(response, onActionClick)}
    </div>
  );
}


