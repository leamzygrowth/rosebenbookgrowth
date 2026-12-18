import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { SITE, SOCIAL_LINKS } from "@/lib/site";
import leamzyLogo from "@/assets/leamzy-growth-logo.png.asset.json";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/listopia", label: "Listopia" },
  { to: "/pricing", label: "Pricing" },
  { to: "/about", label: "About" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link to="/" className="flex items-center gap-3 leading-tight" onClick={() => setOpen(false)}>
          <img src={leamzyLogo.url} alt="Leamzy Growth" width={90} height={69} className="h-12 w-auto object-contain" />
          <span>
            <span className="block font-serif text-xl">{SITE.name}</span>
            <span className="block text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
              Independent Book Visibility Specialist
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-sm text-foreground underline underline-offset-8 decoration-accent" }}
              activeOptions={{ exact: true }}
            >
              {n.label}
            </Link>
          ))}
          <Link to="/contact" className="btn-primary !py-2 !text-sm">Ask About My Book</Link>
        </nav>
        <button className="lg:hidden" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-border px-5 pb-5 lg:hidden" aria-label="Mobile">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block border-b border-border py-3 font-serif text-lg">
              {n.label}
            </Link>
          ))}
          <Link to="/contact" onClick={() => setOpen(false)} className="btn-primary mt-4 w-full">Ask About My Book</Link>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  const socials = SOCIAL_LINKS.filter((s) => s.url);
  return (
    <footer className="mt-24 border-t border-border bg-secondary">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <img src={leamzyLogo.url} alt="Leamzy Growth" width={117} height={89} className="mb-3 h-16 w-auto object-contain" />
          <p className="font-serif text-2xl">{SITE.name}</p>
          <p className="mt-1 text-sm">Independent Book Visibility Specialist</p>
          <p className="text-sm text-muted-foreground">Goodreads/Listopia Visibility Support</p>
          <a href={`mailto:${SITE.email}`} className="mt-4 block text-sm underline decoration-accent underline-offset-4">{SITE.email}</a>
          {socials.length > 0 && (
            <div className="mt-3 flex gap-4 text-sm">
              {socials.map((s) => <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="hover:text-accent">{s.label}</a>)}
            </div>
          )}
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm">
          {NAV.map((n) => <Link key={n.to} to={n.to} className="text-muted-foreground hover:text-foreground">{n.label}</Link>)}
          <Link to="/reviews" className="text-muted-foreground hover:text-foreground">Client Feedback</Link>
          <Link to="/privacy" className="text-muted-foreground hover:text-foreground">Privacy</Link>
          <Link to="/terms" className="text-muted-foreground hover:text-foreground">Terms</Link>
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Suzanne Leamy is an independent book visibility specialist and is not affiliated with, employed by, endorsed by, or an official representative of Goodreads. Goodreads and Listopia are trademarks/services of their respective owners. Visibility services do not guarantee rankings, votes, reviews, sales, or reader engagement.
        </p>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Suzanne Leamy. All rights reserved.
      </div>
    </footer>
  );
}

export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="mx-auto max-w-3xl px-5 pb-10 pt-16 text-center md:pt-24">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-4 text-4xl leading-tight md:text-6xl">{title}</h1>
      {children && <div className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{children}</div>}
    </section>
  );
}

export function CtaBand({ title = "Have a Published Book You Want Me to Review?" }: { title?: string }) {
  return (
    <section className="mx-auto mt-20 max-w-6xl px-5">
      <div className="rounded-lg border border-border bg-card px-6 py-12 text-center md:px-12">
        <h2 className="text-3xl md:text-4xl">{title}</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">Send the details and I'll tell you honestly whether Listopia visibility support is a good fit.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/contact" className="btn-primary">Ask About My Book</Link>
          <Link to="/how-it-works" className="btn-outline">See How It Works</Link>
        </div>
      </div>
    </section>
  );
}

export function TrustNote({ className = "" }: { className?: string }) {
  return (
    <p className={`inline-flex items-center gap-2 rounded-md border border-accent/30 bg-accent-soft px-3 py-2 text-sm text-foreground ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
      Independent service. No Goodreads affiliation. No guaranteed rankings or sales.
    </p>
  );
}

export function seo(title: string, description: string, path: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: path },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: path }],
  };
}
