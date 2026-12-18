import { Link } from "@tanstack/react-router";
import { BadgeCheck, Check, ChevronDown, ExternalLink, Mail, Star, X } from "lucide-react";
import { SITE } from "@/lib/site";
import { AUTHOR_STORIES, CASE_STUDIES, PAYMENT, PROFILE, TEAM_MEMBERS, TESTIMONIALS, VIDEO_TESTIMONIALS } from "@/lib/trust";

function Section({ eyebrow, title, intro, children, className = "" }: { eyebrow?: string; title: string; intro?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`mx-auto mt-24 max-w-6xl px-5 ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-3 text-4xl md:text-5xl">{title}</h2>
      {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>}
      <div className="mt-10">{children}</div>
    </section>
  );
}

function Placeholder({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-dashed border-input bg-card px-6 py-12 text-center">
      <p className="mx-auto max-w-lg font-serif text-xl italic text-muted-foreground">{children}</p>
    </div>
  );
}

export const TRUST_BADGES = ["Independent Service", "Transparent Pricing", "Direct Communication", "No Goodreads Affiliation", "No Guaranteed Rankings", "Author-Focused Support"];

export function TrustBar() {
  return (
    <div className="border-y border-border bg-secondary">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-3 px-5 py-5 text-sm font-medium sm:grid-cols-3 lg:grid-cols-6">
        {TRUST_BADGES.map((t) => (
          <li key={t} className="flex items-center gap-2"><Check className="h-4 w-4 shrink-0 text-accent" aria-hidden />{t}</li>
        ))}
      </ul>
    </div>
  );
}

export function Testimonials() {
  return (
    <Section eyebrow="Client feedback" title="What Authors Say" intro="Hear directly from authors who have worked with Suzanne.">
      {TESTIMONIALS.length === 0 ? (
        <Placeholder>Author feedback will appear here as more clients share their experience working with Suzanne.</Placeholder>
      ) : (
        <div className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name + t.date} className="flex w-[85%] shrink-0 snap-center flex-col rounded-lg border border-border bg-card p-7 md:w-auto">
              {t.rating && (
                <div className="flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className={`h-4 w-4 ${i < t.rating! ? "fill-accent text-accent" : "text-input"}`} aria-hidden />)}
                </div>
              )}
              <blockquote className="mt-4 flex-1 font-serif text-lg leading-relaxed">“{t.review}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                {t.photo && <img src={t.photo} alt={t.name} loading="lazy" className="h-11 w-11 rounded-full object-cover" />}
                <div className="text-sm">
                  <p className="flex items-center gap-1.5 font-medium">{t.name}{t.verified && <span className="inline-flex items-center gap-1 rounded bg-accent-soft px-1.5 py-0.5 text-[0.7rem] text-accent"><BadgeCheck className="h-3 w-3" />Verified Client</span>}</p>
                  <p className="text-muted-foreground"><em>{t.book}</em> · {t.date}</p>
                  {t.website && <a href={t.website} target="_blank" rel="noreferrer" className="text-accent underline underline-offset-2">Author website</a>}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </Section>
  );
}

export function RealFeedbackNote() {
  return (
    <Section eyebrow="Our standard" title="Real Feedback. Real Authors.">
      <p className="max-w-3xl text-lg leading-relaxed">I believe trust should be earned through transparency. Client feedback published here comes directly from authors who have worked with me and have given permission for their comments to be shared.</p>
      <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground"><BadgeCheck className="h-4 w-4 text-accent" />The "Verified Client" label is added only when I have personally confirmed the author worked with me.</p>
    </Section>
  );
}

export function CaseStudies() {
  return (
    <Section eyebrow="Examples of work" title="Book Visibility Case Studies">
      {CASE_STUDIES.length === 0 ? (
        <Placeholder>Case studies will be published here once authors give permission to share the details of their projects.</Placeholder>
      ) : (
        <div className="space-y-8">
          {CASE_STUDIES.map((c) => (
            <article key={c.title} className="grid gap-8 rounded-lg border border-border bg-card p-7 md:grid-cols-[180px_1fr]">
              {c.cover ? <img src={c.cover} alt={`Cover of ${c.title}`} loading="lazy" className="w-full rounded object-cover" /> : <div className="aspect-[2/3] rounded bg-secondary" />}
              <div>
                <p className="eyebrow">{c.genre}</p>
                <h3 className="mt-2 text-3xl">{c.title}</h3>
                <p className="text-muted-foreground">by {c.author} · {c.timeline}</p>
                <dl className="mt-6 grid gap-5 text-sm sm:grid-cols-2">
                  {[["Starting objective", c.objective], ["Listopia research", c.research], ["Visibility work completed", c.workCompleted], ["Progress update", c.progress]].map(([k, v]) => (
                    <div key={k}><dt className="font-medium">{k}</dt><dd className="mt-1 text-muted-foreground">{v}</dd></div>
                  ))}
                </dl>
                {c.listsResearched.length > 0 && <p className="mt-5 text-sm"><span className="font-medium">Lists researched:</span> <span className="text-muted-foreground">{c.listsResearched.join(" · ")}</span></p>}
                {c.feedback && <blockquote className="mt-5 border-l-2 border-accent pl-4 font-serif text-lg italic">“{c.feedback}”</blockquote>}
                {c.screenshots && c.screenshots.length > 0 && <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">{c.screenshots.map((s) => <img key={s} src={s} alt="Project screenshot" loading="lazy" className="rounded border border-border" />)}</div>}
                {c.links && <div className="mt-4 flex flex-wrap gap-4 text-sm">{c.links.map((l) => <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-accent underline">{l.label}<ExternalLink className="h-3 w-3" /></a>)}</div>}
              </div>
            </article>
          ))}
        </div>
      )}
    </Section>
  );
}

export function AuthorStories() {
  return (
    <Section eyebrow="In depth" title="Author Stories">
      {AUTHOR_STORIES.length === 0 ? (
        <Placeholder>Longer author stories will be shared here with each author's permission.</Placeholder>
      ) : (
        <div className="divide-y divide-border border-y border-border">
          {AUTHOR_STORIES.map((s) => (
            <details key={s.name + s.book} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <span><span className="font-serif text-2xl">{s.name}</span> <span className="text-muted-foreground">— <em>{s.book}</em></span></span>
                <ChevronDown className="h-5 w-5 text-accent transition-transform group-open:rotate-180" />
              </summary>
              <dl className="mt-5 grid gap-5 sm:grid-cols-3">
                {[["The Challenge", s.challenge], ["The Work", s.work], ["The Outcome", s.outcome]].map(([k, v]) => <div key={k}><dt className="eyebrow">{k}</dt><dd className="mt-2 text-muted-foreground">{v}</dd></div>)}
              </dl>
              {s.quote && <blockquote className="mt-5 border-l-2 border-accent pl-4 font-serif text-lg italic">“{s.quote}”</blockquote>}
              {s.website && <a href={s.website} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-accent underline">Author website</a>}
            </details>
          ))}
        </div>
      )}
    </Section>
  );
}

export function VideoTestimonials() {
  if (VIDEO_TESTIMONIALS.length === 0) return null;
  return (
    <Section title="Hear From Authors">
      <div className="grid gap-6 md:grid-cols-2">
        {VIDEO_TESTIMONIALS.map((v) => (
          <figure key={v.embedUrl}>
            <div className="aspect-video overflow-hidden rounded-lg border border-border">
              <iframe src={v.embedUrl} title={v.title} className="h-full w-full" allow="encrypted-media; picture-in-picture" allowFullScreen loading="lazy" />
            </div>
            <figcaption className="mt-2 text-sm text-muted-foreground">{v.author}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

const BENEFITS = [
  ["Relevant List Discovery", "Identify Goodreads Listopia opportunities that fit the book."],
  ["Better Book Positioning", "Help identify reader-facing categories and list themes relevant to the book."],
  ["Visibility Support", "Support the book's presence in appropriate Listopia opportunities."],
  ["Progress Tracking", "Keep the author informed about work completed and relevant developments."],
  ["Professional Guidance", "Give authors a clear process instead of leaving them to figure out Listopia alone."],
];

export function Benefits() {
  return (
    <Section eyebrow="Realistic outcomes" title="What the Service Can Help With">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {BENEFITS.map(([t, d]) => (
          <div key={t} className="rounded-lg border border-border bg-card p-6">
            <h3 className="text-xl">{t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

const WHY = [
  ["Personal Attention", "Authors communicate directly with Suzanne rather than being passed through a large anonymous agency."],
  ["Book-Specific Research", "The strategy starts with the individual book rather than a generic promotion package."],
  ["Clear Expectations", "Authors know what the service includes before they pay."],
  ["Honest Boundaries", "The service does not claim control over Goodreads rankings, votes, sales, or reader behavior."],
];

export function WhyIndependent() {
  return (
    <Section eyebrow="Why independent" title="Why Authors Choose Independent Support">
      <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {WHY.map(([t, d], i) => (
          <div key={t} className="bg-card p-7">
            <p className="font-serif text-sm text-accent">0{i + 1}</p>
            <h3 className="mt-2 text-2xl">{t}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

const PROMISE = ["Clear communication", "Transparent pricing", "Honest explanation of the process", "Research based on the individual book", "Updates on work completed", "No pretending to be Goodreads", "No misleading claims"];
const NO_PROMISE = ["Guaranteed Goodreads rankings", "Guaranteed Listopia votes", "Guaranteed book sales", "Guaranteed reviews", "Guaranteed bestseller status", "Guaranteed reader engagement"];

export function PromiseSplit() {
  const [first] = TESTIMONIALS;
  return (
    <Section eyebrow="Honest limits" title="What I Promise, and What I Don't">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border border-border bg-card p-8">
          <h3 className="text-2xl">What I Promise</h3>
          <ul className="mt-5 space-y-3">{PROMISE.map((p) => <li key={p} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" />{p}</li>)}</ul>
          {first && (
            <figure className="mt-6 border-t border-border pt-5">
              <blockquote className="font-serif text-lg italic leading-relaxed">“{first.review}”</blockquote>
              <figcaption className="mt-3 text-sm text-muted-foreground">— {first.name}, <em>{first.book}</em></figcaption>
            </figure>
          )}
        </div>
        <div className="rounded-lg border border-accent/30 bg-accent-soft p-8">
          <h3 className="text-2xl">What I Don't Promise</h3>
          <ul className="mt-5 space-y-3">{NO_PROMISE.map((p) => <li key={p} className="flex gap-3"><X className="mt-0.5 h-5 w-5 shrink-0 text-accent" />{p}</li>)}</ul>
        </div>
      </div>
      <p className="mt-8 text-center font-serif text-2xl italic">The goal is to improve discovery opportunities, not to manufacture results.</p>
    </Section>
  );
}

const CHECKLIST = ["Direct contact with Suzanne Leamy", "Clear business email", "Public explanation of services", "Transparent pricing", "Clear service terms", "No claim of Goodreads affiliation", "Opportunity to ask questions before payment", "Clear explanation of what happens after payment"];

export function VerifyWho() {
  return (
    <section className="mx-auto mt-24 max-w-6xl px-5">
      <div className="grid gap-10 rounded-lg bg-primary p-8 text-primary-foreground md:grid-cols-2 md:p-14">
        <div>
          <p className="eyebrow !text-primary-foreground/70">Verification</p>
          <h2 className="mt-3 text-4xl md:text-5xl">Want to Verify Who You're Working With?</h2>
          <p className="mt-5 text-lg leading-relaxed text-primary-foreground/80">That's completely reasonable. Before paying for any independent book marketing service, you should know who you're dealing with and what you're paying for.</p>
          <a href={`mailto:${SITE.email}?subject=${encodeURIComponent("A question before I start")}`} className="mt-8 inline-flex items-center gap-2 rounded-md bg-background px-5 py-3 font-medium text-foreground transition-colors hover:bg-accent-soft">Ask a Question Before You Start</a>
        </div>
        <ul className="space-y-3 self-center">
          {CHECKLIST.map((c) => <li key={c} className="flex gap-3 border-b border-primary-foreground/15 pb-3"><Check className="mt-0.5 h-5 w-5 shrink-0" />{c}</li>)}
        </ul>
      </div>
    </section>
  );
}

const PAYING = ["Reviewing the book", "Researching Listopia", "Identifying relevant lists", "Planning the visibility approach", "Carrying out agreed visibility work", "Monitoring relevant developments", "Communicating updates", "Providing completion information"];

export function PayingFor() {
  return (
    <Section eyebrow="Where your money goes" title="What You're Paying For" intro="The fee covers professional time spent on:">
      <ol className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
        {PAYING.map((p, i) => <li key={p} className="flex gap-4 border-b border-border pb-3"><span className="font-serif text-accent">{String(i + 1).padStart(2, "0")}</span>{p}</li>)}
      </ol>
      <p className="mt-8 rounded-lg border border-border bg-card p-6 text-lg">You are paying Suzanne for professional research and visibility services. <strong>You are not paying Goodreads for votes, rankings, or endorsement.</strong></p>
    </Section>
  );
}

export function PaymentInfo() {
  const rows: [string, string][] = [
    ["Payment provider", PAYMENT.provider],
    ["Accepted payment methods", PAYMENT.methods],
    ["Refund / cancellation policy", PAYMENT.refundPolicy],
  ];
  return (
    <Section eyebrow="Payment" title="Simple, Transparent Payment" intro="Payment is for the agreed book visibility service described in your selected package. You will know the price and scope of work before proceeding.">
      <dl className="grid gap-4 sm:grid-cols-3">
        {rows.map(([k, v]) => <div key={k} className="rounded-lg border border-border bg-card p-6"><dt className="text-sm font-medium">{k}</dt><dd className="mt-2 text-muted-foreground">{v || "Provided directly during the booking process."}</dd></div>)}
      </dl>
      <p className="mt-5 text-sm text-muted-foreground">Payment details are provided directly during the booking process. {PAYMENT.serviceTermsNote} <Link to="/terms" className="text-accent underline">Service Terms</Link></p>
    </Section>
  );
}

export function EveryBook() {
  return (
    <section className="mx-auto mt-24 max-w-4xl px-5 text-center">
      <p className="eyebrow">Personalised research</p>
      <h2 className="mt-3 text-4xl md:text-5xl">Every Book Is Different</h2>
      <p className="mt-6 text-xl leading-relaxed text-muted-foreground">A mystery, romance, memoir, historical novel, children's book, and nonfiction title should not be approached in exactly the same way. The research begins with the book itself, including its genre, themes, audience, and positioning.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {["Mystery", "Romance", "Memoir", "Historical", "Children's", "Nonfiction"].map((g) => <span key={g} className="rounded-full border border-border px-4 py-1.5 text-sm">{g}</span>)}
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="mx-auto mt-24 max-w-6xl px-5">
      <div className="rounded-lg border border-border bg-card px-6 py-14 text-center">
        <h2 className="text-4xl md:text-5xl">Still Have Questions?</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">You should feel comfortable understanding the service before you pay for it. If something isn't clear, ask.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/contact" className="btn-primary">Ask Suzanne a Question</Link>
          <Link to="/pricing" className="btn-outline">See Pricing</Link>
        </div>
      </div>
    </section>
  );
}

export function ProfileCard() {
  const links = [
    ["LinkedIn", PROFILE.linkedin], ["Author website", PROFILE.authorWebsite], ["Business website", PROFILE.businessWebsite], ["Professional profile", PROFILE.professionalProfile],
    ...PROFILE.social.map((s) => [s.label, s.url]),
  ].filter(([, u]) => u);
  return (
    <div className="rounded-lg border border-border bg-card p-6">
      {PROFILE.photo ? (
        <img src={PROFILE.photo} alt="Suzanne Leamy" className="aspect-[4/5] w-full rounded object-cover" />
      ) : (
        <div className="flex aspect-[4/5] flex-col items-center justify-center rounded bg-secondary">
          <span className="font-serif text-6xl text-accent">SL</span>
          <span className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">Photo coming soon</span>
        </div>
      )}
      <p className="mt-5 font-serif text-2xl">Suzanne Leamy</p>
      <p className="text-sm">Independent Book Visibility Specialist</p>
      <p className="text-sm text-muted-foreground">Goodreads/Listopia Visibility Support</p>
      <a href={`mailto:${SITE.email}`} className="mt-4 flex items-center gap-2 break-all text-sm text-accent underline underline-offset-2"><Mail className="h-4 w-4 shrink-0" />{SITE.email}</a>
      {links.length > 0 && <ul className="mt-4 space-y-1 border-t border-border pt-4 text-sm">{links.map(([l, u]) => <li key={l}><a href={u} target="_blank" rel="noreferrer" className="underline">{l}</a></li>)}</ul>}
    </div>
  );
}

export function TeamSection() {
  return (
    <section className="mx-auto mt-20 max-w-5xl px-5">
      <p className="eyebrow">Our Team</p>
      <h2 className="mt-3 text-4xl md:text-5xl">Meet the Team</h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {TEAM_MEMBERS.map((member) => (
          <article key={member.name} className="overflow-hidden rounded-lg border border-border bg-card">
            <img src={member.photo} alt={member.name} width={400} height={400} loading="lazy" className="aspect-square w-full object-cover" />
            <div className="p-6">
              <h3 className="font-serif text-2xl">{member.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{member.title}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
