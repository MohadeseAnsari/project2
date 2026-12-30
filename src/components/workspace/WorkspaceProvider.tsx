"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { ServiceId } from "@/content/modules";
import { mockAssistantEngine } from "@/lib/assistant/mock-engine";
import { createId } from "@/lib/utils/id";
import { activeServiceIds } from "@/lib/workspace/config";
import {
  clearStoredWorkspace,
  createConfig,
  readStoredConfig,
  readStoredUI,
  writeStoredConfig,
  writeStoredUI,
} from "@/lib/workspace/storage";
import type { AssistantContext, AssistantMessage, WorkspaceConfig } from "@/lib/workspace/types";

interface WorkspaceContextValue {
  hydrated: boolean;
  config: WorkspaceConfig | null;
  activeServices: ServiceId[];
  sidebarCollapsed: boolean;
  assistantOpen: boolean;
  assistantContext: AssistantContext;
  messages: AssistantMessage[];
  isReplying: boolean;
  /** Persists config; returns false when localStorage was unavailable (state still updated in memory). */
  completeSetup: (services: Record<ServiceId, boolean>) => boolean;
  setServiceEnabled: (id: ServiceId, enabled: boolean) => void;
  toggleSidebar: () => void;
  setAssistantOpen: (open: boolean) => void;
  toggleAssistant: () => void;
  setAssistantContext: (context: AssistantContext) => void;
  openAssistant: (context?: AssistantContext) => void;
  closeAssistant: () => void;
  sendMessage: (text: string, contextOverride?: AssistantContext) => void;
  newConversation: () => void;
  resetWorkspace: () => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function useWorkspace(): WorkspaceContextValue {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) throw new Error("useWorkspace must be used within WorkspaceProvider");
  return ctx;
}

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [config, setConfig] = useState<WorkspaceConfig | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [assistantOpen, setAssistantOpenState] = useState(false);
  const [assistantContext, setAssistantContextState] = useState<AssistantContext>("general");
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [isReplying, setIsReplying] = useState(false);

  const busyRef = useRef(false);
  const conversationTokenRef = useRef(0);

  // Hydrate from localStorage (client-only, async tick avoids cascading renders)
  useEffect(() => {
    const storedConfig = readStoredConfig();
    const storedUI = readStoredUI();
    const compactDefault = window.innerWidth < 1200;
    const collapsed = storedUI?.sidebarCollapsed ?? compactDefault;
    const timer = window.setTimeout(() => {
      setConfig(storedConfig);
      setSidebarCollapsed(collapsed);
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  // Persist sidebar preference (writes only; no state updates)
  useEffect(() => {
    if (hydrated) writeStoredUI({ sidebarCollapsed });
  }, [sidebarCollapsed, hydrated]);

  const activeServices = useMemo(() => activeServiceIds(config), [config]);

  const completeSetup = useCallback((services: Record<ServiceId, boolean>) => {
    const next = createConfig(services);
    setConfig(next);
    return writeStoredConfig(next);
  }, []);

  const setServiceEnabled = useCallback(
    (id: ServiceId, enabled: boolean) => {
      setConfig((previous) => {
        if (!previous) return previous;
        const next: WorkspaceConfig = {
          ...previous,
          services: { ...previous.services, [id]: enabled },
        };
        writeStoredConfig(next);
        return next;
      });
      if (!enabled) {
        setAssistantContextState((prev) => (prev === id ? "general" : prev));
      }
    },
    [],
  );

  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed((prev) => !prev);
  }, []);

  const setAssistantOpen = useCallback((open: boolean) => {
    setAssistantOpenState(open);
  }, []);

  const toggleAssistant = useCallback(() => {
    setAssistantOpenState((prev) => !prev);
  }, []);

  const setAssistantContext = useCallback((context: AssistantContext) => {
    setAssistantContextState(context);
  }, []);

  const openAssistant = useCallback((context?: AssistantContext) => {
    if (context) setAssistantContextState(context);
    setAssistantOpenState(true);
  }, []);

  const closeAssistant = useCallback(() => {
    setAssistantOpenState(false);
  }, []);

  const newConversation = useCallback(() => {
    conversationTokenRef.current += 1;
    busyRef.current = false;
    setMessages([]);
    setIsReplying(false);
  }, []);

  const sendMessage = useCallback(
    (rawText: string, contextOverride?: AssistantContext) => {
      const text = rawText.trim();
      if (!text || busyRef.current) return;
      const requestedContext = contextOverride ?? assistantContext;
      const validContext: AssistantContext =
        requestedContext === "general" || activeServices.includes(requestedContext)
          ? requestedContext
          : "general";
      const userMessage: AssistantMessage = {
        id: createId("msg"),
        role: "user",
        context: validContext,
        text,
        demo: false,
        createdAt: Date.now(),
      };
      setMessages((prev) => [...prev, userMessage]);
      setIsReplying(true);
      busyRef.current = true;
      const token = conversationTokenRef.current + 1;
      conversationTokenRef.current = token;

      void mockAssistantEngine
        .reply({ text, context: validContext, activeServices })
        .then((reply) => {
          if (token !== conversationTokenRef.current) return;
          const assistantMessage: AssistantMessage = {
            id: createId("msg"),
            role: "assistant",
            context: validContext,
            text: reply.text,
            blocks: reply.links?.length ? [{ kind: "links", links: reply.links }] : undefined,
            followUps: reply.followUps,
            demo: true,
            createdAt: Date.now(),
          };
          setMessages((prev) => [...prev, assistantMessage]);
          setIsReplying(false);
          busyRef.current = false;
        });
    },
    [activeServices, assistantContext],
  );

  const resetWorkspace = useCallback(() => {
    conversationTokenRef.current += 1;
    busyRef.current = false;
    clearStoredWorkspace();
    setConfig(null);
    setMessages([]);
    setIsReplying(false);
    setAssistantOpenState(false);
    setAssistantContextState("general");
  }, []);

  const value = useMemo<WorkspaceContextValue>(
    () => ({
      hydrated,
      config,
      activeServices,
      sidebarCollapsed,
      assistantOpen,
      assistantContext,
      messages,
      isReplying,
      completeSetup,
      setServiceEnabled,
      toggleSidebar,
      setAssistantOpen,
      toggleAssistant,
      setAssistantContext,
      openAssistant,
      closeAssistant,
      sendMessage,
      newConversation,
      resetWorkspace,
    }),
    [
      hydrated,
      config,
      activeServices,
      sidebarCollapsed,
      assistantOpen,
      assistantContext,
      messages,
      isReplying,
      completeSetup,
      setServiceEnabled,
      toggleSidebar,
      setAssistantOpen,
      toggleAssistant,
      setAssistantContext,
      openAssistant,
      closeAssistant,
      sendMessage,
      newConversation,
      resetWorkspace,
    ],
  );

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}
