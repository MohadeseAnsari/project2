import type { Metadata } from "next";
import { ProductPage } from "@/components/products/ProductPage";
import { BejoorWorkflowDemo } from "@/components/products/bejoor/BejoorWorkflowDemo";
import { BejoorPreview } from "@/components/products/ProductPreviews";
import { getProductContent } from "@/content/products";

const content = getProductContent("bejoor");

export const metadata: Metadata = {
  title: content.metaTitle,
  description: content.metaDescription,
  alternates: { canonical: "/products/bejoor" },
};

export default function BejoorPage() {
  return (
    <ProductPage
      id="bejoor"
      demo={<BejoorWorkflowDemo />}
      preview={<BejoorPreview />}
    />
  );
}
