import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/components/site/Layout";
import { PolicyPage } from "@/components/site/Policy";
import { TERMS } from "@/lib/trust";

export const Route = createFileRoute("/terms")({
  head: () => seo("Service Terms — Suzanne Leamy", "Plain-language service terms for Suzanne Leamy's independent Listopia visibility support: scope, payment, timelines, refunds and limits.", "/terms"),
  component: () => <PolicyPage eyebrow="Terms" title="Service Terms" intro="The terms below describe how the service works. Please ask if anything is unclear before booking." sections={TERMS} />,
});
