import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { PageHeader, TrustNote, seo } from "@/components/site/Layout";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  validateSearch: (s) => z.object({ plan: z.string().optional() }).parse(s),
  head: () => seo("Contact Suzanne Leamy — Ask About Your Book", "Send your book details or ask a question before starting. Direct contact with Suzanne Leamy, independent book visibility specialist.", "/contact"),
  component: Page,
});

const FIELDS = [
  { name: "name", label: "Name", type: "text", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "bookTitle", label: "Book Title", type: "text", required: true },
  { name: "bookLink", label: "Book Link", type: "url", required: false },
] as const;

function Page() {
  const { plan } = Route.useSearch();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (SITE.formEndpoint) {
      setStatus("sending");
      try {
        const r = await fetch(SITE.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
        setStatus(r.ok ? "sent" : "error");
        if (r.ok) e.currentTarget.reset();
      } catch { setStatus("error"); }
      return;
    }
    const body = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join("\n");
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`Book enquiry: ${data["bookTitle"] || ""}`)}&body=${encodeURIComponent(body)}`;
    setStatus("sent");
  }

  return (
    <>
      <PageHeader eyebrow="Contact" title="Have a Question About Your Book? Talk to Suzanne.">
        <p>You don't have to commit before understanding the service. Send your book details or ask your questions directly.</p>
      </PageHeader>
      <section className="mx-auto grid max-w-5xl gap-12 px-5 md:grid-cols-[1.5fr_1fr]">
        <form onSubmit={onSubmit} className="grid gap-5 rounded-lg border border-border bg-card p-6 sm:grid-cols-2 md:p-8">
          {FIELDS.map((f) => (
            <label key={f.name} className="text-sm font-medium">
              {f.label}{f.required && <span className="text-accent"> *</span>}
              <input name={f.name} type={f.type} required={f.required} maxLength={300} className="field mt-1.5" />
            </label>
          ))}
          <label className="text-sm font-medium sm:col-span-2">
            Question / message
            <textarea name="message" rows={5} maxLength={3000} defaultValue={plan ? `I'm interested in the ${plan} package.` : ""} className="field mt-1.5" />
          </label>
          <div className="sm:col-span-2">
            <button type="submit" disabled={status === "sending"} className="btn-primary w-full sm:w-auto">
              {status === "sending" ? "Sending…" : "Contact Suzanne"}
            </button>
            {status === "sent" && <p className="mt-3 text-sm text-accent">Thank you — your details are on their way. I'll reply by email.</p>}
            {status === "error" && <p className="mt-3 text-sm text-destructive">Something went wrong. Please email me directly at {SITE.email}.</p>}
            <p className="mt-3 text-xs text-muted-foreground">I will never ask for your Goodreads password.</p>
          </div>
        </form>
        <aside className="space-y-6">
          <div>
            <p className="font-serif text-2xl">Suzanne Leamy</p>
            <p className="text-sm text-muted-foreground">Independent Book Visibility Specialist</p>
            <a href={`mailto:${SITE.email}`} className="mt-1 block break-all text-accent underline underline-offset-4">{SITE.email}</a>
          </div>
          <div className="rounded-lg border border-border p-6">
            <h2 className="text-2xl">Not ready to send details?</h2>
            <p className="mt-2 text-sm text-muted-foreground">You're welcome to ask anything about the process, pricing or fit before deciding.</p>
            <a href={`mailto:${SITE.email}?subject=${encodeURIComponent("A question before starting")}`} className="btn-outline mt-4">Ask a Question First</a>
          </div>
          <TrustNote />
        </aside>
      </section>
    </>
  );
}
