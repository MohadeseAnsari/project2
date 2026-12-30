import type { ReactNode } from "react";
import { FloatingHeader } from "@/components/layout/FloatingHeader";
import { SiteFooter } from "@/components/layout/SkipLink";
import { SkipLink } from "@/components/layout/SkipLink";

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SkipLink />
      <FloatingHeader />
      <main id="main-content">{children}</main>
      <SiteFooter />
    </>
  );
}
