import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, PageHeader, seo } from "@/components/site/Layout";
import { FAQ } from "@/lib/site";

export const Route = createFileRoute("/faq")({
  head: () => seo("FAQ — Suzanne Leamy", "Honest answers about Goodreads affiliation, what you pay for, guarantees, passwords, timing and what happens after you pay.", "/faq"),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader eyebrow="FAQ" title="Questions, answered plainly" />
      <section className="mx-auto max-w-3xl px-5">
        <div className="divide-y divide-border border-y border-border">
          {FAQ.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl">
                {f.q}
                <span className="text-accent transition-transform group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <CtaBand title="Still have a question? Ask before you decide." />
    </>
  );
}
