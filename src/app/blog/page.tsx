import type { Metadata } from "next";
import { BLOG_ARTICLES } from "@/data/blog";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { BlogJournalView } from "@/features/blog/BlogJournalView";
import { ConsultationCta } from "@/features/home/ConsultationCta";

export const metadata: Metadata = {
  title: "Journal & Dispatches",
  description:
    "Editorial field notes on Egypt’s ancient architecture, slow dahabiya passage on the Nile, and seasonal gastronomy.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        kicker="The Journal"
        title="Field Notes From the Nile Valley"
        lead="Reflections from our resident Egyptologists and journey directors on architectural light, river sailing, and contemporary Egyptian hospitality."
        imageSrc="/images/cairo-arrival.webp"
        imageAlt="Historic Cairo skyline and minarets illuminated in warm afternoon sun"
      />

      <section className="border-b border-gold/25 bg-ivory py-20 lg:py-28">
        <Container>
          <BlogJournalView articles={BLOG_ARTICLES} />
        </Container>
      </section>

      <ConsultationCta />
    </>
  );
}
