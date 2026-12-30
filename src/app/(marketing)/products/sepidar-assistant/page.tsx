import type { Metadata } from "next";
import { ProductPage } from "@/components/products/ProductPage";
import { SepidarRoleDemo } from "@/components/products/sepidar/SepidarRoleDemo";
import { SepidarPreview } from "@/components/products/ProductPreviews";
import { getProductContent } from "@/content/products";

const content = getProductContent("sepidar");

export const metadata: Metadata = {
  title: content.metaTitle,
  description: content.metaDescription,
  alternates: { canonical: "/products/sepidar-assistant" },
};

export default function SepidarAssistantPage() {
  return (
    <ProductPage
      id="sepidar"
      demo={<SepidarRoleDemo />}
      preview={<SepidarPreview />}
    />
  );
}
