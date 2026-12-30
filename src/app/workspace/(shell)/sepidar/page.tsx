import type { Metadata } from "next";
import { ServiceGuard } from "@/components/workspace/services/ServiceGuard";
import { SepidarWorkspace } from "@/components/workspace/services/sepidar/SepidarWorkspace";

export const metadata: Metadata = {
  title: "دستیار سپیدار",
  description: "کالاها، موجودی، مشتریان، پیش‌فاکتور و همگام‌سازی نمایشی دستیار سپیدار در محیط کار تترا.",
};

export default function WorkspaceSepidarPage() {
  return (
    <ServiceGuard service="sepidar">
      <SepidarWorkspace />
    </ServiceGuard>
  );
}
