import type { ServiceId } from "@/content/modules";

export type AssistantContext = "general" | ServiceId;

export interface WorkspaceConfig {
  version: 1;
  services: Record<ServiceId, boolean>;
  configuredAt: string;
}

export interface WorkspaceUIState {
  sidebarCollapsed: boolean;
}

export interface AssistantBlockLink {
  label: string;
  href: string;
}

export interface AssistantBlock {
  kind: "links";
  title?: string;
  links: AssistantBlockLink[];
}

export interface AssistantMessage {
  id: string;
  role: "user" | "assistant";
  context: AssistantContext;
  text: string;
  blocks?: AssistantBlock[];
  followUps?: string[];
  /** Scripted prototype replies always carry demo = true */
  demo: boolean;
  createdAt: number;
}
