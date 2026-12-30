import type { Metadata } from "next";
import { ProductPage } from "@/components/products/ProductPage";
import { AsiyabFlowDemo } from "@/components/products/asiyab/AsiyabFlowDemo";
import { AsiyabPreview } from "@/components/products/ProductPreviews";
import { getProductContent } from "@/content/products";

const content = getProductContent("asiyab");

export const metadata: Metadata = {
  title: content.metaTitle,
  description: content.metaDescription,
  alternates: { canonical: "/products/asiyab" },
};

export default function AsiyabPage() {
  return (
    <ProductPage
      id="asiyab"
      demo={<AsiyabFlowDemo />}
      preview={<AsiyabPreview />}
    />
  );
}
