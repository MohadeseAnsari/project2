import type { WorkspaceConfig, WorkspaceUIState } from "./types";
import type { ServiceId } from "@/content/modules";
import { normalizeConfig } from "./config";

export const CONFIG_STORAGE_KEY = "tetra.workspace.config.v1";
export const UI_STORAGE_KEY = "tetra.workspace.ui.v1";

function readRaw(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeRaw(key: string, value: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function removeRaw(key: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Storage unavailable — nothing to clear.
  }
}

export function readStoredConfig(): WorkspaceConfig | null {
  const raw = readRaw(CONFIG_STORAGE_KEY);
  if (!raw) return null;
  try {
    return normalizeConfig(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function writeStoredConfig(config: WorkspaceConfig): boolean {
  return writeRaw(CONFIG_STORAGE_KEY, JSON.stringify(config));
}

export function createConfig(services: Record<ServiceId, boolean>): WorkspaceConfig {
  return { version: 1, services: { ...services }, configuredAt: new Date().toISOString() };
}

export function readStoredUI(): Partial<WorkspaceUIState> | null {
  const raw = readRaw(UI_STORAGE_KEY);
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    const record = parsed as Record<string, unknown>;
    return typeof record.sidebarCollapsed === "boolean" ? { sidebarCollapsed: record.sidebarCollapsed } : null;
  } catch {
    return null;
  }
}

export function writeStoredUI(ui: WorkspaceUIState): void {
  writeRaw(UI_STORAGE_KEY, JSON.stringify(ui));
}

export function clearStoredWorkspace(): void {
  removeRaw(CONFIG_STORAGE_KEY);
  removeRaw(UI_STORAGE_KEY);
}
