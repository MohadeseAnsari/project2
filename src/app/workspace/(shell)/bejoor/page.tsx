import type { Metadata } from "next";
import { ServiceGuard } from "@/components/workspace/services/ServiceGuard";
import { BejoorWorkspace } from "@/components/workspace/services/bejoor/BejoorWorkspace";

export const metadata: Metadata = {
  title: "بجور",
  description: "منابع، جریان پردازش و خروجی‌های بجور در محیط کار نمایشی تترا.",
};

export default function WorkspaceBejoorPage() {
  return (
    <ServiceGuard service="bejoor">
      <BejoorWorkspace />
    </ServiceGuard>
  );
}
