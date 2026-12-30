import type { Metadata } from "next";
import type { ReactNode } from "react";
import { WorkspaceProvider } from "@/components/workspace/WorkspaceProvider";

export const metadata: Metadata = {
  title: {
    default: "محیط کار تترا",
    template: "%s | محیط کار تترا",
  },
  description:
    "محیط کار تعاملی تترا: سرویس‌های موردنیاز سازمان را انتخاب کنید و در یک محیط یکپارچه و دستیارمحور امتحان کنید.",
};

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  return <WorkspaceProvider>{children}</WorkspaceProvider>;
}
