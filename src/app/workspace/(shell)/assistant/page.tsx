import type { Metadata } from "next";
import { AssistantFullPage } from "@/components/workspace/assistant/AssistantFullPage";

export const metadata: Metadata = {
  title: "دستیار تترا",
  description: "گفتگوی کامل با دستیار نمایشی تترا؛ با پاسخ‌های از پیش تعیین‌شده و بدون اتصال به مدل واقعی.",
};

export default function WorkspaceAssistantPage() {
  return <AssistantFullPage />;
}
