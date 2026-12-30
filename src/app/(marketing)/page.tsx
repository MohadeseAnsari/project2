import type { Metadata } from "next";
import { StoryExperience } from "@/components/story/StoryExperience";
import { StoryFinale } from "@/components/story/StoryFinale";

export const metadata: Metadata = {
  title: { absolute: "تترا؛ از داده تا تصمیم" },
  description:
    "اکوسیستم هوش مصنوعی سازمانی تترا: زیرساخت، مدل‌های زبانی و چهار ماژول متصل برای تبدیل اطلاعات پراکنده به تصمیم‌های آگاهانه.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <StoryExperience />
      <StoryFinale />
    </>
  );
}
