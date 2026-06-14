"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { experimental_useObject as useObject } from "@ai-sdk/react";
import { LearningBlocks } from "@/components/learning-blocks";
import { type LearningResponse, learningResponseSchema } from "@/lib/learning-schema";
import {
  compactSessionContextLocally,
  createCompactTurn,
  EMPTY_SESSION_CONTEXT,
  type SessionContext,
} from "@/lib/session-context";
import {
  INTERACTION_MODE_LABELS,
  LAYOUT_REGISTRY,
  THEME_REGISTRY,
} from "@/lib/theme-engine";

const suggestionPrompts = [
  "Teach me about black holes like I'm 12",
  "Teach me ancient Rome as a story",
  "Explain recursion with a diagram",
];

type SessionTurn = {
  id: string;
  prompt: string;
  response: LearningResponse | null;
  status: "loading" | "ready";
  error: string | null;
  source: "agent" | "fallback" | null;
};

function createTurnId() {
  return `turn-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function LearningWorkspace() {
  const [prompt, setPrompt] = useState("");
  const [turns, setTurns] = useState<SessionTurn[]>([]);
  const [activeTurnId, setActiveTurnId] = useState<string | null>(null);
  const [pendingTurnId, setPendingTurnId] = useState<string | null>(null);
  const [isPresentationMode, setIsPresentationMode] = useState(false);
  const [sessionContext, setSessionContext] =
    useState<SessionContext>(EMPTY_SESSION_CONTEXT);

  const { submit } = useObject({
    api: "/api/lesson",
    schema: learningResponseSchema,
    onFinish: ({ object, error }) => {
      if (!pendingTurnId) {
        return;
      }

      if (object) {
        const completedResponse = object as LearningResponse;

        setTurns((currentTurns) => {
          const completedTurns = currentTurns.map((turn) =>
            turn.id === pendingTurnId
              ? {
                  ...turn,
                  response: completedResponse,
                  status: "ready" as const,
                  source: "agent" as const,
                }
              : turn
          );
          const completedTurn = completedTurns.find(
            (turn) => turn.id === pendingTurnId
          );

          if (completedTurn) {
            setSessionContext((prev) =>
              compactSessionContextLocally({
                ...prev,
                recentTurns: [
                  ...prev.recentTurns,
                  createCompactTurn(completedTurn.prompt, completedResponse),
                ],
              })
            );
          }

          return completedTurns;
        });

        setActiveTurnId(pendingTurnId);
        setPendingTurnId(null);
        return;
      }

      const message = error?.message ?? "Unable to generate lesson.";

      setTurns((currentTurns) =>
          currentTurns.map((turn) =>
            turn.id === pendingTurnId
            ? { ...turn, status: "ready" as const, error: message }
            : turn
        )
      );
      setActiveTurnId(pendingTurnId);
      setPendingTurnId(null);
    },
    onError: (error) => {
      if (!pendingTurnId) {
        return;
      }

      setTurns((currentTurns) =>
        currentTurns.map((turn) =>
          turn.id === pendingTurnId
            ? { ...turn, status: "ready" as const, error: error.message }
            : turn
        )
      );
      setActiveTurnId(pendingTurnId);
      setPendingTurnId(null);
    },
  });

  const isSessionActive = turns.length > 0;

  const activeTurn =
    turns.find((turn) => turn.id === activeTurnId) ??
    turns.findLast((turn) => turn.status === "ready") ??
    null;

  const pendingTurn =
    turns.find((turn) => turn.id === pendingTurnId && turn.status === "loading") ??
    null;

  const activeResponse = activeTurn?.response ?? null;
  const activeThemeConfig = THEME_REGISTRY[activeResponse?.theme ?? "default"];
  const activeLayoutConfig = LAYOUT_REGISTRY[activeResponse?.layout ?? "notebook"];

  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [activeTurnId]);

  const turnSwitcher = useMemo(() => {
    if (!isSessionActive) {
      return null;
    }

    return (
      <div className="flex gap-2 overflow-x-auto pb-1">
        {turns.map((turn, index) => {
          const isActive = turn.id === activeTurn?.id;
          const isLoading = turn.status === "loading";

          return (
            <button
              key={turn.id}
              type="button"
              onClick={() => {
                if (!isLoading) {
                  setActiveTurnId(turn.id);
                }
              }}
              disabled={isLoading}
              className={`min-w-[210px] rounded-[22px] border px-4 py-3 text-left transition ${
                isActive
                  ? "border-[var(--accent-mid)] bg-[var(--accent-light)] text-[var(--accent-text)]"
                  : "border-[var(--panel-border)] bg-[var(--card-bg-strong)] text-[var(--text-secondary)]"
              } ${isLoading ? "cursor-wait opacity-80" : "hover:border-[var(--accent-mid)]"}`}
            >
              <p className="font-[family:var(--theme-label-font)] text-[11px] uppercase tracking-[0.12em]">
                Turn {index + 1}
              </p>
              <p className="mt-2 line-clamp-2 text-sm leading-6">{turn.prompt}</p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.12em] text-[var(--text-tertiary)]">
                {isLoading
                  ? "Generating"
                  : isActive
                    ? "Current response"
                    : turn.source === "fallback"
                      ? "Fallback response"
                      : "Ready"}
              </p>
            </button>
          );
        })}
      </div>
    );
  }, [activeTurn?.id, isSessionActive, turns]);

  const handleActionClick = (action: string) => {
    const lower = action.toLowerCase();
    if (lower.includes("next lesson") || lower.includes("continue to next")) {
      setSessionContext((prev) => ({
        ...prev,
        currentIndex: (prev.currentIndex ?? 0) + 1,
      }));
    }
    void submitPrompt(action);
  };

  const submitPrompt = (rawPrompt: string) => {
    const nextPrompt = rawPrompt.trim();
    if (!nextPrompt) return;

    const turnId = createTurnId();

    setTurns((currentTurns) => [
      ...currentTurns,
      {
        id: turnId,
        prompt: nextPrompt,
        response: null,
        status: "loading",
        error: null,
        source: null,
      },
    ]);
    setPendingTurnId(turnId);
    setPrompt("");

    submit({ prompt: nextPrompt, sessionContext });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await submitPrompt(prompt);
  };

  const handleNewSession = () => {
    setPrompt("");
    setTurns([]);
    setActiveTurnId(null);
    setPendingTurnId(null);
    setIsPresentationMode(false);
    setSessionContext(EMPTY_SESSION_CONTEXT);
  };

  const responseView = activeResponse ? (
    <div className="space-y-4 pb-6">
      <div className="flex flex-col gap-3 rounded-[24px] border border-[var(--panel-border)] bg-[var(--shell-card-bg)] p-4 backdrop-blur">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--accent-light)] text-[var(--accent)]">
              *
            </span>
            <span>
              {activeTurn?.source === "fallback"
                ? "Fallback response is currently active"
                : "Current lesson response"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[var(--accent-mid)] bg-[var(--accent-light)] px-3 py-1 font-[family:var(--theme-label-font)] text-[11px] uppercase tracking-[0.12em] text-[var(--accent-text)]">
              {activeResponse.topic}
            </span>
            <span className="rounded-full border border-[var(--panel-border)] bg-[var(--card-bg-strong)] px-3 py-1 font-[family:var(--theme-label-font)] text-[11px] uppercase tracking-[0.12em] text-[var(--text-tertiary)]">
              {activeThemeConfig.label}
            </span>
            <span className="rounded-full border border-[var(--panel-border)] bg-[var(--card-bg-strong)] px-3 py-1 font-[family:var(--theme-label-font)] text-[11px] uppercase tracking-[0.12em] text-[var(--text-tertiary)]">
              {INTERACTION_MODE_LABELS[activeResponse.interactionMode]}
            </span>
            <button
              type="button"
              onClick={() => setIsPresentationMode((current) => !current)}
              className="inline-flex h-10 items-center justify-center rounded-full border border-[var(--panel-border)] bg-[var(--card-bg-strong)] px-4 text-sm text-[var(--text-secondary)] transition hover:border-[var(--accent-mid)] hover:text-[var(--accent-text)]"
            >
              {isPresentationMode ? "Close full screen" : "Open full screen"}
            </button>
          </div>
        </div>

        {turnSwitcher}

        {isSessionActive ? (
          <div className="rounded-[20px] border border-[var(--panel-border)] bg-[var(--card-bg-strong)] px-4 py-3 text-sm leading-7 text-[var(--text-secondary)]">
            <span className="font-medium text-[var(--text-primary)]">
              Session memory:
            </span>{" "}
            {sessionContext.rollingSummary
              ? "Older turns have been compacted into a rolling summary."
              : "Recent turns are still being kept in raw form."}{" "}
            Tracking {sessionContext.recentTurns.length} recent turn
            {sessionContext.recentTurns.length === 1 ? "" : "s"}.
          </div>
        ) : null}
      </div>

      {activeTurn?.error ? (
        <div className="rounded-[24px] border border-[rgba(220,38,38,0.14)] bg-[rgba(254,242,242,0.92)] px-4 py-3 text-sm leading-7 text-[var(--text-secondary)]">
          {activeTurn.error}
        </div>
      ) : null}

      <LearningBlocks
        response={activeResponse}
        onActionClick={handleActionClick}
      />
    </div>
  ) : null;

  return (
    <div
      className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]"
      data-theme={activeResponse?.theme ?? "default"}
      data-layout={activeResponse?.layout ?? "notebook"}
      data-interaction={activeResponse?.interactionMode ?? "guided"}
    >
      <div className="flex min-h-screen bg-[var(--bg-overlay)]">
        <aside
          className={`hidden w-[96px] flex-col justify-between border-r border-[var(--panel-border)] bg-[var(--aside-bg)] px-4 py-5 md:flex ${isPresentationMode ? "md:hidden" : ""}`}
        >
          <div className="space-y-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--panel-border)] bg-[var(--card-bg-strong)] text-xl text-[var(--text-secondary)] shadow-[var(--soft-shadow)]">
              *
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-transparent text-lg text-[var(--text-tertiary)]">
              /
            </div>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-transparent text-lg text-[var(--text-tertiary)]">
            +
          </div>
        </aside>

        <main className="relative flex flex-1 flex-col overflow-hidden">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-[var(--hero-wash)] opacity-95" />
          <div className="pointer-events-none absolute left-[-8%] top-20 h-56 w-56 rounded-full bg-[var(--orb-1)] blur-3xl" />
          <div className="pointer-events-none absolute right-[4%] top-14 h-64 w-64 rounded-full bg-[var(--orb-2)] blur-3xl" />
          <div className="pointer-events-none absolute bottom-24 right-[18%] h-40 w-40 rounded-full bg-[var(--orb-3)] blur-3xl" />

          <header
            className={`relative z-10 flex items-center justify-between px-5 py-5 md:px-10 ${isPresentationMode ? "hidden" : ""}`}
          >
            <div>
              <p className="font-[family:var(--theme-label-font)] text-[11px] uppercase tracking-[0.18em] text-[var(--accent-text)]">
                LearnAI Session
              </p>
              <h1 className="mt-2 font-[family:var(--theme-heading-font)] text-lg font-semibold text-[var(--text-primary)]">
                Adaptive generative lesson workspace
              </h1>
            </div>

            <div className="flex items-center gap-3">
              {isSessionActive ? (
                <button
                  type="button"
                  onClick={handleNewSession}
                  className="hidden rounded-full border border-[var(--panel-border)] bg-[var(--card-bg-strong)] px-4 py-2 text-sm text-[var(--text-secondary)] transition hover:border-[var(--accent-mid)] hover:text-[var(--accent-text)] md:inline-flex"
                >
                  New session
                </button>
              ) : null}
              <div className="hidden rounded-full border border-[var(--panel-border)] bg-[var(--card-bg-strong)] px-3 py-1.5 font-[family:var(--theme-label-font)] text-[11px] uppercase tracking-[0.08em] text-[var(--text-tertiary)] md:block">
                {activeResponse
                  ? `${activeLayoutConfig.label} / ${activeThemeConfig.shellBadge}`
                  : "Theme engine ready"}
              </div>
              <div
                className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold text-white"
                style={{ background: activeThemeConfig.avatarGradient }}
              >
                AI
              </div>
            </div>
          </header>

          <section
            className={`relative z-10 flex flex-1 flex-col overflow-hidden px-4 pb-56 md:px-10 ${isPresentationMode ? "px-0 pb-0 md:px-0" : ""}`}
          >
            <div className="flex h-full w-full flex-1 flex-col">
              {!isSessionActive ? (
                <div className="flex flex-1 flex-col items-center justify-center gap-8 py-12 text-center">
                  <div className="space-y-4">
                    <p className="inline-flex items-center rounded-full border border-[var(--accent-mid)] bg-[var(--accent-light)] px-4 py-1.5 font-[family:var(--theme-label-font)] text-[11px] uppercase tracking-[0.12em] text-[var(--accent-text)]">
                      Theme engine + layout orchestration
                    </p>
                    <h2 className="mx-auto max-w-4xl font-[family:var(--theme-display-font)] text-4xl leading-[1.05] text-[var(--text-primary)] md:text-7xl">
                      Ask what you want to learn and let the session choose its own world.
                    </h2>
                    <p className="mx-auto max-w-2xl text-[15px] leading-8 text-[var(--text-secondary)] md:text-[17px]">
                      The AI now picks a full session identity, layout mode, and interaction style instead of only changing card text inside one fixed UI.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3">
                    {suggestionPrompts.map((suggestion) => (
                      <button
                        key={suggestion}
                        onClick={() => setPrompt(suggestion)}
                        className="rounded-full border border-[var(--panel-border)] bg-[var(--card-bg-strong)] px-4 py-2 text-sm text-[var(--text-secondary)] shadow-[var(--soft-shadow)] transition hover:-translate-y-0.5 hover:border-[var(--accent-mid)] hover:text-[var(--accent-text)]"
                        type="button"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div
                  className={`flex flex-1 flex-col gap-6 overflow-y-auto ${isPresentationMode ? "bg-[var(--presentation-bg)] pt-0" : "pt-4"}`}
                >
                  {!isPresentationMode && activeTurn ? (
                    <div className="flex justify-end">
                      <div className="max-w-[420px] rounded-[22px] rounded-tr-md border border-[var(--panel-border)] bg-[var(--user-bubble-bg)] px-5 py-3 text-sm leading-7 text-[var(--text-primary)] shadow-[var(--soft-shadow)]">
                        {activeTurn.prompt}
                      </div>
                    </div>
                  ) : null}

                  <div
                    ref={contentRef}
                    className={`mx-auto w-full ${activeLayoutConfig.workspaceWidth} ${isPresentationMode ? "min-h-screen px-4 pb-56 pt-6 md:px-10 md:pb-64 md:pt-8" : ""}`}
                  >
                    {isPresentationMode ? (
                      <div className="sticky top-0 z-20 mb-5 flex items-center justify-between rounded-b-[28px] border border-[var(--card-border)] bg-[var(--shell-card-bg)] px-5 py-4 shadow-[var(--card-shadow)] backdrop-blur-xl md:px-8">
                        <div>
                          <p className="font-[family:var(--theme-label-font)] text-[11px] uppercase tracking-[0.18em] text-[var(--accent-text)]">
                            Full screen lesson
                          </p>
                          <h2 className="mt-2 font-[family:var(--theme-heading-font)] text-xl font-semibold text-[var(--text-primary)]">
                            {activeResponse?.topic ?? "Current lesson"}
                          </h2>
                        </div>

                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={handleNewSession}
                            className="inline-flex h-11 items-center justify-center rounded-full border border-[var(--panel-border)] bg-[var(--card-bg-strong)] px-5 text-sm text-[var(--text-secondary)] transition hover:border-[var(--accent-mid)] hover:text-[var(--accent-text)]"
                          >
                            New session
                          </button>
                          <button
                            type="button"
                            onClick={() => setIsPresentationMode(false)}
                            className="inline-flex h-11 items-center justify-center rounded-full border border-[var(--panel-border)] bg-[var(--card-bg-strong)] px-5 text-sm text-[var(--text-secondary)] transition hover:border-[var(--accent-mid)] hover:text-[var(--accent-text)]"
                          >
                            Back to session
                          </button>
                        </div>
                      </div>
                    ) : null}

                    {pendingTurn ? (
                      <div className="mb-6 rounded-[24px] border border-[var(--accent-mid)] bg-[var(--accent-light)] px-6 py-5 backdrop-blur">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-5 w-5 animate-pulse rounded-full bg-[var(--accent)] opacity-70" />
                          <p className="text-sm font-medium text-[var(--accent-text)]">
                            Generating lesson for:
                          </p>
                        </div>
                        <p className="mt-2 text-[15px] leading-7 text-[var(--text-primary)]">
                          {pendingTurn.prompt}
                        </p>
                      </div>
                    ) : null}

                    {responseView}
                  </div>
                </div>
              )}
            </div>
          </section>

          <div
            className={`absolute inset-x-0 bottom-0 z-20 px-4 pb-4 md:px-8 md:pb-6 ${isPresentationMode ? "px-4 md:px-10" : ""}`}
          >
            <div className={`mx-auto w-full ${activeLayoutConfig.workspaceWidth}`}>
              <form
                onSubmit={handleSubmit}
                className="rounded-[28px] border border-[var(--card-border)] bg-[var(--shell-card-bg)] p-3 shadow-[var(--card-shadow)] backdrop-blur"
              >
                <div className="flex flex-col gap-3">
                  <textarea
                    value={prompt}
                    onChange={(event) => setPrompt(event.target.value)}
                    rows={2}
                    placeholder="Ask LearnAI to teach any topic, simplify an idea, add a diagram, or continue the lesson..."
                    className="min-h-[72px] w-full resize-none rounded-[20px] border border-transparent bg-transparent px-3 py-2 text-[15px] leading-7 text-[var(--text-primary)] outline-none placeholder:text-[var(--text-tertiary)]"
                  />

                  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        className="rounded-full border border-[var(--panel-border)] px-3 py-1.5 text-sm text-[var(--text-secondary)] transition hover:border-[var(--accent-mid)] hover:text-[var(--accent-text)]"
                      >
                        {activeLayoutConfig.label}
                      </button>
                      <button
                        type="button"
                        className="rounded-full border border-[var(--panel-border)] px-3 py-1.5 text-sm text-[var(--text-secondary)] transition hover:border-[var(--accent-mid)] hover:text-[var(--accent-text)]"
                      >
                        {INTERACTION_MODE_LABELS[activeResponse?.interactionMode ?? "guided"]}
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-3 md:justify-end">
                      <div className="rounded-full bg-[var(--bg-subtle)] px-3 py-1.5 text-sm text-[var(--text-secondary)]">
                        {pendingTurn ? "Generating" : "Ready"}
                      </div>
                      <button
                        type="submit"
                        className="inline-flex h-11 items-center justify-center rounded-full bg-[var(--accent)] px-5 font-medium text-white transition hover:bg-[var(--accent-dark)]"
                      >
                        {isSessionActive ? "Continue lesson" : "Start learning"}
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}


