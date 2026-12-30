import type { Metadata } from "next";
import { SetupScreen } from "@/components/workspace/setup/SetupScreen";

export const metadata: Metadata = {
  title: "ساخت محیط کار",
  description: "سرویس‌های موردنیاز سازمان خود را انتخاب کنید و محیط کار تترا را بسازید.",
  robots: { index: false },
};

export default function WorkspaceSetupPage() {
  return <SetupScreen />;
}
