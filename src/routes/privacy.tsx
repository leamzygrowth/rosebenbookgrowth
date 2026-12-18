import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/components/site/Layout";
import { PolicyPage } from "@/components/site/Policy";
import { PRIVACY } from "@/lib/trust";

export const Route = createFileRoute("/privacy")({
  head: () => seo("Privacy — Suzanne Leamy", "What information Suzanne Leamy collects through this website and how it is used to respond to enquiries and provide services.", "/privacy"),
  component: () => <PolicyPage eyebrow="Privacy" title="Privacy" intro="A simple explanation of what information may be collected through this website and how it is used." sections={PRIVACY} />,
});
