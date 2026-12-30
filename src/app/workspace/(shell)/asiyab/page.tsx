import type { Metadata } from "next";
import { ServiceGuard } from "@/components/workspace/services/ServiceGuard";
import { AsiyabWorkspace } from "@/components/workspace/services/asiyab/AsiyabWorkspace";

export const metadata: Metadata = {
  title: "آسیاب",
  description: "کتابخانه اسناد، صف پردازش و جست‌وجوی مفهومی آسیاب در محیط کار نمایشی تترا.",
};

export default function WorkspaceAsiyabPage() {
  return (
    <ServiceGuard service="asiyab">
      <AsiyabWorkspace />
    </ServiceGuard>
  );
}
