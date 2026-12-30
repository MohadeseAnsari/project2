import type { Metadata } from "next";
import { AssistantHome } from "@/components/workspace/assistant/AssistantHome";

export const metadata: Metadata = {
  title: "گفتگو",
  description: "محیط کار دستیارمحور تترا؛ پرسش از سرویس‌های فعال سازمان در یک محیط یکپارچه.",
};

export default function WorkspaceHomePage() {
  return <AssistantHome />;
}
