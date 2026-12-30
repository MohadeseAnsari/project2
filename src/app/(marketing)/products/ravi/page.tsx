import type { Metadata } from "next";
import { ProductPage } from "@/components/products/ProductPage";
import { RaviQueryDemo } from "@/components/products/ravi/RaviQueryDemo";
import { RaviPreview } from "@/components/products/ProductPreviews";
import { getProductContent } from "@/content/products";

const content = getProductContent("ravi");

export const metadata: Metadata = {
  title: content.metaTitle,
  description: content.metaDescription,
  alternates: { canonical: "/products/ravi" },
};

export default function RaviPage() {
  return (
    <ProductPage
      id="ravi"
      demo={<RaviQueryDemo />}
      preview={<RaviPreview />}
    />
  );
}
