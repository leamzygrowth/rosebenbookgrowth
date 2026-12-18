import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, PageHeader, TrustNote, seo } from "@/components/site/Layout";
import { ServicesGrid, StepsList } from "@/components/site/Sections";

export const Route = createFileRoute("/how-it-works")({
  head: () => seo("How It Works — Suzanne Leamy", "A simple five-step process: book review, Listopia research, strategy, visibility work and updates.", "/how-it-works"),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader eyebrow="Process" title="How It Works">
        <p>Five clear steps, from the moment you send your book details to the final update.</p>
        <TrustNote className="mt-6" />
      </PageHeader>
      <section className="mx-auto max-w-5xl px-5"><StepsList /></section>
      <section className="mx-auto mt-20 max-w-6xl px-5">
        <h2 className="mb-8 text-4xl">What I Do for Authors</h2>
        <ServicesGrid />
        <p className="mt-8 text-center font-serif text-2xl italic">The goal is better discovery, not artificial popularity.</p>
      </section>
      <CtaBand />
    </>
  );
}
