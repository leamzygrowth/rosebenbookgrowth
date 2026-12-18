import { Link } from "@tanstack/react-router";
import { Check, X } from "lucide-react";
import { NOT_GUARANTEED, PLANS, SITE } from "@/lib/site";

export const SERVICES = [
  { t: "List Research", d: "I research Goodreads Listopia lists that are relevant to your book's genre, subject, themes, audience, and positioning." },
  { t: "Opportunity Identification", d: "I identify reader-focused lists where your book may be a relevant fit rather than treating every list as an opportunity." },
  { t: "Visibility Support", d: "I help position the book on relevant Listopia opportunities and support its visibility within the limits of Goodreads' reader-driven system." },
  { t: "Monitoring & Updates", d: "I monitor the progress of the visibility work and provide updates so you know what has been done and what is happening next." },
];

export const STEPS = [
  { t: "Book Review", d: "You send me your book title, author name, genre, and book link." },
  { t: "Listopia Research", d: "I review the book and research relevant Listopia opportunities." },
  { t: "Strategy", d: "I identify lists that appear relevant based on the book's subject, genre, themes, and intended readership." },
  { t: "Visibility Work", d: "I carry out the agreed visibility support for the selected opportunities." },
  { t: "Updates", d: "I provide an update on the work completed and relevant visibility developments." },
];

export function ServicesGrid() {
  return (
    <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
      {SERVICES.map((s, i) => (
        <div key={s.t} className="bg-card p-8">
          <p className="font-serif text-sm text-accent">0{i + 1}</p>
          <h3 className="mt-2 text-2xl">{s.t}</h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">{s.d}</p>
        </div>
      ))}
    </div>
  );
}

export function StepsList() {
  return (
    <ol className="divide-y divide-border border-y border-border">
      {STEPS.map((s, i) => (
        <li key={s.t} className="grid gap-2 py-7 md:grid-cols-[120px_1fr_2fr] md:items-baseline">
          <span className="eyebrow">Step {i + 1}</span>
          <h3 className="text-2xl">{s.t}</h3>
          <p className="leading-relaxed text-muted-foreground">{s.d}</p>
        </li>
      ))}
    </ol>
  );
}

const VERIFY = [
  "My name and direct contact information",
  "The services I provide",
  "The pricing before you commit",
  "The exact work included in your package",
  "That I do not claim Goodreads affiliation",
  "That I do not promise guaranteed rankings or sales",
  "That you can ask questions before making a decision",
];

export function VerifySection() {
  return (
    <section className="mx-auto mt-24 max-w-6xl px-5">
      <div className="grid gap-10 rounded-lg border border-border bg-card p-8 md:grid-cols-2 md:p-12">
        <div>
          <p className="eyebrow">What you can verify</p>
          <h2 className="mt-3 text-4xl">How Can You Verify Me?</h2>
          <p className="mt-5 font-serif text-xl italic">That's a fair question.</p>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            I'm an independent service provider, not a Goodreads representative. Because of that, the most important thing I can offer is transparency about who I am, what I do, what you are paying for, and what I do not claim to control.
          </p>
          <p className="mt-5 font-medium">I encourage authors to ask questions before purchasing.</p>
          <a href={`mailto:${SITE.email}`} className="mt-2 inline-block text-accent underline underline-offset-4">{SITE.email}</a>
        </div>
        <div>
          <p className="mb-4 font-medium">You can verify:</p>
          <ul className="space-y-3">
            {VERIFY.map((v) => (
              <li key={v} className="flex gap-3">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
                <span>{v}</span>
              </li>
            ))}
          </ul>
          <Link to="/contact" className="btn-primary mt-8">Have Questions Before Starting? Contact Suzanne</Link>
        </div>
      </div>
    </section>
  );
}

export function PricingCards() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {PLANS.map((p) => (
        <div key={p.name} className={`flex flex-col rounded-lg border bg-card p-8 ${p.highlighted ? "border-foreground" : "border-border"}`}>
          <h3 className="text-2xl">{p.name}</h3>
          <p className="mt-4"><span className="font-serif text-5xl">{p.price}</span> <span className="text-muted-foreground">{p.unit}</span></p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
          <ul className="mt-6 flex-1 space-y-2.5 border-t border-border pt-6 text-sm">
            {p.features.map((f) => (
              <li key={f} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-accent" aria-hidden />{f}</li>
            ))}
          </ul>
          <Link to="/contact" search={{ plan: p.name }} className={`mt-8 ${p.highlighted ? "btn-primary" : "btn-outline"}`}>{p.cta}</Link>
        </div>
      ))}
    </div>
  );
}

export function PaymentTransparency() {
  return (
    <div className="mt-10 grid gap-6 md:grid-cols-2">
      <div className="rounded-lg border border-border bg-card p-8">
        <h3 className="text-2xl">What your payment covers</h3>
        <p className="mt-4 leading-relaxed">
          You are paying for my time, research, strategy, visibility work, and monitoring. <strong>You are not paying Goodreads for votes or rankings.</strong>
        </p>
        <p className="mt-4 text-sm text-muted-foreground">Higher packages include more research, more opportunities and more monitoring — not a higher ranking.</p>
      </div>
      <div className="rounded-lg border border-accent/30 bg-accent-soft p-8">
        <h3 className="text-2xl">What is not guaranteed</h3>
        <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {NOT_GUARANTEED.map((n) => (
            <li key={n} className="flex gap-2"><X className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />{n}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
