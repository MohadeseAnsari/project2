import type { Metadata } from "next";
import { SettingsScreen } from "@/components/workspace/settings/SettingsScreen";

export const metadata: Metadata = {
  title: "سرویس‌ها و تنظیمات",
  description: "فعال و غیرفعال کردن سرویس‌های محیط کار تترا و مدیریت داده‌های نمایشی.",
};

export default function WorkspaceSettingsPage() {
  return <SettingsScreen />;
}
