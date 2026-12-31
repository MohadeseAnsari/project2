import type { ReactNode } from "react";

/**
 * Enter-only CSS page transition (fade, 200ms). Server-rendered content is never
 * hidden inline, so LCP and no-JS rendering stay intact; reduced motion collapses it.
 */
export default function MarketingTemplate({ children }: { children: ReactNode }) {
  return <div className="animate-page-in">{children}</div>;
}
