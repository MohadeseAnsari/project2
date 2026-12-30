import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { CtaBand, PageHero } from "@/components/marketing/PageHero";
import { SolutionsExplorer } from "@/components/solutions/SolutionsExplorer";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { solutionsContent } from "@/content/solutions";
import { cta } from "@/content/site";

export const metadata: Metadata = {
  title: solutionsContent.metaTitle,
  description: solutionsContent.metaDescription,
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow={solutionsContent.hero.eyebrow}
        title={solutionsContent.hero.title}
        lead={solutionsContent.hero.lead}
      >
        <Button href={cta.demo.href} size="lg">
          {cta.demo.label}
          <ArrowLeft aria-hidden="true" className="size-4" />
        </Button>
        <Button href={cta.workspace.href} size="lg" variant="secondary">
          {cta.workspace.label}
        </Button>
      </PageHero>

      <Section tone="white" spacing="compact">
        <Container>
          <Reveal className="mb-8">
            <p className="max-w-3xl text-body-sm leading-relaxed text-ink-600">{solutionsContent.disclaimer}</p>
          </Reveal>
          <SolutionsExplorer problems={solutionsContent.problems} />
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
