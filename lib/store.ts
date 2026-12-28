import { createEmptyState, STORAGE_KEY } from "./state";
import type { BuilderState } from "./types";

const listeners = new Set<() => void>();
const SERVER_STATE = createEmptyState(3);

let clientState: BuilderState | null = null;

function readStoredState(): BuilderState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyState(3);
    const parsed = JSON.parse(raw) as BuilderState;
    if (parsed?.scenes?.length) return parsed;
  } catch {
    // Fall back to a clean studio state.
  }
  return createEmptyState(3);
}

function emit() {
  listeners.forEach((listener) => listener());
}

export function subscribeBuilder(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getBuilderSnapshot() {
  if (!clientState) clientState = readStoredState();
  return clientState;
}

export function getBuilderServerSnapshot() {
  return SERVER_STATE;
}

export function setBuilderState(
  next: BuilderState | ((current: BuilderState) => BuilderState),
) {
  const current = getBuilderSnapshot();
  clientState = typeof next === "function" ? next(current) : next;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(clientState));
  emit();
}
