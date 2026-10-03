import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, PageHeader, seo } from "@/components/site/Layout";
import { VerifySection } from "@/components/site/Sections";
import { SITE, SOCIAL_LINKS } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => seo("About Rose Ben — Independent Book Visibility Specialist", "Meet Rose Ben, an independent book visibility specialist who helps authors improve discovery through relevant Goodreads Listopia opportunities.", "/about"),
  component: Page,
});

function Page() {
  const socials = SOCIAL_LINKS.filter((s) => s.url);
  return (
    <>
      <PageHeader eyebrow="About" title="About Rose" />
      <section className="mx-auto grid max-w-5xl gap-12 px-5 md:grid-cols-[280px_1fr]">
        {/* Replace this placeholder with a real photo of Rose when available. */}
        <div className="flex aspect-[4/5] flex-col items-center justify-center rounded-lg border border-border bg-secondary text-center">
          <span className="font-serif text-6xl text-accent">RB</span>
          <span className="mt-3 font-serif text-xl">Rose Ben</span>
          <span className="text-xs uppercase tracking-widest text-muted-foreground">Photo coming soon</span>
        </div>
        <div className="space-y-5 text-lg leading-relaxed">
          <p>I'm Rose Ben, an independent book visibility specialist who works with authors looking for additional ways to improve book discovery online.</p>
          <p className="text-muted-foreground">My focus is practical: finding relevant reader-facing opportunities, researching where a book fits, supporting visibility efforts, and keeping authors informed about the work being done.</p>
          <p className="text-muted-foreground">I believe authors should know exactly what they're paying for. That's why I keep the process straightforward, explain the limits of the service, and never present myself as a Goodreads representative.</p>
          <div className="border-t border-border pt-5 text-base">
            <p>Contact: <a href={`mailto:${SITE.email}`} className="text-accent underline underline-offset-4">{SITE.email}</a></p>
            {socials.length > 0 && <p className="mt-2 flex gap-4">{socials.map((s) => <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="underline">{s.label}</a>)}</p>}
          </div>
        </div>
      </section>
      <VerifySection />
      <CtaBand />
    </>
  );
}
