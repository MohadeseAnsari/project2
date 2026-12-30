import type { Metadata } from "next";
import { ServiceGuard } from "@/components/workspace/services/ServiceGuard";
import { RaviWorkspace } from "@/components/workspace/services/ravi/RaviWorkspace";

export const metadata: Metadata = {
  title: "راوی",
  description: "پرسش با زبان طبیعی از پایگاه داده و تحلیل داده‌های نمایشی در محیط کار تترا.",
};

export default function WorkspaceRaviPage() {
  return (
    <ServiceGuard service="ravi">
      <RaviWorkspace />
    </ServiceGuard>
  );
}
