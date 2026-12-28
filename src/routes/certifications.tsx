import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck } from "lucide-react";

import { NextPage, PageHeading } from "@/components/page-heading";
import { certifications } from "@/lib/portfolio";

const title = "Certifications — Sri Harshitha Vadapalli";
const description =
  "Professional certifications held by Sri Harshitha Vadapalli from Oracle, ServiceNow, Amazon Web Services, Copado, Infosys Springboard and Cisco Networking Academy.";

export const Route = createFileRoute("/certifications")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CertificationsPage,
});

function CertificationsPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <PageHeading
        index="03"
        title="Certifications"
        intro="Industry credentials across agentic AI, cloud, DevOps, Python and enterprise data platforms."
      />
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c) => (
          <li key={c.title} className="rounded-3xl border border-border bg-card p-7">
            <BadgeCheck aria-hidden="true" strokeWidth={1.5} className="size-8 text-signal" />
            <p className="eyebrow mt-6">{c.issuer}</p>
            <h2 className="mt-3 font-display text-xl leading-snug sm:text-2xl">{c.title}</h2>
          </li>
        ))}
      </ul>
      <NextPage to="/projects" label="Projects" />
    </main>
  );
}
