import { SERVICE_IDS, type ServiceId } from "@/content/modules";
import type { WorkspaceConfig } from "./types";

export const CONFIG_VERSION = 1 as const;

export function allServicesEnabled(): Record<ServiceId, boolean> {
  return { asiyab: true, bejoor: true, ravi: true, sepidar: true };
}

export function isServiceId(value: string): value is ServiceId {
  return (SERVICE_IDS as readonly string[]).includes(value);
}

/** Validate unknown persisted data into a WorkspaceConfig (version 1). */
export function normalizeConfig(raw: unknown): WorkspaceConfig | null {
  if (!raw || typeof raw !== "object") return null;
  const record = raw as Record<string, unknown>;
  if (record.version !== CONFIG_VERSION) return null;
  if (!record.services || typeof record.services !== "object") return null;
  const rawServices = record.services as Record<string, unknown>;
  const services = {} as Record<ServiceId, boolean>;
  for (const id of SERVICE_IDS) {
    if (typeof rawServices[id] !== "boolean") return null;
    services[id] = rawServices[id];
  }
  return {
    version: CONFIG_VERSION,
    services,
    configuredAt: typeof record.configuredAt === "string" ? record.configuredAt : new Date(0).toISOString(),
  };
}

export function activeServiceIds(config: WorkspaceConfig | null): ServiceId[] {
  if (!config) return [];
  return SERVICE_IDS.filter((id) => config.services[id]);
}
