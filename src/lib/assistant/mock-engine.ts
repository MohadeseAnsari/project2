import { MODULES, type ServiceId } from "@/content/modules";
import {
  assistantContextLabels,
  assistantIntents,
  assistantSuggestions,
  type AssistantIntent,
} from "@/content/workspace/assistant";
import { normalizePersianText } from "@/lib/format";
import type { AssistantContext } from "@/lib/workspace/types";

export interface AssistantRequest {
  text: string;
  context: AssistantContext;
  activeServices: readonly ServiceId[];
}

export interface AssistantReply {
  text: string;
  links?: { label: string; href: string }[];
  followUps?: string[];
}

export interface AssistantEngine {
  reply: (request: AssistantRequest) => Promise<AssistantReply>;
}

const SETTINGS_LINK = { label: "سرویس‌ها و تنظیمات", href: "/workspace/settings" } as const;

function settingsSuggestions(): string[] {
  return ["از کجا شروع کنم؟", "چطور سرویس‌ها را تغییر دهم؟"];
}

function inactiveServiceReply(name: string): AssistantReply {
  return {
    text: `سرویس «${name}» در محیط کار فعلی فعال نیست. می‌توانید از بخش «سرویس‌ها و تنظیمات» آن را فعال کنید تا در نوار کناری و همین گفتگو در دسترس قرار بگیرد.`,
    links: [SETTINGS_LINK],
    followUps: settingsSuggestions(),
  };
}

function intentScore(intent: AssistantIntent, normalizedText: string): number {
  let score = 0;
  for (const keyword of intent.keywords) {
    const normalizedKeyword = normalizePersianText(keyword);
    if (normalizedKeyword && normalizedText.includes(normalizedKeyword)) {
      score += normalizedKeyword.length;
    }
  }
  return score;
}

function buildReply(request: AssistantRequest): AssistantReply {
  const normalized = normalizePersianText(request.text);
  const active = new Set<ServiceId>(request.activeServices);
  const context = request.context;

  // 1) Asking about a service that is currently not active
  if (context === "general") {
    for (const mod of MODULES) {
      if (!active.has(mod.id) && normalized.includes(normalizePersianText(mod.name))) {
        return inactiveServiceReply(mod.name);
      }
    }
  }

  // 2) Score scripted intents valid for the current context
  let best: { intent: AssistantIntent; score: number } | null = null;
  for (const intent of assistantIntents) {
    if (!intent.contexts.includes(context)) continue;
    const serviceContextMatch = context !== "general" && intent.contexts.includes(context);
    if (intent.requiresServices && !intent.requiresServices.every((id) => active.has(id))) continue;
    const baseScore = intentScore(intent, normalized);
    if (baseScore <= 0) continue;
    const score = baseScore + (serviceContextMatch ? 2 : 0);
    if (!best || score > best.score) best = { intent, score };
  }

  // 3) If a service is inactive, an intent requiring it may have been skipped; check service-named requests in general
  if (!best) {
    if (context !== "general" && !active.has(context)) {
      return inactiveServiceReply(assistantContextLabels[context]);
    }
    const fallbackSuggestions = (assistantSuggestions[context] ?? assistantSuggestions.general).slice(0, 3);
    return {
      text: "در این نسخه نمایشی پاسخ آماده‌ای برای این پرسش ندارم. می‌توانید یکی از پیشنهادهای زیر را امتحان کنید یا درباره قابلیت‌های تترا بپرسید. هیچ پاسخی از مدل واقعی تولید نشده است.",
      followUps: [...fallbackSuggestions],
    };
  }

  const { reply } = best.intent;
  return {
    text: reply.text,
    links: reply.links ? [...reply.links] : undefined,
    followUps: reply.followUps ? [...reply.followUps] : undefined,
  };
}

/** Deterministic preview-only engine: no network, no model calls. */
export const mockAssistantEngine: AssistantEngine = {
  reply(request) {
    const { promise, resolve } = Promise.withResolvers<AssistantReply>();
    const latency = 520 + (request.text.length % 4) * 70;
    window.setTimeout(() => resolve(buildReply(request)), latency);
    return promise;
  },
};
