export type DurationLabel =
  | "5 detik"
  | "6 detik"
  | "8 detik"
  | "10 detik"
  | "15 detik";

export type RatioLabel = "9:16" | "16:9";

export type PreviewTab = "form" | "english";

export type BuilderStepId = "format" | "subject" | "production" | "scenes";

export type KnowledgeApplyTarget =
  | "shotSize"
  | "angleLens"
  | "movement"
  | "lighting"
  | "blocking"
  | "transition"
  | "music"
  | "camera"
  | "pacing"
  | "sfx"
  | "extra";

export interface LookbookStyle {
  id: string;
  name: string;
  direction: string;
  categoryId: string;
}

export interface LookbookCategory {
  id: string;
  number: string;
  name: string;
  poster: string;
  posterAlt: string;
  styles: LookbookStyle[];
}

export interface KeywordOption {
  id: string;
  label: string;
  keyword: string;
  group?: string;
  detail?: string;
}

export interface SceneDraft {
  id: string;
  lookbookId: string;
  shotSizeId: string;
  angleLensId: string;
  movementId: string;
  lightingId: string;
  blockingId: string;
  detail: string;
}

export interface SectionOpenState {
  format: boolean;
  subject: boolean;
  production: boolean;
  scenes: boolean;
}

export interface BuilderState {
  duration: DurationLabel;
  ratio: RatioLabel;
  vibeId: string;
  vibeCustom: string;
  characterId: string;
  characterCustom: string;
  hairId: string;
  hairCustom: string;
  cameraId: string;
  cameraCustom: string;
  musicId: string;
  musicCustom: string;
  transitionId: string;
  transitionCustom: string;
  extraChipIds: string[];
  extraCustom: string;
  scenes: SceneDraft[];
  activeSceneId: string;
  activeStep: BuilderStepId;
  openSections: SectionOpenState;
  cameraDetailsOpen: boolean;
}

export interface GuardrailAdvice {
  duration: DurationLabel;
  seconds: number;
  idealMin: number;
  idealMax: number;
  hardMax: number;
  perScene: string;
  recommendation: string;
  exceeded: boolean;
  notice: string | null;
}

export interface KnowledgeTableRow {
  cells: string[];
  keyword?: string;
  applyTarget?: KnowledgeApplyTarget;
  applyId?: string;
}

export interface KnowledgeTable {
  title?: string;
  headers: string[];
  rows: KnowledgeTableRow[];
}

export interface KnowledgeModule {
  id: string;
  number: string;
  title: string;
  poster?: string;
  posterAlt?: string;
  intro: string[];
  callout: string;
  note?: string;
  sections: Array<{
    heading?: string;
    paragraphs?: string[];
    bullets?: string[];
    numbered?: string[];
    tables?: KnowledgeTable[];
    code?: string;
  }>;
}
