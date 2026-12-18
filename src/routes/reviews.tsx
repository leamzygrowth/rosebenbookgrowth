import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, seo } from "@/components/site/Layout";
import { AuthorStories, CaseStudies, FinalCta, RealFeedbackNote, Testimonials, VideoTestimonials } from "@/components/site/Trust";

export const Route = createFileRoute("/reviews")({
  head: () => seo("Client Feedback & Case Studies — Suzanne Leamy", "Genuine author feedback, case studies and author stories, shared with permission from authors who have worked with Suzanne Leamy.", "/reviews"),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader eyebrow="Client feedback" title="Feedback, Case Studies & Author Stories">
        <p>Only genuine feedback, shared with each author's permission.</p>
      </PageHeader>
      <RealFeedbackNote />
      <Testimonials />
      <VideoTestimonials />
      <CaseStudies />
      <AuthorStories />
      <FinalCta />
    </>
  );
}
