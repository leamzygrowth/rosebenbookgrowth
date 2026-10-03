import { PageHeader } from "./Layout";

export function PolicyPage({ eyebrow, title, intro, sections }: { eyebrow: string; title: string; intro: string; sections: { title: string; body: string }[] }) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title}><p>{intro}</p></PageHeader>
      <article className="mx-auto max-w-3xl px-5">
        {sections.map((s, i) => (
          <section key={s.title} className="border-t border-border py-7">
            <h2 className="text-2xl"><span className="mr-3 text-base text-accent">{i + 1}.</span>{s.title}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{s.body}</p>
          </section>
        ))}
      </article>
    </>
  );
}
