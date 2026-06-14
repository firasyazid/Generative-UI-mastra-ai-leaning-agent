import type { LearningResponse } from "@/lib/learning-schema";

type ThemeConfig = {
  label: string;
  shellBadge: string;
  avatarGradient: string;
  imageFit: "contain" | "cover";
};

type LayoutConfig = {
  label: string;
  workspaceWidth: string;
  blockSpacing: string;
};

export const THEME_REGISTRY: Record<LearningResponse["theme"], ThemeConfig> = {
  default: {
    label: "Adaptive",
    shellBadge: "Adaptive session",
    avatarGradient: "linear-gradient(135deg,#f7d8c4,#d8e5ff)",
    imageFit: "contain",
  },
  space: {
    label: "Space",
    shellBadge: "Cosmic mode",
    avatarGradient: "linear-gradient(135deg,#4338ca,#0ea5e9)",
    imageFit: "contain",
  },
  parchment: {
    label: "Parchment",
    shellBadge: "Archive mode",
    avatarGradient: "linear-gradient(135deg,#d6b98b,#8b5e34)",
    imageFit: "contain",
  },
  blueprint: {
    label: "Blueprint",
    shellBadge: "Lab mode",
    avatarGradient: "linear-gradient(135deg,#4f46e5,#38bdf8)",
    imageFit: "contain",
  },
  nature: {
    label: "Nature",
    shellBadge: "Field guide mode",
    avatarGradient: "linear-gradient(135deg,#15803d,#84cc16)",
    imageFit: "contain",
  },
  atelier: {
    label: "Atelier",
    shellBadge: "Studio mode",
    avatarGradient: "linear-gradient(135deg,#db2777,#f97316)",
    imageFit: "contain",
  },
  wellness: {
    label: "Wellness",
    shellBadge: "Calm mode",
    avatarGradient: "linear-gradient(135deg,#14b8a6,#60a5fa)",
    imageFit: "contain",
  },
  signal: {
    label: "Signal",
    shellBadge: "Terminal mode",
    avatarGradient: "linear-gradient(135deg,#111827,#22c55e)",
    imageFit: "contain",
  },
};

export const LAYOUT_REGISTRY: Record<LearningResponse["layout"], LayoutConfig> = {
  immersive: {
    label: "Immersive layout",
    workspaceWidth: "max-w-[1240px]",
    blockSpacing: "space-y-5",
  },
  editorial: {
    label: "Editorial layout",
    workspaceWidth: "max-w-[1060px]",
    blockSpacing: "space-y-6",
  },
  "split-focus": {
    label: "Split-focus layout",
    workspaceWidth: "max-w-[1280px]",
    blockSpacing: "space-y-5",
  },
  notebook: {
    label: "Notebook layout",
    workspaceWidth: "max-w-[980px]",
    blockSpacing: "space-y-4",
  },
};

export const INTERACTION_MODE_LABELS: Record<
  LearningResponse["interactionMode"],
  string
> = {
  guided: "Guided",
  exploratory: "Exploratory",
  scholarly: "Scholarly",
  playful: "Playful",
};
