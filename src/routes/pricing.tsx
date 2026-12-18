import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, PageHeader, TrustNote, seo } from "@/components/site/Layout";
import { PayingFor, PaymentInfo } from "@/components/site/Trust";
import { PaymentTransparency, PricingCards, VerifySection } from "@/components/site/Sections";

export const Route = createFileRoute("/pricing")({
  head: () => seo("Pricing — Suzanne Leamy", "Transparent per-book pricing for Listopia visibility support, with a clear list of what your payment covers and what is not guaranteed.", "/pricing"),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader eyebrow="Pricing" title="Listopia Visibility Support">
        <p>Clear, per-book pricing. Each package differs in the amount of research, support and monitoring included.</p>
        <TrustNote className="mt-6" />
      </PageHeader>
      <section className="mx-auto max-w-6xl px-5">
        <PricingCards />
        <PaymentTransparency />
      </section>
      <PayingFor />
      <PaymentInfo />
      <VerifySection />
      <CtaBand title="Not sure which package fits? Ask first." />
    </>
  );
}
