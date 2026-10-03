import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/hero-books.jpg";
import { CtaBand, TrustNote, seo } from "@/components/site/Layout";
import { ServicesGrid, StepsList, VerifySection, PricingCards } from "@/components/site/Sections";
import { TESTIMONIALS } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () =>
    seo(
      "Rose Ben | Independent Goodreads Listopia Visibility Support",
      "Independent Goodreads Listopia research, list targeting, visibility support and monitoring for published authors. Transparent pricing, no Goodreads affiliation.",
      "/",
    ),
  component: Home,
});

const TRUST = ["Independent Service", "Transparent Pricing", "Direct Communication", "No Goodreads Affiliation"];

function Home() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-12 pt-12 md:grid-cols-[1.2fr_1fr] md:pt-20">
        <div>
          <p className="eyebrow">Goodreads Listopia Visibility Support</p>
          <h1 className="mt-5 text-5xl leading-[1.05] md:text-7xl">
            Help More Readers Discover Your Book on <em className="text-accent">Goodreads</em>
          </h1>
          <p className="mt-6 text-xl leading-relaxed">
            Independent Goodreads Listopia visibility support for authors who want their published books placed in front of relevant reader communities.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            I research relevant Listopia opportunities, identify reader-focused lists that fit your book, support visibility efforts, and keep you informed as the process moves forward.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="btn-primary">Ask About My Book</Link>
            <Link to="/how-it-works" className="btn-outline">See How It Works</Link>
          </div>
          <TrustNote className="mt-6" />
        </div>
        <img src={hero} alt="A stack of cloth-bound books beside an open notebook and reading glasses" width={1280} height={1600} className="aspect-[4/5] w-full rounded-lg object-cover" />
      </section>

      <div className="border-y border-border bg-secondary">
        <ul className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-10 gap-y-2 px-5 py-4 text-sm font-medium">
          {TRUST.map((t) => <li key={t} className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-accent" />{t}</li>)}
        </ul>
      </div>

      <section className="mx-auto mt-24 grid max-w-6xl gap-10 px-5 md:grid-cols-2">
        <div>
          <p className="eyebrow">Who you're working with</p>
          <h2 className="mt-3 text-4xl md:text-5xl">Who You're Working With</h2>
        </div>
        <div className="space-y-4 text-lg leading-relaxed">
          <p>I'm Rose Ben, an independent book visibility specialist focused on helping authors improve book discovery through Goodreads and Listopia.</p>
          <p className="text-muted-foreground">I work directly with authors and charge for the research, strategy, outreach, placement support, and monitoring involved in the visibility process. <strong className="text-foreground">I am not employed by Goodreads and do not represent Goodreads.</strong></p>
          <div className="rounded-lg border border-border bg-card p-6 text-base">
            <h3 className="text-2xl">Transparency matters</h3>
            <p className="mt-2 text-muted-foreground">Before working with an independent service provider, authors should know exactly who they are dealing with.</p>
            <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
              {["Real business contact email", "Clear description of services", "Transparent pricing", "What is and isn't guaranteed", "Direct communication with Rose", "No claim of Goodreads affiliation", "No promises of sales or rankings"].map((i) => (
                <li key={i} className="flex gap-2"><span className="text-accent">—</span>{i}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-6xl px-5">
        <p className="eyebrow">Services</p>
        <h2 className="mb-10 mt-3 text-4xl md:text-5xl">What I Do for Authors</h2>
        <ServicesGrid />
        <p className="mt-8 text-center font-serif text-2xl italic">The goal is better discovery, not artificial popularity.</p>
      </section>

      <section className="mx-auto mt-24 max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="eyebrow">Process</p><h2 className="mt-3 text-4xl md:text-5xl">How It Works</h2></div>
          <Link to="/listopia" className="text-sm underline decoration-accent underline-offset-4">What is Listopia?</Link>
        </div>
        <div className="mt-8"><StepsList /></div>
      </section>

      <VerifySection />

      <section className="mx-auto mt-24 max-w-6xl px-5">
        <p className="eyebrow">Pricing</p>
        <h2 className="mb-3 mt-3 text-4xl md:text-5xl">Transparent, per-book pricing</h2>
        <p className="mb-10 text-muted-foreground">You pay for my time and work — not for votes or rankings. <Link to="/pricing" className="underline decoration-accent underline-offset-4">See what's covered and what isn't guaranteed.</Link></p>
        <PricingCards />
      </section>

      {TESTIMONIALS.length > 0 && (
        <section className="mx-auto mt-24 max-w-6xl px-5">
          <h2 className="text-4xl">From authors</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="rounded-lg border border-border bg-card p-8">
                <blockquote className="font-serif text-xl">“{t.quote}”</blockquote>
                <figcaption className="mt-4 text-sm text-muted-foreground">{t.name}{t.book ? `, ${t.book}` : ""}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
