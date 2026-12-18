import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CtaBand, PageHeader, seo } from "@/components/site/Layout";

export const Route = createFileRoute("/listopia")({
  head: () => seo("What Is Goodreads Listopia? — Suzanne Leamy", "A plain-language guide to Goodreads Listopia, why relevant lists matter for book discovery, and what no service can guarantee.", "/listopia"),
  component: Page,
});

const FLOW = ["Book", "Relevant Lists", "Reader Discovery", "Visibility"];

function Page() {
  return (
    <>
      <PageHeader eyebrow="Goodreads Listopia" title="What Is Goodreads Listopia?" />
      <section className="mx-auto max-w-3xl space-y-6 px-5 text-lg leading-relaxed">
        <p>Listopia is Goodreads' collection of public reader-created lists covering books by genre, theme, subject, character type, mood, topic, and many other categories. Readers can discover books through these lists and vote for books they believe belong there.</p>
        <p className="text-muted-foreground">For authors, relevant Listopia lists can provide another discovery path beyond a book's normal Goodreads page. The key is relevance. A mystery novel belongs in mystery-related discovery environments. A historical nonfiction book belongs in appropriate history-focused lists. The strategy is to identify lists where the book genuinely fits.</p>
      </section>
      <section className="mx-auto mt-16 max-w-5xl px-5">
        <ol className="flex flex-col items-stretch gap-3 md:flex-row md:items-center">
          {FLOW.map((f, i) => (
            <li key={f} className="flex flex-1 items-center gap-3">
              <div className="flex-1 rounded-lg border border-border bg-card px-5 py-6 text-center">
                <p className="text-xs text-muted-foreground">0{i + 1}</p>
                <p className="mt-1 font-serif text-2xl">{f}</p>
              </div>
              {i < FLOW.length - 1 && <ArrowRight className="hidden h-5 w-5 shrink-0 text-accent md:block" aria-hidden />}
            </li>
          ))}
        </ol>
      </section>
      <section className="mx-auto mt-16 max-w-3xl px-5">
        <div className="rounded-lg border border-accent/30 bg-accent-soft p-8">
          <p className="eyebrow">Important</p>
          <p className="mt-3 text-lg leading-relaxed">Listopia is reader-driven. List rankings and votes can change, and no independent service can legitimately guarantee a specific ranking, number of votes, sales, or reader response.</p>
          <p className="mt-4 text-sm text-muted-foreground">Suzanne Leamy is independent and is not affiliated with, employed by, or endorsed by Goodreads.</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
